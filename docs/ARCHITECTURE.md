# HomeServX — System architecture

Academic MERN home-service demonstration. Diagrams reflect checked-in components; a production deployment is not claimed.

## Component view

```mermaid
flowchart TD
    U["Customer / Provider / Worker / Admin"] --> UI["React + Vite"]
    UI --> API["Express REST API /api"]
    API --> AUTH["JWT verification and role checks"]
    API --> PUBLIC["Public service browsing"]
    AUTH --> PROVIDER["Provider profiles and approval"]
    AUTH --> SERVICE["Service management"]
    AUTH --> PAY["Customer payment routes"]
    AUTH --> UPLOAD["Image upload routes"]
    PROVIDER --> DB[("MongoDB / Mongoose")]
    SERVICE --> DB
    PUBLIC --> DB
    PAY --> DB
    PAY --> RZ["Razorpay"]
    UPLOAD --> CLOUD["Cloudinary"]
```

## Payment verification

```mermaid
sequenceDiagram
    actor Customer
    participant API as Express API
    participant DB as MongoDB
    participant RZ as Razorpay
    Customer->>API: Create authenticated demo order
    API->>RZ: Create order at server-defined price
    API->>DB: Store pending order and customer ID
    API-->>Customer: Order and public key ID
    Customer->>RZ: Checkout
    RZ-->>Customer: Payment ID and signature
    Customer->>API: Verify payment
    API->>DB: Load owned order
    API->>API: Verify HMAC signature
    API->>RZ: Fetch payment details
    API->>API: Check amount, currency and captured status
    API->>DB: Atomically mark pending order successful
    API-->>Customer: Verification result
```

## Delivery and boundaries

- Frontend uses Vite and an Axios API client; backend defaults to port 5000.
- Provider approval and service management are enforced on the server. The worker dashboard is an academic UI; complete worker scheduling is not implied.
- File uploads are authenticated, size-limited images. Cloudinary image URLs can be public.
- The fixed INR 500 checkout is a demo, not a general booking billing engine. Live payments, webhook reconciliation and refunds need separate implementation and validation.
- [CI workflow](../.github/workflows/dependency-audit.yml) runs regression tests, build and dependency audits with mocked payment/upload calls and isolated MongoDB.

See [local setup](../README.md) and [security policy](../SECURITY.md).
