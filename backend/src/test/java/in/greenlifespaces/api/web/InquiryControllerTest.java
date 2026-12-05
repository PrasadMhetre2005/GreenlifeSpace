package in.greenlifespaces.api.web;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import in.greenlifespaces.api.domain.Inquiry;
import in.greenlifespaces.api.repository.InquiryRepository;
import in.greenlifespaces.api.service.WhatsAppNotificationService;
import org.junit.jupiter.api.Test;

class InquiryControllerTest {
    @Test
    void savesInquiryWithoutWhatsAppNotificationWhenCustomerDoesNotOptIn() {
        InquiryRepository inquiries = mock(InquiryRepository.class);
        var whatsapp = new RecordingWhatsAppNotificationService();
        when(inquiries.save(any(Inquiry.class))).thenAnswer(invocation -> invocation.getArgument(0));
        InquiryController controller = new InquiryController(inquiries, whatsapp);

        var response = controller.create(new InquiryController.CreateRequest(
                "Sam", "8888888888", null, "Plants", "Please call me.", false));

        assertFalse(response.whatsappNotificationSent());
        assertFalse(whatsapp.called);
    }

    private static class RecordingWhatsAppNotificationService extends WhatsAppNotificationService {
        private boolean called;

        RecordingWhatsAppNotificationService() {
            super(org.springframework.web.client.RestClient.builder());
        }

        @Override
        public boolean sendInquiry(String name, String phone, String email, String subject, String message) {
            called = true;
            return false;
        }
    }
}
