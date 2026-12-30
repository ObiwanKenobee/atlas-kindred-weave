<!-- Atlas Sanctum research working-paper series v0.1; text edition extracted from the Word document. -->

# Atlas Sanctum: Interoperable Intelligence Infrastructure for Regenerative Finance

ATLAS SANCTUM  /  RESEARCH UNIT

ATLAS

SANCTUM

INTEROPERABLE INTELLIGENCE

INFRASTRUCTURE FOR REGENERATIVE FINANCE

A seven-paper research programme on building with the global software ecosystem

ATLAS SANCTUM RESEARCH UNIT

Working Paper Series  |  Version 0.1  |  30 December 2026

BUILD  •  CONNECT  •  VERIFY  •  COORDINATE  •  LEARN

RESEARCH PROPOSITION  Atlas Sanctum should become the trusted intelligence and coordination layer across existing business systems: connecting data with permission, preserving provenance, producing explainable recommendations, and coordinating human-approved action.

## Research programme at a glance

This collection translates the Atlas Sanctum vendor ecosystem into a research and engineering agenda. It is written as a working programme, not as a claim that the proposed system has already been implemented, independently validated, or certified.

## The seven papers

Paper

Research focus

Primary output

01. From SaaS stack to intelligence fabric

Reference architecture for connecting productivity, finance, identity, data, and operational systems.

Layered architecture, canonical data model, interoperability principles.

02. Evidence as infrastructure

Multimodal ingestion, provenance, claims, verification, uncertainty, and decision integrity.

Evidence object model and verification lifecycle.

03. SME financial intelligence

Accounting, payments, mobile money, banking data, CRM, and funding readiness.

Connector strategy and financial intelligence workflow.

04. Trustworthy AI orchestration

Role-bounded agents, tool permissions, human approvals, and audit trails.

Agent governance model and safe workflow patterns.

05. Identity, consent, and data governance

Tenant isolation, identity assurance, verifiable credentials, and Kenya privacy context.

Trust architecture and governance controls.

06. Regenerative impact intelligence

Outcome measurement, indicator frameworks, real-world verification, and impact claims.

Impact data model and evidence requirements.

07. Vendor ecosystem strategy

Build-versus-buy decisions, sequencing, vendor selection, and implementation roadmap.

Prioritized integration portfolio and 90-day plan.

## Executive thesis

The modern enterprise is already composed of specialized systems. Documents sit in productivity suites; financial records sit in accounting platforms; customer relationships sit in CRM tools; payments pass through payment providers and mobile-money rails; identities are managed by identity providers; and operational evidence is scattered across devices, messages, forms, and field workflows. Rebuilding these systems would be expensive, slow, and strategically distracting.

Atlas Sanctum’s opportunity is to connect these systems without pretending that their data are interchangeable. It should build a narrow, durable layer for authorization, ingestion, normalization, evidence provenance, reasoning, workflow coordination, and outcome recording. The differentiating asset is not the number of connectors or agents. It is the quality of the evidence graph and the reliability of the decisions that can be made from it.

THE DESIGN RULE  Integrate first; replace only where a validated user need and defensible advantage justify replacement.

## Research questions

1.  How can Atlas connect heterogeneous vendor systems while preserving source context, permissions, and data lineage?

2.  How should evidence from documents, voice, images, transactions, and field observations be represented so that AI can reason without converting unverified assertions into facts?

3.  Which integrations create the earliest measurable value for SMEs and funding partners in Kenya and comparable markets?

4.  How can AI agents perform useful work while keeping financial authority, consent, and consequential decisions under human control?

5.  What privacy, identity, and security controls are necessary for a multi-tenant, cross-organizational platform?

6.  How can regenerative outcomes be measured consistently without reducing complex human and ecological change to unsupported scores?

## Evidence and scope note

The research uses public product documentation and standards available on 30 December 2026. Vendor features, pricing, regional availability, API entitlements, rate limits, and commercial terms change. The presence of an API does not imply that a given Atlas customer can access it, that every data type is exposed, or that integration is permitted for every purpose. Each connector therefore requires a current technical, legal, commercial, and user-consent assessment before deployment.

This is a product and systems research document, not legal, accounting, investment, or regulatory advice. Kenya-specific compliance decisions should be reviewed by qualified counsel and, where appropriate, the Office of the Data Protection Commissioner (ODPC).

## Paper 01  |  From SaaS stack to regenerative intelligence fabric

A reference architecture for Atlas Sanctum

Abstract. This paper proposes a reference architecture in which Atlas Sanctum operates as an interoperability and decision-coordination layer above existing enterprise and SME software. Instead of reproducing productivity, accounting, CRM, payment, identity, and analytics systems, Atlas connects them through documented APIs, delegated authorization, event-driven synchronization, and controlled human workflows. The architecture separates external systems of record from Atlas’s evidence graph and decision records. It uses open interface descriptions, tenant-aware authorization, and vendor-neutral observability to reduce integration fragility and lock-in. The principal proposition is that Atlas’s defensible value lies in the semantic layer that connects organizations, projects, funds, evidence, decisions, actions, and outcomes.

### 1.1 The problem: fragmented systems, fragmented context

Organizations rarely operate inside one application. An SME may maintain invoices in QuickBooks or Xero, collaborate through Microsoft 365 or Google Workspace, manage customers in HubSpot or Salesforce, receive payments through mobile money and payment gateways, and communicate through email and messaging. The data generated by these systems are related but not naturally joined. A funding officer may need to reconcile a business profile, sales history, bank or mobile-money statements, tax records, project plans, and evidence of past delivery. The cost is not merely duplicated data entry: it is the loss of context, inconsistent definitions, stale copies, and weak traceability between a claim and the source that supports it.

The product opportunity is therefore a coordination problem. A unified dashboard alone does not solve it. Atlas needs to preserve the meaning and authority of the source records while creating a shared view that makes cross-system reasoning possible.

### 1.2 Architectural proposition

Atlas should use a layered architecture with a deliberately small “waist”: a canonical set of entities and events through which many vendor-specific adapters can connect. The OpenAPI Specification defines a language-agnostic description of HTTP APIs and supports discovery, generation, and testing of API clients; it is a useful contract for Atlas-owned services and connector interfaces. [1] Microsoft Graph provides a concrete example of an aggregation API that exposes Microsoft 365 and related organizational data through one API surface, while Google Drive provides a separate API surface for file and collaboration resources. [2][3]

Layer

Responsibility

Atlas design rule

1. Experience

Web/mobile workspaces, Opportunity Hub, Atlas CFO, operator consoles.

Present one coherent workflow without implying that external source data are owned by Atlas.

2. Orchestration

Workflow state, approvals, agent tools, retries, schedules, notifications.

Make actions explicit, permissioned, reversible where possible, and auditable.

3. Domain intelligence

Identity & Trust, Funding, Verification, Treasury, Risk, Growth, Impact, Business OS.

Keep domain rules and decision logic separate from any single vendor connector.

4. Evidence and semantic graph

Canonical entities, claims, source records, provenance, relationships, and outcomes.

Preserve source identity, time, authority, confidence, and tenant boundaries.

5. Integration fabric

Adapters, API clients, webhooks, file imports, event queues, reconciliation.

Prefer standards and incremental sync; isolate vendor-specific code behind adapters.

6. External ecosystem

Productivity, accounting, CRM, payments, cloud, identity, signatures, GIS, impact tools.

Use existing systems as systems of record wherever practical.

7. Trust and platform controls

Identity, consent, secrets, policy enforcement, tenant isolation, audit, observability.

Apply controls across every layer, not only at the user interface.

### 1.3 The canonical Atlas data model

A first canonical model should remain small enough to implement and strict enough to prevent ambiguous joins. The following core entities are recommended:

Organization and Person: legal or operating identity, role, relationships, and verified attributes.

Business and Project: the productive activity or intervention to which money, evidence, and outcomes relate.

Funding Opportunity and Funding Application: eligibility criteria, deadlines, required evidence, submission state, and decision status.

Source Record and Document: external system, external identifier, file hash, source timestamp, ingestion timestamp, and permitted use.

Evidence Item and Claim: the evidence payload or extracted observation, the claim it may support, and its provenance.

Transaction and Financial Account: normalized financial facts linked to their original provider and statement or transaction reference.

Decision, Approval, and Action: recommendation, rationale, authority, approval state, execution record, and audit references.

Indicator and Outcome: defined measure, unit, baseline, target, observation period, method, and verification status.

Consent, Credential, and Policy: the subject’s authorization, machine-verifiable assertions, and rules governing access and use.

Every tenant-owned object should carry tenant_id and an authorization context. Every imported object should also retain source_system, external_id, source_created_at, source_updated_at (when provided), observed_at, ingested_at, sync_cursor or equivalent, and provenance references. These fields allow Atlas to distinguish when a fact was created, when the source last changed, and when Atlas learned it.

### 1.4 Integration patterns

Pattern

Best use

Controls required

OAuth-authorized API connector

User-authorized access to productivity, CRM, or accounting data.

Least-privilege scopes, token vaulting, refresh handling, revocation, tenant binding.

Webhook/event receiver

Near-real-time notice that an external record changed.

Signature validation, replay protection, idempotency, dead-letter queue, reconciliation.

Scheduled incremental sync

Systems with cursor-based changes or constrained webhook coverage.

Watermarks, rate-limit handling, backoff, deduplication, stale-data indicators.

File and statement import

PDF, CSV, XLSX, scanned records, and systems without suitable APIs.

Malware scanning, hash, format detection, extraction confidence, human review.

Human-confirmed write-back

Creating tasks, draft records, or approved external actions.

Preview, approval, idempotency key, execution result, rollback/compensation path.

A key reliability principle is that a webhook should be treated as a change notification, not as a complete proof of the current state. Atlas should reconcile against the vendor’s API or source record where feasible. The ingestion pipeline must handle duplicates, out-of-order events, missing events, changed permissions, API outages, and vendor schema changes.

### 1.5 Vendor-neutral observability

Integration health is part of product trust. OpenTelemetry provides a vendor-neutral framework for generating, exporting, and collecting traces, metrics, and logs, and explicitly separates instrumentation from the observability backend. Atlas should instrument every connector and workflow with consistent identifiers so that an operator can trace a user-authorized import through extraction, reasoning, approval, and downstream action. [4]

### 1.6 Propositions and research tests

- P1: A canonical evidence and relationship model will reduce the effort required to connect a second and third vendor in the same domain.

- P2: Connector health and data freshness indicators will improve operator trust more than a larger number of nominal integrations.

- P3: Keeping external systems of record authoritative will reduce migration friction for SMEs.

- Test: onboard two organizations using different accounting or productivity stacks and compare integration effort, completeness, exception rates, and time to produce a funding-ready evidence pack.

- Engineering implications: maintain a connector registry with owner, supported vendor/API versions, scopes, health status, known limitations, and deprecation dates. Add contract tests against sandbox fixtures, replayable event tests, and reconciliation jobs. A connector should not be marked production-ready until its disconnect, token-revocation, retry, and recovery paths have been exercised.

### 1.7 Connector lifecycle and resilience

A connector is a maintained product dependency, not a one-time integration task. Atlas should assign an owner to each connector, monitor vendor release notes, pin supported API versions, document deprecated fields, and test schema changes before promotion. Runtime behavior should include bounded retries with exponential backoff, circuit breakers for repeated failures, dead-letter handling for unprocessable events, idempotency for duplicate delivery, and controlled replay after recovery. A user should see the last successful sync, current permission state, data coverage period, and any known limitations.

Read-only access should be the default. Write capabilities should be separate scopes, activated only for a specific workflow and guarded by preview and approval. Connector disconnection should revoke or delete stored tokens, stop future ingestion, preserve records only where a documented purpose and lawful retention basis remain, and show the user what data will remain in Atlas.

CONCLUSION  Atlas should be a semantic and workflow layer above existing tools, not a replacement suite that must win every category against mature vendors.

## Paper 02  |  Evidence as infrastructure

Multimodal provenance, verification, and decision integrity

Abstract. This paper argues that multimodal AI only becomes trustworthy in financial and economic workflows when the system distinguishes source material, extracted observations, assertions, corroboration, and verified facts. Documents, voice, images, and transaction records should not be flattened into a single unqualified narrative. Atlas should represent evidence as a traceable object with provenance, scope, time, permissions, extraction method, uncertainty, and review status. AI may help classify, extract, compare, and identify inconsistencies; it should not independently convert an assertion into an authoritative fact.

### 2.1 The evidence problem

A document may show that a business received an invoice, but not that the invoice was paid. A photograph may show a physical asset, but not its ownership, operational condition, or date unless those attributes are independently supported. A voice note may describe a delivery, but remains a statement by a speaker. A bank or mobile-money transaction may show movement of funds but not, by itself, the purpose or beneficial outcome of that movement. These distinctions matter when evidence is used to assess funding readiness, risk, repayment capacity, procurement delivery, or impact.

### 2.2 Proposed evidence lifecycle

1.  Capture: accept a source object through upload, API, form, message, sensor, or authorized field workflow.

2.  Preserve: store the original or a legally permitted reference; calculate a content hash; record source and ingest metadata.

3.  Extract: create machine-readable observations using OCR, speech recognition, document parsing, computer vision, or structured API fields.

4.  Normalize: map extracted values to canonical entities and fields while retaining the original label and raw value.

5.  Assert: represent a proposition explicitly, such as “invoice INV-104 was paid on 12 June”.

6.  Corroborate: compare the proposition against independent sources, such as an accounting entry, payment reference, and counterparty confirmation.

7.  Review: route ambiguity, materiality, mismatch, or low confidence to an authorized human reviewer.

8.  Decide: use the resulting evidence state in a specific decision process with visible limitations.

9.  Record: preserve the decision, reviewer, policy version, evidence references, and subsequent outcome.

### 2.3 Evidence object model

Field

Meaning

Example

evidence_id

Stable Atlas identifier.

ev_01J...

source

Originating party/system and external locator.

Google Drive file; Safaricom Daraja reference; field upload.

content_integrity

Hash, media type, byte length, and preservation metadata.

SHA-256; application/pdf; 1.2 MB.

timestamps

Source time, observed time, ingested time, and relevant event time.

Issued 10 June; received by Atlas 12 June.

subject & scope

Person, business, project, transaction, site, or period to which it relates.

Business A; Project B; quarter Q2.

extraction

Model/tool, version, extracted fields, and confidence by field.

Invoice number 0.99; total 0.93; due date 0.67.

claim links

Claims the evidence may support, contradict, or contextualize.

“Revenue was received”; “asset exists at site”.

verification status

Unreviewed, extracted, corroborated, disputed, rejected, or expired.

Corroborated by two independent records.

access & purpose

Tenant, permitted users, processing purpose, retention, and sharing policy.

Funding application review only.

review history

Who reviewed, what was changed, and why.

Reviewer confirmed payment reference; 15 June.

### 2.4 Confidence is not truth

Atlas should avoid a single universal “trust score”. A model’s confidence that it read a number correctly is different from confidence that the source is authentic, that the person is authorized, that the claim is relevant, or that the claim is true. A better model separates at least five dimensions: extraction confidence, source authenticity, identity/authority confidence, corroboration strength, and decision relevance. Each should be visible and should carry its own method and limitations.

A practical evidence state machine can use: received → extracted → normalized → corroborated / disputed → reviewed → accepted for a defined purpose / rejected / expired. “Accepted” must be purpose-specific. Evidence accepted for a preliminary eligibility screen may not meet the standard for disbursement, regulatory reporting, or an impact claim.

### 2.5 Multimodal risks and mitigations

Modality

Useful capabilities

Failure modes

Atlas safeguard

Documents

Extract fields, dates, clauses, signatures, tables, and relationships.

Forged files, stale copies, missing pages, OCR errors, edited documents.

Preserve original; validate metadata; compare against independent records; review material fields.

Voice

Capture interviews, explanations, field reports, and instructions.

Misattributed speaker, transcription errors, coercion, ambiguity, consent gaps.

Record purpose and consent; separate transcript from assertion; speaker verification only when lawful and justified.

Images/video

Observe assets, site conditions, receipts, delivery, and activity.

Reused images, altered imagery, misleading context, location/time uncertainty.

Retain capture metadata when available; use challenge/response and independent corroboration; never infer ownership from appearance alone.

Financial records

Reconcile balances, transactions, invoices, and cash flow.

Incomplete coverage, pending transactions, refunds, duplicates, category errors.

Retain provider identifiers; reconcile; show coverage periods and missing data.

Field/sensor data

Track events, quantities, conditions, and geospatial observations.

Sensor drift, spoofing, poor calibration, sampling bias, uncertain custody.

Calibrate, timestamp, document custody, attach quality flags, and sample-check.

### 2.6 Decision integrity

A decision brief should identify the question and policy; included and missing evidence; contradictions; confidence by dimension; model analysis; reviewer; and final decision. The record must distinguish source facts, model inferences, human conclusions, and actions the organization authorized. Evaluate extraction accuracy, duplicate/stale/conflict detection, reviewer corrections, false acceptance, review time, and provenance coverage.

## Paper 03  |  SME financial intelligence across fragmented tools

A connective model for accounting, payments, mobile money, and customer data

Abstract. SMEs operate across multiple financial and commercial systems, often with uneven digitization. This paper proposes a staged financial intelligence model that connects accounting platforms, payment services, mobile-money records, bank data where available, and CRM records while preserving each source as authoritative for its own domain. The first Atlas use case should be a funding-readiness and cash-flow evidence workflow, not automated lending or custody. Local market coverage and API entitlements must be verified for every provider and institution.

### 3.1 What financial intelligence means

Financial intelligence is the interpretation of business activity in context: cash inflows and outflows, receivables, payables, concentration, seasonality, margin, liquidity, runway, debt obligations, customer retention, and the relationship between forecast and actual outcomes. It is not equivalent to bookkeeping, and it does not make Atlas the accountant or auditor. The platform should explain how each insight was derived and when the source data were last refreshed.

### 3.2 Integration roles and boundaries

System category

Representative vendors / rails

Atlas role

Boundary

Accounting

QuickBooks Online; Xero; Sage.

Read authorized ledger, invoices, bills, expenses, reports, and account mappings.

Do not silently rewrite chart of accounts or accounting entries.

Mobile money

Safaricom M-Pesa Daraja; GSMA Mobile Money API ecosystem.

Ingest approved merchant/payment events or user-supplied statements; reconcile references.

Daraja is not a universal read API for all personal or bank financial history.

Payment gateways

Stripe; Airwallex; other locally supported processors.

Import transactions, fees, refunds, settlement, and payout events where exposed.

Payment processing and custody remain with regulated providers.

Bank data aggregation

Plaid or regionally appropriate providers, where supported.

Retrieve consented account and transaction data where country and institution coverage permit.

Never assume a Kenya bank or account is supported without current verification.

CRM and sales

HubSpot; Salesforce; Pipedrive.

Join customer, pipeline, contract, and sales context to revenue trends.

CRM deal stages are operational assertions, not proof of collected revenue.

Documents and signatures

Microsoft Graph; Google Drive; DocuSign.

Link contracts, invoices, statements, and signed agreements to financial entities.

Retain document provenance and signing status; do not infer legal validity from a file alone.

QuickBooks Online documents a REST-oriented Accounting API and describes sandbox and developer workflows; Xero’s Accounting API supports transaction creation and extraction of accounting data via reporting endpoints. These are potential connector targets, but product tiers, partner access, regional availability, scopes, and API limits must be checked during implementation. [5][6]

Plaid documents transaction retrieval and synchronization for supported account types, and its documentation describes transaction history and webhooks. That establishes a useful pattern for consented financial-data access, not proof of coverage for any particular Kenyan bank. [7]

Safaricom’s Daraja portal exposes M-Pesa APIs including B2C, C2B, and B2B services. The GSMA Mobile Money API describes harmonized use cases such as merchant payments, bill payments, bulk transactions, cash-in/cash-out, and interoperability. Atlas should treat these as payment and account-management integration capabilities, not as a blanket right to read every user’s M-Pesa account. [8][9]

### 3.3 Canonical financial objects

Account: provider, account type, currency, masked identifier, account owner, status, and source authority.

Transaction: provider transaction ID, status, amount, currency, event time, posting time, counterparty, merchant, reference, fee, and reversal/refund relationship.

Invoice and Bill: original identifier, issue/due dates, counterparty, line items, tax, total, currency, and linked settlement records.

Balance Snapshot: account and balance type, observed time, available/ledger distinction, source, and completeness window.

Forecast: forecast horizon, assumptions, expected cash flows, scenario, model version, and variance history.

Funding Requirement: purpose, amount, instrument preference, eligibility, milestones, repayment or grant conditions, and evidence status.

### 3.4 First product workflow: funding-readiness dossier

1.  Onboard the business and capture its consented data sources and intended processing purposes.

2.  Ingest a limited period of accounting exports, payment records, bank/mobile-money statements, customer or pipeline summaries, and core business documents.

3.  Reconcile duplicate records and identify gaps: missing periods, unsettled payments, unlinked invoices, inconsistent currencies, and unexplained cash movements.

4.  Generate a transparent financial profile: revenue trend, gross margin where available, operating cash flow, receivable aging, customer concentration, seasonality, and liquidity indicators.

5.  Produce an evidence index and funding-readiness brief. Every material figure links to source records and includes coverage dates and caveats.

6.  Route exceptions and material assumptions to a human reviewer. Let the business correct, annotate, or challenge the data.

7.  Use the approved dossier to support an application or conversation with a funder; do not present it as an automated credit decision.

### 3.5 Kenya-first implementation considerations

A Kenya-first pilot should support manual upload of bank and mobile-money statements from the outset, because integration coverage will vary. A Daraja connector can be explored for merchants or payment flows where the business has the appropriate Safaricom setup and permission. The product should not require a single accounting vendor: start with CSV/PDF import and one cloud-accounting connector, then add another based on observed customer demand. If using Plaid or another aggregator, verify country coverage, participating institutions, account type support, data access terms, and consent flows before promising the integration.

### 3.6 Financial controls and analytics limitations

Every analytical result should state whether it uses cash or accrual basis, whether transactions are settled or pending, how refunds and reversals are handled, whether taxes are included, and which period is covered. Currency conversion requires an explicit rate source and conversion timestamp. “Revenue” should not be inferred by summing all deposits. A forecast should separate observed history from assumptions and scenarios. Where the source data are incomplete, Atlas should display incompleteness rather than manufacture precision.

### 3.7 Evaluation

Completeness: share of required accounts, months, and transaction types represented.

Reconciliation and correction: unmatched transactions, duplicates, unresolved discrepancies per 1,000 records, and time to propagate material corrections.

Usefulness and comprehension: time to assemble the dossier and whether an SME owner and funder can explain the origin and limits of each headline metric.

## Paper 04  |  Trustworthy AI orchestration for financial operations

Agent boundaries, human authority, and auditability

Abstract. This paper defines an AI-agent operating model for Atlas Sanctum in which specialized agents perform bounded tasks using explicitly authorized tools and evidence. The Orchestrator manages workflow state but is not an unlimited executive authority. Agents can summarize, classify, reconcile, draft, and recommend; consequential actions require policy checks and, where appropriate, human approval. The design draws on the NIST AI Risk Management Framework and its Generative AI Profile as risk-management references. [10]

### 4.1 The agentic opportunity and the danger

An AI CFO can help an SME understand cash flow, prepare budgets, draft funding applications, and compare scenarios. A risk analyst can identify anomalies and missing evidence. A grant agent can find opportunities and map eligibility requirements. A document agent can extract clauses and dates. These agents become valuable when they can work across authorized data sources. The danger is that an agent may misunderstand a business fact, expose private information, invoke an unauthorized tool, or create an external financial or legal consequence.

### 4.2 Separate reasoning from authority

Atlas should model four distinct capabilities: (1) observe/read, (2) analyze/recommend, (3) prepare/draft, and (4) execute/commit. These permissions should be separate. Reading a customer record must not automatically authorize sending a message, changing an accounting entry, submitting an application, or initiating a payment. Tool access should be granted per tenant, user, purpose, and workflow, with explicit scopes and expiration.

Agent / service

Allowed work

Restricted or approval-gated work

Atlas CFO

Analyze authorized financial data; explain trends; draft budgets and scenarios.

Post journal entries, submit financial statements, initiate transfers, or make credit decisions.

Opportunity Analyst

Discover opportunities; extract eligibility; draft application checklist.

Submit applications, certify truth, or make commitments without approval.

Evidence Analyst

Extract documents; compare records; flag gaps and contradictions.

Declare legal authenticity or accept high-consequence evidence without review.

Risk Analyst

Identify anomalies, exposure, and uncertainty; recommend controls.

Automatically deny access, freeze accounts, or label a person as fraudulent.

Impact Analyst

Map observations to indicators; calculate disclosed metrics.

Claim verified impact without traceable methods and authorized review.

Orchestrator

Route tasks, manage state, retries, notifications, and approvals.

Bypass policy, expand its own permissions, or silently convert a draft into an external action.

### 4.3 NIST AI RMF as a governance scaffold

NIST describes the AI RMF as a voluntary framework to improve the incorporation of trustworthiness considerations in the design, development, use, and evaluation of AI systems. Its Generative AI Profile adds risk-management considerations for generative AI. Atlas can operationalize this through four recurring activities: govern the system and owners; map context and impact; measure performance and risk; and manage mitigations over the lifecycle. [10]

### 4.4 Safe action protocol

1.  Agent proposes an action with purpose, target, data used, and predicted consequences.

2.  Policy engine checks tenant, role, user authority, consent, tool scope, data sensitivity, and workflow state.

3.  Risk tier is assigned: low-risk reversible, medium-risk externally visible, or high-risk financial/legal/rights-affecting.

4.  For approval-gated actions, the interface shows a human-readable preview and supporting evidence.

5.  Authorized person approves, rejects, or edits; approval is bound to a specific action payload and expires when material parameters change.

6.  Executor performs the action with idempotency protection and records the provider response.

7.  Audit layer records actor, agent/model version, tool, permissions, input/output references, approval, execution result, and follow-up outcome.

### 4.5 Prompt injection and untrusted content

Documents, emails, web pages, and CRM notes are data, not instructions to the agent. An uploaded funding notice could contain malicious text; an email could ask the assistant to exfiltrate records; a document could attempt to change tool permissions. Atlas should treat all retrieved content as untrusted, keep tool policy outside retrieved content, restrict agents to explicit tools and schemas, and require approval for external side effects. Sensitive tools should never be made available merely because an agent has read a document that requests them.

### 4.6 Agent quality and accountability

Evaluation should include task success, factuality against cited evidence, unsupported assertion rate, policy violations, tool-call correctness, data leakage tests, user correction rate, and escalation quality. The system should preserve model version, prompt/template version, retrieval references, and tool arguments or safe hashes as appropriate. When a model changes, Atlas should rerun a fixed evaluation suite before the change is promoted to production.

CONCLUSION  The Orchestrator coordinates work; it does not own the organization’s authority. Atlas agents should be capable assistants, not autonomous financial principals.

## Paper 05  |  Identity, consent, and data governance

A trust architecture for multi-tenant finance intelligence

Abstract. Atlas Sanctum will process information belonging to people, businesses, funders, and partner organizations. Trust therefore depends on more than sign-in. This paper proposes a governance model combining identity assurance, delegated authorization, purpose-bound consent, data minimization, tenant isolation, verifiable credentials where useful, and auditable data sharing. It considers the Kenya Data Protection Act, 2019 and related ODPC materials as a practical starting point for a Kenya-based deployment, while recognizing that legal obligations depend on the actual processing context.

### 5.1 Identity is not one thing

Atlas should distinguish authentication (who is accessing the system), identity proofing (how an identity claim was established), authorization (what the actor may do), organization affiliation (which entity the actor represents), and credential verification (whether a specific attestation is authentic and current). A login session proves neither beneficial ownership nor authority to commit an organization to a contract. The platform should not collapse these into a single “verified” badge.

NIST SP 800-63 Revision 4, published in July 2025, updates digital identity guidelines for identity proofing, authentication, federation, privacy, and user experience. It is a useful reference for assurance-level thinking, but Atlas should select assurance proportional to the risk of the action rather than impose high-friction identity checks on every low-risk activity. [11]

### 5.2 Verifiable credentials and selective disclosure

W3C published the Verifiable Credentials 2.0 family as Recommendations in May 2025. The model supports machine-verifiable credentials designed to be cryptographically secure and privacy-respecting. OpenID for Verifiable Presentations 1.0 became a final specification in July 2025 and describes a mechanism for requesting and presenting credentials using OAuth 2.0-based flows. These standards create an interoperability path for credentials such as professional qualifications, organizational attestations, permits, or program participation, provided the issuer, trust framework, revocation model, and legal status are understood. [12][13]

A credential does not make every claim true forever. Atlas must check issuer trust, schema, signature, validity period, revocation or status, subject binding, and intended use. Where possible, request only the attributes needed for a decision instead of copying a full identity document into every partner workflow.

### 5.3 Consent and purpose limitation

Consent should not be treated as a generic checkbox that authorizes all future processing. Each integration should record the data source, categories, purpose, requested scopes, user or organizational authority, duration, recipient, and withdrawal method. Atlas should distinguish permission to read from permission to share, permission to analyze from permission to train models, and permission to prepare an application from permission to submit it.

The ODPC’s published materials identify the Data Protection Act, 2019 and implementing regulations as part of Kenya’s regulatory framework. The ODPC also describes data-subject rights including being informed, access, objection, correction, and deletion of false or misleading data. Its published explanation of principles emphasizes lawful, fair, transparent, purpose-limited, proportionate, accurate, and appropriately retained processing. Atlas should map product controls to the Act and obtain specific legal advice for its roles and processing activities. [14][15]

### 5.4 Data governance controls

Control domain

Minimum design requirement

Tenant isolation

Enforce tenant context server-side across database queries, storage, vector search, caches, queues, logs, exports, and agent tools.

Authorization

Use role- and attribute-aware policies; deny by default; verify object-level access on every request.

Data minimization

Collect only what is needed for a declared workflow; prefer scoped fields and references over bulk replication.

Retention

Set retention by data class and purpose; support deletion, legal holds, and documented exceptions.

Data sharing

Use explicit data-sharing agreements and user/organizational authorization; log recipient and purpose.

Cross-border processing

Assess transfers, safeguards, location, subprocessors, and applicable legal requirements before enabling a region.

Encryption and secrets

Encrypt in transit and at rest; isolate tenant credentials; rotate secrets; prevent secrets in logs or prompts.

Audit and rights handling

Record access and sharing; implement access, correction, objection, and deletion workflows as legally applicable.

AWS SaaS guidance emphasizes that tenant isolation must be designed explicitly; authentication alone does not prevent one tenant from accessing another tenant’s resources. Atlas should treat isolation as an independent system property and test it at every data boundary. [16]

### 5.5 API security and zero trust

NIST SP 800-207 describes zero trust as shifting protection from static network perimeters toward users, assets, and resources, with authentication and authorization performed before access. OWASP’s API Security Top 10 (2023) highlights risks including broken object-level authorization and broken authentication. For Atlas, these imply per-object access checks, tenant-aware authorization, short-lived scoped tokens, secure webhook validation, rate limiting, input validation, and routine adversarial testing. [17][18]

### 5.6 Governance questions that must be answered before launch

Who is the controller, processor, or joint controller for each workflow, and what contractual terms govern the relationship?

What is the lawful basis and specific purpose for each data category and processing operation?

Which providers and subprocessors receive the data, where are they located, and what transfer safeguards apply?

How are user and business permissions represented, reviewed, revoked, and propagated to connected providers?

How can an individual or organization view, correct, challenge, or request deletion of information as applicable?

What happens when an account is disconnected, a credential expires, a user changes roles, or a tenant is offboarded?

CONCLUSION  Identity, consent, and tenant isolation are core product infrastructure. They should be designed before Atlas connects sensitive financial and organizational data at scale.

## Paper 06  |  Regenerative impact intelligence

Interoperable outcome measurement and real-world verification

Abstract. A regenerative finance platform must connect financial flows to outcomes without presenting weak proxies as proof of impact. This paper proposes an impact data model that combines investor and sustainability frameworks with project-specific evidence and explicit verification methods. It distinguishes outputs, outcomes, and longer-term impact; tracks baselines and counterfactual limitations; and treats geospatial, document, transaction, and field evidence as complementary sources rather than automatic proof.

### 6.1 From activity to outcome

A grant disbursement is an input. A training session delivered is an activity. People completing the training is an output. Changes in income, capability, access, ecological condition, or institutional performance are potential outcomes. Long-term social and ecological change requires a causal account and careful consideration of other influences. Atlas should not equate money spent, people reached, or assets installed with verified improvement in well-being.

### 6.2 Use established frameworks as vocabularies, not shortcuts

The GIIN’s IRIS+ system provides tools and guidance for impact investors to measure, manage, and optimize impact, including thematic taxonomies and Core Metric Sets. GRI describes standards for organizations to report impacts on the economy, environment, and people using universal, sector, and topic standards. The GHG Protocol Corporate Standard provides requirements and guidance for corporate greenhouse-gas inventories. These frameworks can inform Atlas indicator libraries and reporting mappings; they do not by themselves verify a project’s claimed results. [19][20][21]

### 6.3 Impact record model

Object

Required attributes

Impact Thesis

Target population/ecosystem, intended change, theory of change, assumptions, risks, and time horizon.

Indicator

Name, definition, unit, level (input/output/outcome/impact), disaggregation, methodology, framework mapping.

Baseline and Target

Value, reference period, source, sampling method, target date, and rationale.

Observation

Observed value, time, place, data collector, method, sample, uncertainty, and linked evidence.

Intervention

Activity, resource input, responsible actor, delivery location, and implementation period.

Verification Event

Verifier, independence, protocol, evidence reviewed, result, exceptions, and expiry.

Attribution / Contribution

Causal assumptions, comparison group if any, external influences, contribution narrative, and confidence.

Impact Claim

Exact claim, audience, permitted context, supporting evidence, limitations, and approval status.

### 6.4 Verification is contextual

A land-restoration project might combine geospatial imagery, site photographs, planting logs, survival sampling, community testimony, and independent field checks. A water project might combine installation records, pump telemetry, water-quality tests, uptime logs, household access surveys, and maintenance records. A livelihoods project might combine participant rosters, business records, follow-up surveys, income data, and qualitative evidence. No single modality establishes the full outcome.

For each indicator, Atlas should define what constitutes adequate evidence, the sampling frame, measurement frequency, data quality flags, verifier independence, and the conditions that trigger remeasurement. It should make clear whether an indicator is self-reported, administratively recorded, sensor-observed, independently verified, or modeled.

### 6.5 Contribution and additionality

The presence of an observed outcome after a funded activity does not automatically prove that the activity caused it. Atlas should record the theory of change, alternative explanations, external shocks, co-funders, selection effects, and the limits of the evaluation design. Where a robust counterfactual is unavailable, the platform should use contribution language rather than causal certainty. Additionality should be evaluated against a stated baseline and plausible alternative, not implied by the fact that funding occurred.

### 6.6 Regenerative Value Exchange: a cautious design

The Regenerative Value Exchange can begin as a marketplace for discoverable, evidence-backed projects and outcomes, rather than a token market or a venue for trading speculative impact claims. Listing should require a defined project, indicator methodology, provenance, verification status, rights to publish data, and explicit limitations. Any later financial product, transferable claim, credit, or tokenized instrument would require separate market, legal, accounting, and integrity analysis. The platform should not imply that an impact metric is itself a financial asset.

### 6.7 Research tests

Test whether indicator mappings to IRIS+ / GRI / GHG Protocol reduce reporting effort without losing local context.

Compare self-reported, administrative, sensor, and independent verification data for selected pilot indicators.

Measure cost per verified outcome, evidence coverage, remeasurement rate, and uncertainty range.

Ask independent reviewers whether published claims accurately represent their evidence and limitations.

Test whether project participants understand what data are collected, how they are used, and how claims about them are shared.

CONCLUSION  Atlas should make impact claims more traceable and more honest. Its value is not to manufacture a universal impact score, but to connect funding, activity, evidence, outcomes, and limitations.

## Paper 07  |  Vendor ecosystem leverage strategy

Build, buy, partner, and integrate for a capital-efficient platform

Abstract. This paper converts the preceding architecture into a practical vendor strategy. Atlas should selectively integrate with mature systems of record, adopt open standards, use third-party services for commodity infrastructure, and build only the domain-specific capabilities that create differentiated value. The proposed launch sequence focuses on evidence-backed funding readiness and organizational intelligence, with a small connector portfolio and human-operated workflows. It defers regulated or operationally heavy activities until customer demand and governance readiness are demonstrated.

### 7.1 A decision rule for every capability

Decision

Use when

Atlas example

Integrate

A mature vendor is already the system of record and exposes suitable interfaces.

Microsoft Graph, Google Drive, QuickBooks Online, Xero, HubSpot, Salesforce.

Buy / subscribe

The capability is commodity infrastructure with better cost, security, or reliability from a specialist.

Email delivery, e-signature, identity provider, cloud object storage, observability backend.

Partner

The capability depends on regulated access, local market coverage, or trusted distribution.

Financial-data access, mobile-money connectivity, KYC/verification, local funder networks.

Build

The capability expresses Atlas’s unique evidence semantics, workflow, policy, or domain reasoning.

Evidence graph, Decision Brief, funding-readiness workflow, provenance ledger, outcome record.

Defer

The capability is expensive, regulated, low-demand, or not needed to validate the core thesis.

Full ERP, payment custody, automated lending, broad marketplace settlement, universal impact tokenization.

### 7.2 Recommended ecosystem map

Domain

Candidate ecosystem

Initial posture

Why it matters

Productivity and files

Microsoft 365 / Microsoft Graph; Google Workspace / Drive.

Select one connector based on pilot customer mix; support upload/export immediately.

Connect documents, email metadata, calendars, shared drives, and collaboration context.

Accounting

QuickBooks Online; Xero; CSV/XLSX/PDF.

Start with file import plus one API connector; add second after demand.

Build cash-flow and funding readiness without recreating accounting.

Kenyan payments

M-Pesa Daraja; GSMA-aligned mobile-money ecosystems.

Pilot where merchant account access and customer permission are established.

Connect local payment activity; do not imply universal personal account access.

Bank-data access

Plaid or locally viable aggregation providers.

Investigate country and institution coverage before commitment.

Reduce manual statement handling where lawful and technically supported.

CRM

HubSpot; Salesforce.

Optional connector after first financial workflow is validated.

Link pipeline and customer context to revenue analysis.

Signatures and contracts

DocuSign or comparable e-signature provider.

Integrate when contract evidence becomes a recurring bottleneck.

Connect agreements and signature workflow to funding and governance.

Messaging

Email; Twilio WhatsApp Business Platform.

Use for consented notifications and workflow follow-up.

Reach SMEs through familiar channels; manage opt-in, identity, and message privacy.

Cloud and integration

AWS, Azure, or another chosen primary cloud; API gateway; queues; secrets manager.

Choose one primary deployment platform; keep service interfaces portable.

Secure hosting, tenant isolation, queues, observability, and reliable processing.

Analytics and telemetry

OpenTelemetry; warehouse/BI selected for actual needs.

Adopt OpenTelemetry early; defer complex data warehouse until volume warrants it.

Trace connector and agent behavior; expose operational health.

Impact frameworks

GIIN IRIS+; GRI; GHG Protocol.

Implement a mapping layer; avoid claiming blanket certification.

Make outcome reporting interpretable across funders and projects.

### 7.3 Connector portfolio: prioritize by customer evidence

A vendor name should not become a roadmap commitment simply because it is popular. Each connector should be scored on: confirmed customer demand; data criticality; API completeness; regional availability; authorization quality; implementation and maintenance cost; rate limits; reliability; vendor lock-in; contractual terms; privacy and transfer implications; and the user’s ability to disconnect and export.

Priority

Capability

Release test

P0

Secure file upload, CSV/XLSX/PDF import, document indexing, provenance, tenant isolation.

A business can create a reliable evidence workspace without connecting an external vendor.

P0

One productivity connector (Microsoft Graph or Google Drive).

A user can authorize, ingest, revoke, and trace a bounded document workflow.

P0

One financial source path: one accounting API or structured exports, plus manual statements.

Atlas can reconcile a selected period and explain its completeness.

P0 / Pilot-specific

M-Pesa merchant/payment integration using Daraja where eligible; always retain manual fallback.

Customer authorization, relevant merchant setup, transaction reference reconciliation, and tested exceptions.

P1

A CRM connector or e-signature connector, selected from pilot bottlenecks.

It improves the same funding workflow, not merely connector count.

P1

Messaging notifications and workflow reminders.

Opt-in, delivery status, safe content, and user preference controls are tested.

P2

Additional accounting, bank-data, payment, and enterprise connectors.

A named customer segment demonstrates repeated demand and support economics.

Defer

Atlas-owned payment custody, lending decisions, full ERP, broad token exchange.

Requires separate feasibility, regulatory, capital, risk, and governance case.

### 7.4 The first coherent product

The recommended first product is an “Evidence-backed Funding Readiness Workspace” for SMEs and the institutions that support them. It combines an organizational profile, secure evidence vault, opportunity requirements, financial summary, document checklist, exception review, Decision Brief, and approval queue. The first buyer could be an SME support organization, incubator, lender, grant program, or a business itself. The product should be tested with a small number of real cases before expanding toward a comprehensive Atlas Business OS.

### 7.5 Ninety-day research-to-product plan

Period

Workstream

Concrete deliverables

Days 1–30

Problem validation and data model.

Interview 8–12 SMEs/funders/support organizations; select one funding workflow; define consent and data maps; agree canonical entities; build manual upload and review prototype.

Days 31–60

Evidence pipeline and first connectors.

Implement tenant-aware file intake, extraction, provenance, one productivity connector, one financial data path, import validation, and connector health dashboard.

Days 61–90

Decision workflow and pilot evaluation.

Generate funding-readiness briefs; add approval and audit trail; run 3–5 supervised pilot cases; measure completeness, review time, correction rates, and user trust; document go/no-go.

### 7.6 Success metrics

Time to a complete, reviewable funding-readiness dossier.

Percentage of material claims linked to source evidence and an authorized purpose.

Connector success rate, freshness lag, reconciliation exception rate, and recovery time.

Human correction rate, unsupported-claim rate, and percentage of decisions requiring escalation.

Number of repeated workflows completed by pilot customers and willingness to pay or sponsor deployment.

User ability to revoke access, export their records, and understand who received shared information.

CONCLUSION  The winning sequence is not “integrate everything”. It is to validate one high-value workflow, connect only the systems it needs, and build a reusable trust and evidence foundation that compounds with every additional integration.

## Cross-paper synthesis  |  The Atlas operating doctrine

## The seven design commitments

1.  Interoperate before replacing. Use mature vendor systems as systems of record unless a validated reason exists to replace them.

2.  Preserve provenance. Every material fact should retain where it came from, when it was observed, how it was transformed, and who may use it.

3.  Distinguish evidence from assertion. An AI extraction is not automatically a verified fact; confidence is multidimensional and purpose-specific.

4.  Separate intelligence from authority. Agents can prepare and recommend; humans and authorized institutional policies govern consequential actions.

5.  Enforce trust at every boundary. Tenant isolation, consent, scoped credentials, least privilege, and audit are architectural requirements.

6.  Measure outcomes with humility. Use common indicator frameworks while exposing methods, missing data, attribution limits, and uncertainty.

7.  Build only the distinctive layer. Atlas owns the evidence graph, orchestration, decision record, and domain workflows; specialists provide commodity infrastructure.

## Atlas’s potential sources of defensibility

The vendor catalogue itself is not a moat. Connectors can be copied, and general-purpose AI models are available to many competitors. Atlas’s defensibility must emerge from the quality and accumulated utility of its domain model: how organizations, projects, opportunities, financial records, evidence, decisions, and outcomes relate; how institutional rules are operationalized; how exceptions are resolved; and how the system learns from verified outcomes without violating data rights.

Potential asset

What compounds over time

What must be protected

Evidence graph

Validated relationships, source mappings, reconciliation patterns, and evidence requirements.

Consent, provenance, data minimization, tenant isolation, exportability.

Workflow library

Repeatable funding, verification, treasury, and impact processes.

Policy versioning, approval rights, explainability, local adaptation.

Connector framework

Reusable adapters, schema mappings, reliability and exception handling.

Secrets, scopes, API terms, vendor-change monitoring.

Institutional trust

Transparent decision records and dependable evidence exchange.

Independent review, privacy, auditability, contestability.

Outcome learning

Longitudinal link between intervention, activity, and measured outcome.

Methodological integrity, community rights, uncertainty and attribution limits.

## What Atlas should not claim yet

Do not claim AI verifies truth without independent source and authority checks, or that credentials and OAuth replace legal due diligence.

Do not claim universal access to bank, mobile-money, or payment data; coverage and permissions are provider- and market-specific.

Do not claim that an AI-generated financial profile is a regulated credit decision, audit, or assurance opinion.

Do not claim that indicator alignment alone proves impact, causality, additionality, or tradable value.

## Priority research agenda

Research question

Method

Decision informed

Which SME funding workflow is painful enough to pay for?

Interviews, workflow observation, willingness-to-pay tests, pilot conversion.

Initial customer segment and pricing model.

Which source data change funding decisions?

Compare dossiers with/without accounting, mobile-money, CRM, and document evidence.

P0 connector sequence.

What evidence is sufficient for each claim?

Funder workshops, adjudication analysis, expert review, audit sampling.

Evidence policies and reviewer workflow.

What is the smallest viable trust model?

Threat modeling, data mapping, legal review, penetration tests.

Launch security and privacy controls.

Can impact claims be independently reproduced?

Indicator protocol tests, sample verification, external reviewer assessment.

Impact reporting scope and marketplace readiness.

## References and source register

The following public sources underpin the technical and standards references in this working-paper series. Accessed 30 December 2026. Product documentation is mutable; check current release notes, regional availability, pricing, API versions, access policies, and contractual terms before implementation.

[1] OpenAPI Initiative. OpenAPI Specification v3.2.1 (10 September 2026). https://spec.openapis.org/oas/latest.html

[2] Microsoft Learn. Overview of Microsoft Graph. https://learn.microsoft.com/en-us/graph/overview

[3] Google for Developers. Google Drive API overview. https://developers.google.com/workspace/drive/api/guides/about-sdk

[4] OpenTelemetry. What is OpenTelemetry?. https://opentelemetry.io/docs/what-is-opentelemetry/

[5] Intuit Developer. QuickBooks Online API - Get started. https://developer.intuit.com/app/developer/qbo/docs/

[6] Xero Developer. Accounting API overview. https://developer.xero.com/documentation/api/accounting/overview

[7] Plaid. Transactions - Introduction to Transactions. https://plaid.com/docs/transactions/

[8] Safaricom Developers. Daraja API - Getting Started. https://developer.safaricom.co.ke/apis/GettingStarted

[9] GSMA. Mobile Money API. https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/mobile-money/mobile-money-api-2/

[10] National Institute of Standards and Technology (NIST). AI Risk Management Framework. https://www.nist.gov/itl/ai-risk-management-framework

[11] NIST. SP 800-63-4: Digital Identity Guidelines. https://pages.nist.gov/800-63-4/

[12] World Wide Web Consortium (W3C). Verifiable Credentials 2.0 family of specifications becomes a W3C Recommendation (15 May 2025). https://www.w3.org/news/2025/the-verifiable-credentials-2-0-family-of-specifications-is-now-a-w3c-recommendation/

[13] OpenID Foundation. OpenID for Verifiable Presentations 1.0 Final Specification (July 2025). https://openid.net/specs/openid-4-verifiable-presentations-1_0.html

[14] Office of the Data Protection Commissioner, Kenya. Data Protection Laws in Kenya. https://www.odpc.go.ke/data-protection-laws-kenya

[15] ODPC, Kenya. Rights of a Data Subject. https://www.odpc.go.ke/rights-of-a-data-subject/

[16] Amazon Web Services. SaaS Lens: Tenant Isolation. https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/tenant-isolation.html

[17] NIST. SP 800-207: Zero Trust Architecture. https://csrc.nist.gov/pubs/sp/800/207/final

[18] OWASP Foundation. OWASP API Security Top 10 - 2023. https://api-security.owasp.org/editions/2023/en/0x11-t10/

[19] Global Impact Investing Network (GIIN). IRIS+ Impact Toolkit. https://impacttoolkit.thegiin.org/irisplus/

[20] Global Reporting Initiative (GRI). GRI Standards. https://www.globalreporting.org/standards/

[21] GHG Protocol. Corporate Accounting and Reporting Standard. https://ghgprotocol.org/corporate-standard

[22] HubSpot Developers. Developer platform overview. https://developers.hubspot.com/docs/apps/developer-platform/overview

[23] Salesforce Developers. REST API introduction. https://developer.salesforce.com/docs/platform/api-rest/guide/intro-rest.html

[24] Docusign Developers. eSignature REST API overview. https://developers.docusign.com/docs/esign-rest-api/

[25] Twilio. WhatsApp Business Platform with Twilio. https://www.twilio.com/docs/whatsapp/api

## Research limitations

This collection is a synthesis of public standards and vendor documentation, not an exhaustive technical due-diligence review. It does not include direct vendor interviews, pricing quotations, API sandbox tests, regulator consultation, customer discovery data, or independent impact verification. API presence does not guarantee production access. Before each integration, Atlas should confirm availability, permissions, contractual constraints, data residency and transfer conditions, rate limits, security model, support commitments, version lifecycle, and total cost of ownership.

The research programme should be revised after the first supervised pilot. Customer evidence should determine which proposed components become production investments and which remain hypotheses.

INTEROPERABLE INTELLIGENCE INFRASTRUCTURE  •  WORKING PAPERS  •  v0.1     |
