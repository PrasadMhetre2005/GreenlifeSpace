package in.greenlifespaces.api.service;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.content;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.header;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.method;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.requestTo;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withSuccess;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;

class WhatsAppNotificationServiceTest {
    @Test
    void sendsConsentBasedLeadToConfiguredAdminWithApprovedTemplate() {
        RestClient.Builder builder = RestClient.builder();
        MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
        WhatsAppNotificationService service = new WhatsAppNotificationService(builder);
        configure(service);

        server.expect(requestTo("https://graph.facebook.com/v22.0/sender-id/messages"))
                .andExpect(method(HttpMethod.POST))
                .andExpect(header(HttpHeaders.AUTHORIZATION, "Bearer test-token"))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("\"to\":\"918830539463\"")))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("Inquiry details")))
                .andRespond(withSuccess());

        assertTrue(service.sendInquiry("Sam", "8888888888", null, "Plants", "Inquiry details"));
        server.verify();
    }

    @Test
    void skipsNotificationWhenServerConfigurationIsIncomplete() {
        WhatsAppNotificationService service = new WhatsAppNotificationService(RestClient.builder());

        assertFalse(service.sendInquiry("Sam", "8888888888", null, "Plants", "Inquiry details"));
    }

    private static void configure(WhatsAppNotificationService service) {
        ReflectionTestUtils.setField(service, "apiVersion", "v22.0");
        ReflectionTestUtils.setField(service, "phoneNumberId", "sender-id");
        ReflectionTestUtils.setField(service, "accessToken", "test-token");
        ReflectionTestUtils.setField(service, "adminRecipient", "+91 88305 39463");
        ReflectionTestUtils.setField(service, "templateName", "greenlife_lead_alert");
        ReflectionTestUtils.setField(service, "templateLanguage", "en");
    }
}
