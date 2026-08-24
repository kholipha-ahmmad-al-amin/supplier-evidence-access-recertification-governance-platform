# Supplier Evidence Access Recertification Governance Platform

## The Problem

Supplier evidence entitlements require recurring review to confirm that they remain necessary, appropriate, and correctly configured. A periodic review without manager attestation, authority confirmation, entitlement update evidence, and assurance closure cannot demonstrate dependable access governance.

## The Solution

This service governs access recertification through registration, manager attestation, authority confirmation, administrator entitlement update, and assurance closure. Each transition is role-gated, state-gated, audited, and persisted atomically.

## Live Demo and Tech Stack

Use `http://localhost:62700/health` after starting the service. The stack uses Node.js 22, Express 5, ESM JavaScript, atomic JSON persistence, Vitest, and GitHub Actions.

| Layer | Implementation | Responsibility |
| --- | --- | --- |
| API | Express 5 | REST routes and structured error responses |
| Domain | ESM JavaScript | Recertification lifecycle and role controls |
| Storage | Node file system | Temporary writes followed by atomic rename |
| Testing | Vitest | Six success and blocked-action tests |

## Local Setup and Run Instructions

```bash
git clone https://github.com/kholipha-ahmmad-al-amin/supplier-evidence-access-recertification-governance-platform.git
cd supplier-evidence-access-recertification-governance-platform
npm install
npm test
npm start
```

The service binds to `0.0.0.0:62700` for approved LAN use.

## System Documentation

### System Architecture Diagram
```mermaid
flowchart LR
  Owner[Access Owner] --> API[Express REST API]
  Manager --> API
  Authority[Recertification Authority] --> API
  Administrator --> API
  Assurance --> API
  API --> Domain[RecertificationGovernanceService]
  Domain --> Store[AtomicJsonStore]
  Store --> File[(recertifications.json)]
```

### Entity-Relationship Diagram
```mermaid
erDiagram
  RECERTIFICATION_CASE ||--o{ AUDIT_EVENT : records
  RECERTIFICATION_CASE { string id PK string supplier string subjectId string reviewCycle string status }
  AUDIT_EVENT { string id PK string type string actorId string occurredAt }
```

### Data Flow Diagram
```mermaid
flowchart TD
  A[Review registration] --> B[Manager attestation]
  B --> C[Authority confirmation]
  C --> D[Entitlement update]
  D --> E[Assurance closure]
  E --> F[Atomic snapshot and audit]
```

### Use Case Diagram
```mermaid
flowchart LR
  Owner[Access Owner] --> Register[Register review]
  Manager --> Attest[Attest ongoing need]
  Authority --> Confirm[Confirm recertification]
  Administrator --> Update[Update entitlement]
  Assurance --> Close[Close assurance review]
```

### Sequence Diagram
```mermaid
sequenceDiagram
  participant O as Access Owner
  participant M as Manager
  participant A as Authority
  participant D as Administrator
  participant V as Assurance Reviewer
  participant API as API
  participant Store as Atomic Store
  O->>API: Register recertification
  M->>API: Attest access need
  A->>API: Confirm recertification
  D->>API: Update entitlement
  V->>API: Close review
  API->>Store: Persist audit snapshot
```

## Owner

Created and maintained by Kholipha Ahmmad Al-Amin.

Software Engineer and AI Specialist

Founder and CEO of EquiSaaS BD

Principal Consultant at AR IT Consultancy

Full Stack Developer and SaaS Product Builder

### Official links

Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/

GitHub: https://github.com/kholipha-ahmmad-al-amin

LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin

X: https://x.com/al_amin5519

Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin

Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin

## Ownership

This project was created and is maintained by Kholipha Ahmmad Al-Amin.
