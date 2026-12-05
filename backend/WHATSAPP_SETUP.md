# WhatsApp Business notifications

The API sends a notification to the configured admin recipient after a customer
submits an inquiry or service request and agrees to WhatsApp sharing. The form
is saved to the existing database and admin dashboard regardless of whether
WhatsApp is configured or available. If a customer does not opt in, the record
is saved but no WhatsApp message is sent.

Configure these values as environment variables on the Spring Boot server:

- `WHATSAPP_PHONE_NUMBER_ID`: Meta WhatsApp Business sender phone-number ID.
- `WHATSAPP_ACCESS_TOKEN`: server-only Meta access token with permission to send messages.
- `WHATSAPP_ADMIN_RECIPIENT`: admin recipient number in international format; defaults to `918830539463`.
- `WHATSAPP_TEMPLATE_NAME`: name of an approved WhatsApp message template.
- `WHATSAPP_TEMPLATE_LANGUAGE`: approved template language code, defaults to `en`.
- `WHATSAPP_GRAPH_API_VERSION`: supported Graph API version, defaults to `v22.0`.

The approved template must have exactly ten body parameters, in this order:

1. Lead type
2. Customer name
3. Customer phone
4. Customer email (or `—`)
5. Subject or service
6–10. Consecutive parts of the inquiry message or service-request details

For example, the body may label the first five parameters and place the last
five under a “Details” heading. Use an approved template compatible with the
configured sender number and ensure the admin recipient is a valid WhatsApp
number. The Cloud API sender number must be registered with Meta, and the admin
recipient must be eligible to receive messages from that sender. Keep the token
out of source control and browser-side environment variables.
