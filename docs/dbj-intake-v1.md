# The `dbj-intake/v1` application format

Every application Document Intake produces is one JSON object in this shape. Any partner bank or DBJ system can read it without this software.

```json
{
  "schema": "dbj-intake/v1",
  "createdAt": "2026-12-02T15:40:12.000Z",
  "language": "en",
  "programme": { "id": "recovery", "name": "Hurricane Melissa business recovery loan" },
  "applicant": {
    "fullName": "…", "dateOfBirth": "YYYY-MM-DD", "idNumber": "…", "idExpiry": "YYYY-MM-DD",
    "trn": "…", "address": "…", "parish": "…", "phone": "…", "email": "…"
  },
  "business": {
    "businessName": "…", "tradingName": "…", "registrationNumber": "…", "registrationDate": "YYYY-MM-DD",
    "businessAddress": "…", "sector": "…", "tccValidUntil": "YYYY-MM-DD"
  },
  "finance": {
    "bankName": "…", "accountNumberLast4": "1234", "statementPeriod": "YYYY-MM-DD to YYYY-MM-DD",
    "closingBalance": "…", "totalDeposits": "…", "revenue": "…", "netProfit": "…"
  },
  "request": { "amount": "…", "currency": "JMD", "purpose": "…", "damageDescription": "…" },
  "documents": [
    {
      "fileName": "trn-card.jpg",
      "type": "trn_card",
      "confidence": 0.94,
      "fields": { "fullName": "…", "trn": "…" },
      "issues": [],
      "status": "read"
    }
  ],
  "stillNeeded": ["Tax compliance certificate"],
  "conflicts": [{ "field": "fullName", "values": ["…", "…"] }],
  "corrections": ["businessName"]
}
```

## Fields

| Field | Meaning |
|---|---|
| `schema` | Always `dbj-intake/v1` for this version. |
| `createdAt` | When the export was made, ISO 8601 UTC. |
| `language` | The language the officer used: `en`, `fr`, `ht` or `es`. |
| `programme` | The programme the application is for, from the institution's settings. |
| `applicant`, `business`, `finance`, `request` | The application itself. A value is `null` when no paper showed it and nobody typed it. Dates are `YYYY-MM-DD`; amounts are plain numbers written as text. |
| `documents` | Every paper that was read: its detected `type`, the reader's `confidence` (0 to 1), the `fields` read from it, any `issues` (blurry, cut off, expired) and its `status` (`read`, or `retake` when it should be photographed again). |
| `stillNeeded` | What the programme still needs, in the officer's language. Empty when the application is complete. |
| `conflicts` | Fields where two papers disagree and nobody has resolved it. The first value is the one used. |
| `corrections` | Fields the officer typed or corrected by hand. |

## Document types

`national_id`, `drivers_licence`, `passport`, `trn_card`, `business_registration`, `tax_compliance_certificate`, `utility_bill`, `bank_statement`, `financial_statement`, `invoice_or_quote`, `damage_photo`, `other`.

## Privacy rule

`accountNumberLast4` is the only bank account detail in the format. A full account number is never extracted.
