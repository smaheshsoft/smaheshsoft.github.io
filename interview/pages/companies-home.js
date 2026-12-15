window.Pages = window.Pages || {};
window.Pages['companies-home'] = `
  <div class="page-header">
    <div class="breadcrumb">Company Rounds</div>
    <h1>Welcome, Mahesh 👋</h1>
    <p>Company interview questions — organized by company and round.</p>
  </div>

  <div class="stats-bar">
    <div class="stat-box"><div class="num">15</div><div class="label">Companies</div></div>
    <div class="stat-box"><div class="num">270+</div><div class="label">Questions</div></div>
    <div class="stat-box"><div class="num">27</div><div class="label">Rounds</div></div>
  </div>

  <div class="alert tip">
    <strong>💡 How to use this page</strong>
    <p>Click any company card below or use the sidebar to open that round's questions. Use “📚 All Topics Index” to jump to a specific topic, or “🏠 Home” to return here.</p>
  </div>

  <div class="card-grid">
    <div class="card" onclick="showPage('wellsfargo', document.querySelector('[onclick*=wellsfargo]'))">
      <div class="card-icon">🏦</div>
      <h3>Wells Fargo</h3>
      <p>Principal Engineer / Microservices / AKS. Service mesh, auth, CAP theorem, distributed transactions.</p>
      <div class="card-meta">
        <span class="tag blue">15 Questions</span><span class="tag">AKS</span>
        <span class="tag">Microservices</span><span class="tag">Kubernetes</span>
      </div>
    </div>
    <div class="card" onclick="showPage('alstom1', document.querySelector('[onclick*=alstom1]'))">
      <div class="card-icon">🚄</div>
      <h3>Alstom – Round 1</h3>
      <p>Builder pattern, HTTPS/TLS, certificates, symmetric vs asymmetric encryption, DevOps, High Availability.</p>
      <div class="card-meta">
        <span class="tag blue">6 Questions</span><span class="tag">Design Patterns</span><span class="tag">Security</span>
      </div>
    </div>
    <div class="card" onclick="showPage('alstom2', document.querySelector('[onclick*=alstom2]'))">
      <div class="card-icon">🚄</div>
      <h3>Alstom – Round 2</h3>
      <p>CORS, high-volume inserts, batch processing, large file uploads, JSON storage decision — PostgreSQL vs MongoDB vs Redis.</p>
      <div class="card-meta">
        <span class="tag blue">4 Questions</span><span class="tag">Architecture</span><span class="tag">Database</span>
      </div>
    </div>
    <div class="card" onclick="showPage('bosch', document.querySelector('[onclick*=bosch]'))">
      <div class="card-icon">⚙️</div>
      <h3>Bosch</h3>
      <p>Clean architecture, monolithic to microservices migration, system design, application performance improvements.</p>
      <div class="card-meta">
        <span class="tag blue">8 Questions</span><span class="tag">System Design</span><span class="tag">Migration</span>
      </div>
    </div>
    <div class="card" onclick="showPage('cts', document.querySelector('[onclick*=cts]'))">
      <div class="card-icon">💼</div>
      <h3>CTS (Cognizant)</h3>
      <p>Azure Key Vault auth, Blob storage protection, private endpoints, Terraform state, Workload Identity, AKS networking.</p>
      <div class="card-meta">
        <span class="tag blue">14 Questions</span><span class="tag">Azure Security</span><span class="tag">Terraform</span>
      </div>
    </div>
    <div class="card" onclick="showPage('netsmart', document.querySelector('[onclick*=netsmart]'))">
      <div class="card-icon">🏥</div>
      <h3>Netsmart</h3>
      <p>EY project architecture, Azure Functions in containers, KEDA auto-scaling, CAP theorem, multi-tenant architecture.</p>
      <div class="card-meta">
        <span class="tag blue">6 Questions</span><span class="tag">KEDA</span><span class="tag">Multi-Tenant</span>
      </div>
    </div>
    <div class="card" onclick="showPage('netsmart2', document.querySelector('[onclick*=netsmart2]'))">
      <div class="card-icon">🏥</div>
      <h3>Netsmart – 2nd Attempt</h3>
      <p>OAuth/PKCE &amp; grant types, Angular cross-component data, Docker ARG/ENV, AKS vs App Service, Repository pattern internals, LINQ vs SP, EF Core DB-First vs Code-First, async/sync &amp; thread starvation, why .NET Core, Chain of Responsibility middleware, scalable EHR system design.</p>
      <div class="card-meta">
        <span class="tag blue">21 Questions</span><span class="tag">OAuth/PKCE</span>
        <span class="tag">System Design</span><span class="tag">EF Core</span>
      </div>
    </div>
    <div class="card" onclick="showPage('wipro', document.querySelector('[onclick*=wipro]'))">
      <div class="card-icon">🔷</div>
      <h3>Wipro</h3>
      <p>URL shortener design, Saga pattern, State machine, DevSecOps, VM migration (6R), Micro Frontend, Angular NgRx.</p>
      <div class="card-meta">
        <span class="tag blue">20 Questions</span><span class="tag">Architect Level</span>
        <span class="tag">Frontend</span><span class="tag">Cloud Migration</span>
      </div>
    </div>
    <div class="card" onclick="showPage('aezion', document.querySelector('[onclick*=aezion]'))">
      <div class="card-icon">🧭</div>
      <h3>Aezion – Round 1</h3>
      <p>SOLID vs patterns, DI internals, service communication patterns, GC &amp; Dispose, MVC vs MVVM, AuthN/AuthZ, MFA, PII/GDPR, data consolidation design.</p>
      <div class="card-meta">
        <span class="tag blue">24 Questions</span><span class="tag">Security</span>
        <span class="tag">.NET Internals</span><span class="tag">System Design</span>
      </div>
    </div>
    <div class="card" onclick="showPage('solera', document.querySelector('[onclick*=solera]'))">
      <div class="card-icon">🔋</div>
      <h3>Solera – Attempt 1 (earlier)</h3>
      <p>MCP usage &amp; rationale, GenAI/RAG + Agentic AI on Battery Swapping, currency handling, C# code review (LINQ deferred execution, SQL injection), concurrency &amp; load, platform architecture.</p>
      <div class="card-meta">
        <span class="tag blue">10 Questions</span><span class="tag">GenAI / MCP</span>
        <span class="tag">Code Review</span><span class="tag">Concurrency</span>
      </div>
    </div>
    <div class="card" onclick="showPage('amtech', document.querySelector('[onclick*=amtech]'))">
      <div class="card-icon">🧵</div>
      <h3>AM Tech Software – Round 1</h3>
      <p>Timeout diagnosis, LLM caching &amp; cost, RAG accuracy tuning, parallel API calls &amp; cancellation, thread pool starvation, SemaphoreSlim, monolith→microservices buy-in, slow query diagnosis, AI cost justification, async non-blocking UI.</p>
      <div class="card-meta">
        <span class="tag blue">13 Questions</span><span class="tag">Concurrency</span>
        <span class="tag">AI Cost</span><span class="tag">Performance</span>
      </div>
    </div>
    <div class="card" onclick="showPage('amtech2', document.querySelector('[onclick*=amtech2]'))">
      <div class="card-icon">🧵</div>
      <h3>AM Tech Software – Round 2</h3>
      <p>Multi-agent memory sharing, search &amp; AI cost optimization, deterministic RAG, hallucination mitigation, legacy migration strategy, RAG system design, fully automated agent SDLC, DI captive dependency bug, TaskCompletionSource trace.</p>
      <div class="card-meta">
        <span class="tag blue">11 Questions</span><span class="tag">Agentic AI</span>
        <span class="tag">Async/Await</span><span class="tag">DI Lifetimes</span>
      </div>
    </div>
    <div class="card" onclick="showPage('amtech3', document.querySelector('[onclick*=amtech3]'))">
      <div class="card-icon">🚌</div>
      <h3>AM Tech Software – Round 3</h3>
      <p>City bus tracking system design — IoT Hub ingestion, real-time ETA, stop displays, Redis and database consistency, failover and data loss, cache staleness, fan-out to riders, telemetry scaling, ingestion-API failure and data loss, event-stream outage and recovery, and safely rolling out a new ETA algorithm.</p>
      <div class="card-meta">
        <span class="tag blue">11 Questions</span><span class="tag">System Design</span>
        <span class="tag">IoT</span><span class="tag">Real-Time</span>
      </div>
    </div>
    <div class="card" onclick="showPage('amtech4', document.querySelector('[onclick*=amtech4]'))">
      <div class="card-icon">🔄</div>
      <h3>AM Tech Software – Round 4</h3>
      <p>Legacy on-premises to multi-tenant SaaS migration — tenancy models, client data migration, on-prem and cloud synchronisation, tenant isolation, minimal-downtime cutover, rollback and reverse sync, schema differences, conflicts, duplicates and sync failures.</p>
      <div class="card-meta">
        <span class="tag blue">7 Questions</span><span class="tag">Migration</span>
        <span class="tag">Multi-Tenant</span><span class="tag">Data Sync</span>
      </div>
    </div>
    <div class="card" onclick="showPage('epam1', document.querySelector('[onclick*=epam1]'))">
      <div class="card-icon">🧩</div>
      <h3>EPAM – Round 1</h3>
      <p>Pre-sales and proposal architecture — Battery Swapping platform walkthrough, proposal structure, architecture artifacts beyond UML and NFRs, C4 model, cost estimation, customer-facing design deliverables, a 4-hour time-boxed design, technology selection, AI adoption in the current project, upskilling, cost estimation for a RAG-based AI project, application security in transit, in storage and at rest, and the system integrations.</p>
      <div class="card-meta">
        <span class="tag blue">14 Questions</span><span class="tag">Proposal</span>
        <span class="tag">C4 Model</span><span class="tag">Estimation</span>
      </div>
    </div>
    <div class="card" onclick="showPage('epam2', document.querySelector('[onclick*=epam2]'))">
      <div class="card-icon">🎓</div>
      <h3>EPAM – Round 2</h3>
      <p>DevOps CI/CD role and release process, plus a university online-learning platform case study: clarifying questions, architecture, auto-grading, subscriptions, offline-to-online migration, delivery approach and one-year plan, ROI, APIs, choosing an AI model, AI in the SDLC, common architect issues, event-driven result preparation, modular monolith versus microservices, the initial offline-to-online data load, and how to evaluate technology and design choices.</p>
      <div class="card-meta">
        <span class="tag blue">16 Questions</span><span class="tag">System Design</span>
        <span class="tag">DevOps</span><span class="tag">ROI</span>
      </div>
    </div>
    <div class="card" onclick="showPage('truevalue1', document.querySelector('[onclick*=truevalue1]'))">
      <div class="card-icon">🏷️</div>
      <h3>Truevaluelabs – Round 1</h3>
      <p>Multi-tenant design and data isolation, tenant resolution and user-to-tenant mapping, zero trust, legacy application to agent and MCP tools, Angular state management, Microsoft token authentication with backend authorization, avoiding per-request tenant lookups, POST-only middleware, and resolving two implementations of one interface.</p>
      <div class="card-meta">
        <span class="tag blue">9 Questions</span><span class="tag">Multi-Tenant</span>
        <span class="tag">Zero Trust</span><span class="tag">.NET</span>
      </div>
    </div>
    <div class="card" onclick="showPage('solera2', document.querySelector('[onclick*=solera2]'))">
      <div class="card-icon">🚗</div>
      <h3>Solera – Attempt 2, Round 2</h3>
      <p>Four code-review snippets (captive DbContext, null handling, modifying a list while iterating, API controller) and agentic AI design: agent framework vs tool, handover, context and cost control, semantic vs hybrid search, security, small models, and the supervisor pattern.</p>
      <div class="card-meta">
        <span class="tag blue">16 Questions</span><span class="tag">Code Review</span><span class="tag">Agentic AI</span><span class="tag">RAG</span>
      </div>
    </div>
    <div class="card" onclick="showPage('soleraprep', document.querySelector('[onclick*=soleraprep]'))">
      <div class="card-icon">📘</div>
      <h3>Solera – Next-Round Prep Guide</h3>
      <p>One-page preparation guide from the recruiter's notes: system design, C# and LINQ drills including ±5 second sensor matching, DI and EF Core, outbox and idempotency, troubleshooting, multitenancy, AI / RAG / MCP, and a code-review exercise.</p>
      <div class="card-meta">
        <span class="tag blue">Prep Guide</span><span class="tag">Coding Drills</span><span class="tag">Design</span><span class="tag">AI</span>
      </div>
    </div>
    <div class="card" onclick="showPage('solera1', document.querySelector('[onclick*=solera1]'))">
      <div class="card-icon">🚗</div>
      <h3>Solera – Attempt 2, Round 1 (recent)</h3>
      <p>Driving-video telemetry platform design with the panel's feedback: scale estimation before technology, PostgreSQL partitioning and denormalization, Cassandra modelling, plus or minus five second event correlation SQL, sliding-window and heap algorithms, real-time streaming, transactional outbox with idempotency and DLQ, observability metrics, embeddings, prompt injection and agent frameworks.</p>
      <div class="card-meta">
        <span class="tag blue">15 Questions</span><span class="tag">System Design</span>
        <span class="tag">Time-Series</span><span class="tag">Agentic AI</span>
      </div>
    </div>
    <div class="card" onclick="showPage('alegeus1', document.querySelector('[onclick*=alegeus1]'))">
      <div class="card-icon">🏛️</div>
      <h3>Alegeus – Round 1</h3>
      <p>Migrating a 25-year-old on-premises system to the cloud, database data-movement tools, REST API design for an Employee resource, keyed dependency injection, async output order, Skip and Take paging, and fixing an EXISTS query on an encrypted column.</p>
      <div class="card-meta">
        <span class="tag blue">7 Questions</span><span class="tag">Cloud Migration</span><span class="tag">REST API</span><span class="tag">C# / SQL</span>
      </div>
    </div>
    <div class="card" onclick="showPage('carlzeiss1', document.querySelector('[onclick*=carlzeiss1]'))">
      <div class="card-icon">🔬</div>
      <h3>Carl Zeiss – Round 1</h3>
      <p>Mutual TLS, certificate-based service authentication, token flow through Azure APIM to the API, top 3 per department in SQL and LINQ, protecting a public URL, lossless event-driven design, module federation, OAuth flows how APIM validates Microsoft tokens (and whether it calls Entra ID each time), and device integration.</p>
      <div class="card-meta">
        <span class="tag blue">11 Questions</span><span class="tag">mTLS</span><span class="tag">OAuth</span><span class="tag">SQL + LINQ</span>
      </div>
    </div>
    <div class="card" onclick="showPage('carlzeiss2', document.querySelector('[onclick*=carlzeiss2]'))">
      <div class="card-icon">🔬</div>
      <h3>Carl Zeiss – Round 2</h3>
      <p>Current role, how to design a solution, toughest challenges (serverless to AKS, public tracking page), correlation IDs across microservices, career roadmap, team challenges, enforcing standards, and non-functional aspects of design and review.</p>
      <div class="card-meta">
        <span class="tag blue">9 Questions</span><span class="tag">Design</span><span class="tag">Leadership</span><span class="tag">Standards</span>
      </div>
    </div>
    <div class="card" onclick="showPage('hycu1', document.querySelector('[onclick*=hycu1]'))">
      <div class="card-icon">☁️</div>
      <h3>HYCU – Round 1</h3>
      <p>Agent-to-agent handover, how a RAG pipeline is built, frameworks for agentic and RAG systems, agentic AI experience, project and domain experience, and about HYCU.</p>
      <div class="card-meta">
        <span class="tag blue">6 Questions</span><span class="tag">Agentic AI</span><span class="tag">RAG</span><span class="tag">A2A / MCP</span>
      </div>
    </div>
    <div class="card" onclick="showPage('zarthi1', document.querySelector('[onclick*=zarthi1]'))">
      <div class="card-icon">🛒</div>
      <h3>Zarthi – Round 1</h3>
      <p>Introduction and career roadmap (Senior Enterprise Architect / technology leadership), approach to a customer problem statement, high-availability design and the event-driven patterns followed.</p>
      <div class="card-meta">
        <span class="tag blue">5 Questions</span><span class="tag">Approach</span><span class="tag">High Availability</span><span class="tag">Event-Driven</span>
      </div>
    </div>
    <div class="card" onclick="showPage('zarthi2', document.querySelector('[onclick*=zarthi2]'))">
      <div class="card-icon">🛒</div>
      <h3>Zarthi – Round 2</h3>
      <p>Retail platform design review: the problem statement and proposed solution, designing from failure modes, order placement when services fail, confirm-first order flow with a 202 fallback, payment provider silence, cost reduction when orders fall 30% with legacy still running, and rollback of the first store to legacy.</p>
      <div class="card-meta">
        <span class="tag blue">9 Questions</span><span class="tag">System Design</span><span class="tag">Resilience</span><span class="tag">Migration</span>
      </div>
    </div>
  </div>

  <div class="alert" style="margin-top:24px;">
    <strong>⚠️ Key Feedback from Interviewers</strong>
    <p>
      <strong>Bosch:</strong> Focus on architecture-level answers, not just code fixes.<br>
      <strong>CTS:</strong> Strengthen Workload Identity, Private Endpoints, Terraform state management.<br>
      <strong>Netsmart:</strong> Prepare KEDA, multi-tenancy, and cloud-native patterns in depth.<br>
      <strong>Wipro:</strong> Brush up on architecture concepts — system design, event-driven, micro frontend.
    </p>
  </div>
`;
