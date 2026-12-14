---
dest: ChetanRakheja_CV.pdf
stylesheet:
  - cv-style.css
body_class: markdown-body
pdf_options:
  format: A4
  margin: 10mm
  printBackground: true
---

# Chetan Rakheja

New Delhi / NCR, India · +91 99104 54745 · rakhejachetan@gmail.com
[linkedin.com/in/chetanrakheja](https://www.linkedin.com/in/chetanrakheja/) · [github.com/chetanrakheja](https://github.com/chetanrakheja)

---

## Senior SDET | Test Automation · API · Mobile · AI-Assisted Testing

## Summary

SDET with 7.5 years in software testing, fully focused on test automation across web (4.5 years), mobile on Android and iOS (3 years) and backend/API (7.5 years) for enterprise banking and telecom systems. Works across a mixed stack in Java (4 years), Python (3.5 years) and JavaScript, chosen per project and product need, with 3–4 years on AWS. Mostly owns projects end-to-end, and on select projects leads and delegates to an assigned team to deliver faster.

Uses AI daily to write test cases and automation scripts, working directly in the main repository, and builds custom tools and MCPs that connect AI to databases for automated testing and quick verification checks. Built AICredits.in, a multi-provider LLM gateway with 5,000+ users, by directing AI coding agents.

---

## Technical Skills

- **Test Automation:** Selenium, Playwright, Appium (Android and iOS), Rest Assured, Postman, Pytest, JMeter; API, web, mobile and backend testing; 7.5 years of experience
- **AI & LLM:** AI-assisted test case and automation script generation, AI coding agents (Cursor, Claude Code, Codex), Agentic AI, MCP (custom server and client tooling connecting AI to databases), LLM evaluation (Ragas, DeepEval; coursework), LLM API integration (Claude, OpenAI, Gemini, Bedrock: chat, streaming, tool calling, embeddings), prompt engineering, multi-provider routing, LLM cost and usage governance, RAG (conceptual)
- **Languages & Frameworks:** Java (4 years), Python (3.5 years), JavaScript, TypeScript, React / Next.js, SQL, REST API design (OpenAPI), microservices
- **Data & Databases:** Apache Kafka, Avro schemas / contract testing, Apache Airflow, Parquet, Pandas, PostgreSQL (incl. pgvector), Redis, MongoDB, MySQL, Oracle
- **CI/CD, Cloud & Observability:** GitHub Actions, GitLab CI, Jenkins, Docker, Kubernetes / OpenShift (kubectl), Linux, AWS (3–4 years), working knowledge of GCP and Azure; Prometheus, Grafana, Loki, Alertmanager
- **Test Reliability:** regression and integration suites (1,400+ automated tests), API contract testing, distributed-system validation, performance testing (JMeter), root-cause analysis

---

## Projects

### AICredits.in — LLM API Gateway · Jan 2026 – Present
Built by directing AI coding agents (Claude Code, Codex); I own the requirements, review, testing, operations and cost. Maintained part-time, a few hours a week.
- Delivered a multi-provider LLM gateway exposing OpenAI-compatible (Chat Completions, Responses, embeddings, image, audio) and Anthropic Messages APIs, translating across provider formats with streaming (SSE) and tool calling, plus a production MCP server, user dashboard and admin console; Go backend, Next.js/React front end.
- **Making AI-written code trustworthy:** 1,400+ automated tests, a **GitHub Actions CI/CD pipeline** (Go tests, frontend lint/typecheck/build, and an integration job against Postgres and Redis on every push and PR), a regression test for every production bug, and SHA-pinned deploys with a pre-deploy billing smoke test and health-check gating.
- **Billing correctness & monitoring:** automated alerts for billing discrepancies (completed but billed at zero, delivered-but-unbilled, zero-cost fallbacks); found and fixed two real production billing defects (double-deduction, token overbilling).
- **Usage observability (Grafana):** 14 dashboards, ~50 custom Prometheus metrics and 22 alert rules covering requests, tokens, latency, errors, cost and margin by provider, model and user, with a per-request record and credit ledger so any charge can be traced and reconciled.
- **Guardrails, cost control & reliability:** agent permission policy and a read-only observability CLI for safe production triage (I approve every change before deploy); cross-provider fallback, per-key and per-user spend budgets and rate limits; graceful shutdown that flushes in-flight billing batches, daily backups with a hot standby, scoped API keys and secret scrubbing in logs.
- **Personal automation & scraping tooling:** built personal automation and scraping tools for web and mobile apps, using AI tools (Cursor, Claude) to speed up development.

### AI Framework for Assistant Coding · 2026 – Present
Built a framework for developing with AI coding assistants (Claude Code, Codex, Gemini, Cursor): an orchestrator plans while workers each take one task in an isolated git worktree with a written brief, and a human approves anything that leaves the machine. Deterministic checks keep AI-written code honest: mutation testing, property-based invariants, reusable skills and permission policies.

---

## Professional Experience

### Iris Software Pvt. Ltd. — Client: National Australia Bank (NAB)
**Senior Software Development Engineer in Test** | Jul 2025 – Present

- Designed and built an **Agentic AI tooling proof of concept (MCP-compatible)** in a test environment, enabling LLM agents to execute multi-step API workflows, verify database state, generate test cases from technical specifications and extract engineering artifacts.
- Use AI tools (Cursor, Claude) to write test cases and automation scripts, working directly in the main repository, and built custom tools and MCPs connecting AI with databases to automate testing and quick verification checks.
- Prototyped LLM workflows that analyse enterprise codebases to surface likely fault locations and error context for developers.
- Built an **Avro-based contract-testing framework** validating microservice integrations and backward compatibility.
- Automated Kafka schema and event verification across distributed services.
- Validated Apache Airflow / Parquet pipelines delivering to Kafka topics and databases, and tested data helper functions with Pandas and Jupyter notebooks; delivered Java (Gradle) and SQL-driven backend verification integrated into CI.

### Orange Business Services — Gurugram, India
**System Software Engineer** | Sep 2022 – Jul 2025

- Built and owned Python automation platforms (Pytest, Requests, Selenium) for REST API, UI and backend validation of distributed microservices, integrated into GitLab CI/CD pipelines.
- Designed REST API and backend validation against MongoDB and SQL; ran JMeter performance suites that surfaced API bottlenecks and thread contention.
- Dockerized the platform for portable execution; worked with DevOps to stabilise CI/CD and reduce flaky tests.
- Integrated Prometheus APIs and monitored service health in Grafana; deployed and operated services on OpenShift (cron, log analysis, troubleshooting).
- Automated daily production verification (30+ minutes saved per day); built Python utilities for production data parsing and automated reporting.
- Owned projects end-to-end; led and delegated tasks to an assigned team on select projects to deliver faster. Mentored 4+ junior engineers and rolled out API testing best practices across the team.

### Comviva Technologies (Tech Mahindra) — Gurugram, India
**Software Development Engineer in Test** | Sep 2019 – Sep 2022

- Automated 195+ Appium test cases, cutting manual regression time by 50%+; built reusable Java modules and JMeter API load tests.
- Identified, triaged and verified 490+ defects across releases of financial mobile applications; Oracle SQL backend validation.
- Selected for on-site delivery on the Qatar National Bank (QNB) engagement.

---

## Certifications

- **Building with the Claude API** — Anthropic (May 2026)
- **Claude Code in Action** — Anthropic (Mar 2026)
- GenAI with Python — ChaiCode (Nov 2025)
- Prompt Design in Vertex AI — Google Cloud (Apr 2025)
- ISTQB Foundation Level (2019)

## Education

- **MCA** — Indira Gandhi National Open University (2019–2023)
- **BCA** — Jagannath International Management School, New Delhi (2016–2019)
