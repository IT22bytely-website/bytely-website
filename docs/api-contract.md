# Enquiry API

Send JSON to the same origin using `POST /api/contact` for general enquiries or `POST /api/quote` for estimates. Both accept up to 16 KiB with `Content-Type: application/json`.

```json
{"name":"Alex","email":"alex@example.org","message":"Please quote for a five-page portfolio."}
```

All fields are required strings. Whitespace is trimmed. Maximum lengths are 100 for name, 254 for email and 4,000 for message. Extra fields are discarded. Use a dotted email domain.

A successful write returns HTTP 201 with `{"id":"<uuid>"}`. Each submission creates a new record. A 201 confirms storage only. If configured, the service sends the ID and kind to the email automation webhook.

| Status | Meaning |
| --- | --- |
| 400 | Invalid fields or malformed JSON |
| 404 | Unsupported route or method |
| 413 | Payload exceeds the limit |
| 415 | Wrong media type |
| 429 | More than 10 attempts per socket IP per 60-second window across both routes |
| 500 | Record could not be saved |

Errors return `{"error":"message"}`. Keep entered text available for correction. Avoid blind retries after a connection failure because the record may already exist.
