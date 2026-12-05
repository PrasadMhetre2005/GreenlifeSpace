package in.greenlifespaces.api.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

@Service
public class WhatsAppNotificationService {
    private static final Logger logger = LoggerFactory.getLogger(WhatsAppNotificationService.class);
    private static final int DETAIL_CHUNK_SIZE = 1000;

    private final RestClient restClient;

    @Value("${greenlife.whatsapp.api-version:v22.0}")
    private String apiVersion;

    @Value("${greenlife.whatsapp.phone-number-id:}")
    private String phoneNumberId;

    @Value("${greenlife.whatsapp.access-token:}")
    private String accessToken;

    @Value("${greenlife.whatsapp.admin-recipient:}")
    private String adminRecipient;

    @Value("${greenlife.whatsapp.template-name:}")
    private String templateName;

    @Value("${greenlife.whatsapp.template-language:en}")
    private String templateLanguage;

    public WhatsAppNotificationService(RestClient.Builder restClientBuilder) {
        this.restClient = restClientBuilder.baseUrl("https://graph.facebook.com").build();
    }

    public boolean sendInquiry(String name, String phone, String email, String subject, String message) {
        return sendLead("inquiry", name, phone, email, subject, message);
    }

    public boolean sendServiceRequest(
            String name,
            String phone,
            String email,
            String service,
            String details) {
        return sendLead("service visit request", name, phone, email, service, details);
    }

    private boolean sendLead(
            String type,
            String name,
            String phone,
            String email,
            String subject,
            String details) {
        if (!isConfigured()) {
            logger.warn("WhatsApp notification skipped because its server configuration is incomplete.");
            return false;
        }

        var parameters = new ArrayList<Map<String, Object>>();
        for (String value : List.of(
                type,
                name,
                phone,
                valueOrDash(email),
                subject)) {
            parameters.add(textParameter(value));
        }
        splitDetails(details).forEach(value -> parameters.add(textParameter(value)));

        var payload = Map.of(
                "messaging_product", "whatsapp",
                "to", adminRecipient.replaceAll("[^0-9]", ""),
                "type", "template",
                "template", Map.of(
                        "name", templateName,
                        "language", Map.of("code", templateLanguage),
                        "components", List.of(Map.of(
                                "type", "body",
                                "parameters", parameters))));

        try {
            restClient.post()
                    .uri("/{version}/{phoneNumberId}/messages", apiVersion, phoneNumberId)
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + accessToken)
                    .body(payload)
                    .retrieve()
                    .toBodilessEntity();
            return true;
        } catch (RestClientException exception) {
            logger.error("WhatsApp notification failed for a submitted customer form.", exception);
            return false;
        }
    }

    private boolean isConfigured() {
        return hasText(phoneNumberId)
                && hasText(accessToken)
                && hasText(adminRecipient)
                && hasText(templateName)
                && hasText(templateLanguage);
    }

    private static Map<String, Object> textParameter(String text) {
        return Map.of("type", "text", "text", text);
    }

    private static List<String> splitDetails(String details) {
        var chunks = new ArrayList<String>();
        String remaining = details == null || details.isBlank() ? "—" : details;
        while (!remaining.isEmpty() && chunks.size() < 5) {
            int codePoints = Math.min(DETAIL_CHUNK_SIZE, remaining.codePointCount(0, remaining.length()));
            int end = remaining.offsetByCodePoints(0, codePoints);
            chunks.add(remaining.substring(0, end));
            remaining = remaining.substring(end);
        }
        while (chunks.size() < 5) {
            chunks.add("—");
        }
        return chunks;
    }

    private static String valueOrDash(String value) {
        return value == null || value.isBlank() ? "—" : value;
    }

    private static boolean hasText(String value) {
        return value != null && !value.isBlank();
    }
}
