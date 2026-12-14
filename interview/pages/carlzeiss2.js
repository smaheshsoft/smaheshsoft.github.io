window.Pages = window.Pages || {};
window.Pages['carlzeiss2'] = `
  <div class="page-header">
    <div class="breadcrumb">Home › <span>Carl Zeiss – Round 2</span></div>
    <h1>🔬 Carl Zeiss — Round 2: Role, Solution Design, Toughest Challenges, Correlation IDs, Career Goals, Team Standards</h1>
    <p>Current role and responsibilities · how you design a solution · complex challenges and toughest achievement (serverless to AKS, public battery tracking page) · correlation IDs across microservices · career roadmap · daily team challenges · enforcing standards · non-functional aspects in design and review</p>
  </div>
  <div class="stats-bar" style="margin-bottom:20px;">
    <div class="stat-box"><div class="num">9</div><div class="label">Questions</div></div>
    <div class="stat-box"><div class="num">4</div><div class="label">Behavioural / Leadership</div></div>
    <div class="stat-box"><div class="num">5</div><div class="label">Design / Engineering</div></div>
    <div class="stat-box"><div class="num">1</div><div class="label">Correlation ID Code</div></div>
  </div>
  <div class="warn-box" style="margin-bottom:16px;">⚠️ Round 1 feedback said they want <strong>stronger security and medical-device depth</strong>, and less reliance on Azure-managed services. Weave that into every answer here: name the security control, and say what you would run yourself if the managed service were not allowed. Describe only what you actually did — the bracketed placeholders [ ] are for your own real details, and any figure not on your resume is deliberately left out.</div>
  <div class="qa-list">

    <div class="qa-card">
      <div class="qa-num">Q1</div>
      <div class="qa-body">
        <div class="qa-question">Explain your current role and responsibilities.</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Structure — one line, then four buckets, then one outcome</div>
          <div class="qa-answer">"I am a Principal Architect at Wissen Technology, working on a Battery Swapping and Energy Platform. Devices at the stations send telemetry through IoT Hub and Event Hub into Azure Functions and AKS-hosted microservices, with PostgreSQL, Redis and Blob storage for data, plus a GenAI and RAG assistant on Azure AI Search. My job is to own the architecture and make sure the teams deliver it safely."</div></div>

          <div class="ans-block"><div class="ans-label">Responsibilities to cover</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Area</div><div>What you do</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Architecture</div><div>Service boundaries, event flows, data stores, multi-region design, architecture decisions recorded as short ADRs</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Security</div><div>Threat modelling, identity and token design, secrets management, protecting public endpoints, secure delivery pipeline</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Delivery</div><div>CI/CD with Azure DevOps and GitHub, Docker, Kubernetes and Terraform; release cycle moved from 6 weeks to 2; delivery about 50% faster</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Reliability and cost</div><div>Availability target of 99.99%, multi-region, observability, about 20% infrastructure cost savings</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">People</div><div>Design and code reviews, mentoring, setting standards, unblocking teams [say your team size and what you actually lead]</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">AI</div><div>GenAI and RAG on Azure AI Search, MCP tool integration</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "I split my time between hands-on design and review, security and reliability decisions, and enabling the team. For this audience I would add: the device side of the platform is connected hardware, so I think about identity, update safety and offline behaviour, not just cloud services."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q2</div>
      <div class="qa-body">
        <div class="qa-question">How do you design a solution? What considerations do you make?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — start from the problem and constraints, not the technology; decide the hard-to-change things first and document why</div>
          <div class="flow-box">
            <div class="flow-step">1 Understand the problem, users and success measures</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">2 Capture constraints: compliance, data, budget, team skills, deadline</div><div class="flow-arrow">→</div>
            <div class="flow-step">3 Identify quality attributes and rank them</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">4 Sketch options (2 or 3) and trade-offs</div><div class="flow-arrow">→</div>
            <div class="flow-step">5 Threat model and failure modes</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">6 Decide, record the ADR, prove the riskiest part with a spike</div><div class="flow-arrow">→</div>
            <div class="flow-step">7 Build incrementally, measure, review</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Considerations I always make</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Consideration</div><div>Question I ask</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Functional fit</div><div>Does it solve the actual business problem, and what is out of scope?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Security and privacy</div><div>Who can do what, what data is sensitive, where does it live, what is the attack surface?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Scalability</div><div>What grows: users, devices, events, data? Where is the bottleneck?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Reliability</div><div>What fails, what happens then, and can we recover (retries, idempotency, failover, backup)?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Performance</div><div>Latency targets, caching, data access patterns</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Observability</div><div>Can we trace one request across services and see health without a debugger?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Maintainability</div><div>Can the team change it safely: boundaries, tests, standards, documentation?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Cost</div><div>Run cost at expected load; is managed or self-run cheaper over time?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Portability</div><div>If a managed service is not allowed, what is the replacement and who operates it?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Delivery</div><div>How do we build, test, deploy, roll back, and migrate data safely?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Compliance</div><div>Audit trail, data residency, retention, and for a regulated device, traceability and change control</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Example to anchor it — the battery platform event path</div>
          <div class="flow-box">
            <div class="flow-step">Device</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">IoT Hub</div><div class="flow-arrow">→</div>
            <div class="flow-step">Event Hub</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Azure Functions</div><div class="flow-arrow">→</div>
            <div class="flow-step">AKS microservices</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">PostgreSQL / Redis / Blob</div>
          </div>
          <p>Say why: decoupled ingestion absorbs bursts, services scale independently, and each hop has a replacement if managed Azure is not an option (MQTT broker, Kafka, self-run Kubernetes, PostgreSQL with Patroni).</p></div>

          <div class="tip-box">✅ Interview line: "I rank the quality attributes with the business first, because I cannot maximise all of them. Then I compare options against that ranking, threat-model the favourite, and write down the decision and the trade-off so the team understands why, not just what."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q3</div>
      <div class="qa-body">
        <div class="qa-question">What were the most complex challenges in your career and your toughest achievement? (Serverless compute to AKS migration; public access to the battery tracking page)</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Use STAR: Situation, Task, Action, Result — and finish with what you learned</div>
          <div class="qa-answer">Pick the one you can speak about for three minutes with detail. Both below are on your resume's platform; replace the bracketed parts with what really happened.</div></div>

          <div class="ans-block"><div class="ans-label">Challenge A — Serverless compute to AKS migration</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:0.9fr 2.9fr;"><div class="dt-name">Situation</div><div>Event processing ran on serverless functions. As load and the number of services grew, we hit limits [say which ones you actually hit: cold starts, execution time, concurrency, cost, networking, local debugging, shared libraries]</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 2.9fr;"><div class="dt-name">Task</div><div>Move the right workloads to AKS microservices without losing events, without downtime, and without a big-bang cutover</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 2.9fr;"><div class="dt-name">Action</div><div>Decided what to move and what to keep serverless; containerised services; ran old and new side by side consuming the same stream through separate consumer groups; moved traffic gradually; added autoscaling, health probes and dashboards; rollback by switching consumers back</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 2.9fr;"><div class="dt-name">Result</div><div>Platform on AKS with multi-region and 99.99% availability target, release cycle 6 to 2 weeks, about 20% infrastructure cost savings (resume-backed; link only the parts you can truthfully tie to this move)</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Migration approach to describe</div>
          <div class="flow-box">
            <div class="flow-step">1 Assess each function: stateful? long running? hot path?</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">2 Containerise one low-risk service first</div><div class="flow-arrow">→</div>
            <div class="flow-step">3 Run in parallel, compare outputs</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">4 Shift traffic in steps</div><div class="flow-arrow">→</div>
            <div class="flow-step">5 Retire the function once stable</div>
          </div>
          <p>Key risks and answers: duplicate processing during overlap (idempotent handlers), ordering (partition keys), secrets (Key Vault with workload identity), and operating burden (you now own scaling, patching and upgrades — the honest trade-off of leaving fully managed serverless).</p></div>

          <div class="ans-block"><div class="ans-label">Challenge B — public access to the battery tracking page</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:0.9fr 2.9fr;"><div class="dt-name">Situation</div><div>A tracking page had to be reachable by people without an account, while location and battery data is sensitive</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 2.9fr;"><div class="dt-name">Task</div><div>Allow anonymous viewing of one item without exposing other items or enabling scraping</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 2.9fr;"><div class="dt-name">Action</div><div>Unguessable, signed, expiring link per item; server checks the link maps to that one resource (no sequential IDs); read-only, minimal fields; rate limiting and bot protection at the edge (WAF); short-lived access; no personal data in the response; audit and alert on abuse [say what you actually implemented]</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 2.9fr;"><div class="dt-name">Result</div><div>Public sharing without opening the platform; [say the real outcome]</div></div>
          </div></div>

          <div class="warn-box">⚠️ The 6-to-2 week release cycle, 99.99% availability, 50% faster delivery and 20% cost saving are your only resume-backed numbers. Do not add any others under pressure — "I do not have the exact figure, but the direction was…" is acceptable.</div>
          <div class="tip-box">✅ Interview line: "My toughest achievement was moving workloads from serverless to AKS without losing a single event or causing downtime. The hard part was not Kubernetes, it was the overlap period: duplicates, ordering and rollback. We handled it with idempotent consumers, parallel run and gradual traffic shift."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q4</div>
      <div class="qa-body">
        <div class="qa-question">Multiple microservices communicated with no tracking or correlation ID, so checking and debugging was difficult. We fixed it with a correlation ID. How?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — generate one ID at the edge, accept it if present, pass it on every call and message, put it in every log line and response, and use the standard trace context so tools can follow it</div>
          <div class="flow-box">
            <div class="flow-step">Client / gateway creates or accepts X-Correlation-ID</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Service A middleware reads it, stores in log scope</div><div class="flow-arrow">→</div>
            <div class="flow-step">Outgoing HTTP handler adds the header</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Message carries it as a property</div><div class="flow-arrow">→</div>
            <div class="flow-step">Service B repeats the same steps</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Search one ID across all logs</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">1. Middleware: read or create, log with it, return it</div>
          <div class="code-box">public class CorrelationIdMiddleware
{
    public const string Header = "X-Correlation-ID";
    private readonly RequestDelegate _next;
    private readonly ILogger&lt;CorrelationIdMiddleware&gt; _log;

    public CorrelationIdMiddleware(RequestDelegate next, ILogger&lt;CorrelationIdMiddleware&gt; log)
    { _next = next; _log = log; }

    public async Task Invoke(HttpContext ctx)
    {
        var id = ctx.Request.Headers[Header].FirstOrDefault();
        if (string.IsNullOrWhiteSpace(id) || id.Length &gt; 64)   // validate: do not trust blindly
            id = Guid.NewGuid().ToString("N");

        ctx.Items[Header] = id;
        ctx.Response.Headers[Header] = id;              // caller can quote it in a support ticket

        using (_log.BeginScope(new Dictionary&lt;string, object&gt; { ["CorrelationId"] = id }))
        {
            await _next(ctx);
        }
    }
}

app.UseMiddleware&lt;CorrelationIdMiddleware&gt;();</div></div>

          <div class="ans-block"><div class="ans-label">2. Forward it on every outgoing HTTP call</div>
          <div class="code-box">public class CorrelationIdHandler : DelegatingHandler
{
    private readonly IHttpContextAccessor _accessor;
    public CorrelationIdHandler(IHttpContextAccessor accessor) { _accessor = accessor; }

    protected override Task&lt;HttpResponseMessage&gt; SendAsync(HttpRequestMessage req, CancellationToken ct)
    {
        var id = _accessor.HttpContext?.Items[CorrelationIdMiddleware.Header] as string;
        if (id != null) req.Headers.TryAddWithoutValidation(CorrelationIdMiddleware.Header, id);
        return base.SendAsync(req, ct);
    }
}

builder.Services.AddHttpContextAccessor();
builder.Services.AddTransient&lt;CorrelationIdHandler&gt;();
builder.Services.AddHttpClient("orders").AddHttpMessageHandler&lt;CorrelationIdHandler&gt;();</div></div>

          <div class="ans-block"><div class="ans-label">3. Messages and events: carry it as a property, restore it in the consumer</div>
          <div class="code-box">// producer
var msg = new ServiceBusMessage(payload) { CorrelationId = correlationId };
msg.ApplicationProperties["CorrelationId"] = correlationId;

// consumer
var id = args.Message.CorrelationId ?? Guid.NewGuid().ToString("N");
using (log.BeginScope(new Dictionary&lt;string, object&gt; { ["CorrelationId"] = id }))
{
    await HandleAsync(args.Message);
}</div></div>

          <div class="ans-block"><div class="ans-label">Even better: standard trace context (OpenTelemetry)</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">W3C traceparent</div><div>A standard header carrying trace ID and span ID; .NET Activity propagates it automatically through HttpClient</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">OpenTelemetry</div><div>Gives distributed traces (a timeline across services), not just searchable logs; export to Application Insights, or self-managed Jaeger, Tempo and Grafana</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Logs</div><div>Structured logs (Serilog) include TraceId and CorrelationId on every line so logs and traces link</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Business ID</div><div>Keep a separate business correlation (order or swap ID) in addition to the technical trace ID</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Security notes</div>
          <p>Never put personal data or tokens in the ID; validate length and characters to prevent log injection; the ID identifies a request, it is not an authorisation. Because it works with open standards, the same design runs with self-managed tooling.</p></div>

          <div class="tip-box">✅ Interview line: "We could not follow a request across services, so debugging meant guessing. We generated the ID at the gateway, propagated it through HTTP headers and message properties, added it to every structured log, and moved to W3C trace context with OpenTelemetry so we also get traces. A support ticket with one ID now finds the whole path in minutes." [only claim the time improvement if you measured it]</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q5</div>
      <div class="qa-body">
        <div class="qa-question">What is your future career goal and roadmap?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — stay a hands-on architect who grows breadth in security and regulated domains and depth in platform and AI, and who multiplies the team</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:0.8fr 2.9fr;"><div>Horizon</div><div>Goal</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 2.9fr;"><div class="dt-name">Next 6–12 months</div><div>Deepen security architecture (Zero Trust, threat modelling, secure SDLC), learn the regulated medical-software lifecycle (IEC 62304, ISO 14971, IEC 81001-5-1), and build skill in self-managed and hybrid platforms</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 2.9fr;"><div class="dt-name">1–3 years</div><div>Own architecture for a product line end to end: reference architectures, platform standards, and a team of strong engineers I have grown</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 2.9fr;"><div class="dt-name">3–5 years</div><div>Enterprise or solution architect leadership: technical strategy, governance that helps rather than blocks, and responsible AI in products</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "I want to remain close to the code while widening my scope. This role fits because it asks for exactly the areas I am investing in: security, regulated devices, and platforms that work with or without a particular cloud vendor. I would like to grow here and become the person who sets the technical direction and raises the team's level."</div>
          <div class="warn-box">⚠️ Keep it consistent with the role: do not say you want to leave hands-on work, and do not claim certifications you do not hold. Say "working towards" only if true.</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q6</div>
      <div class="qa-body">
        <div class="qa-question">What challenges do you face on a daily basis from dev team members?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — frame them as recurring engineering and communication gaps you handle, never as blaming people</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.4fr 1.6fr;"><div>Recurring challenge</div><div>Why it happens</div><div>What I do</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.4fr 1.6fr;"><div class="dt-name">Unclear requirements</div><div>Stories without acceptance criteria</div><div>Clarify with the product owner before coding; write examples and edge cases</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.4fr 1.6fr;"><div class="dt-name">Skipping non-functional needs</div><div>Pressure to ship the visible feature</div><div>Definition of Done includes security, logging, tests and performance checks</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.4fr 1.6fr;"><div class="dt-name">Inconsistent standards</div><div>Different experience levels, no shared template</div><div>Templates, linters and analyzers in the pipeline, a short written standard, review comments linked to it</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.4fr 1.6fr;"><div class="dt-name">Debugging across services</div><div>Distributed system, weak tracing</div><div>Correlation IDs, dashboards, runbooks, pairing on the first few incidents</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.4fr 1.6fr;"><div class="dt-name">Design decisions without a record</div><div>Verbal agreement, people move on</div><div>Short ADRs and design reviews before building</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.4fr 1.6fr;"><div class="dt-name">Knowledge gaps in cloud and security</div><div>New technology, fast delivery</div><div>Mentoring, brown-bag sessions, secure-coding checklist, learning tasks in sprint</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.4fr 1.6fr;"><div class="dt-name">Over-engineering or shortcuts</div><div>Both come from not weighing trade-offs</div><div>Ask: what problem does it solve, what is the simplest version, what is the cost of changing later?</div></div>
          </div></div>
          <div class="tip-box">✅ Interview line: "Most daily friction is not people, it is missing clarity: requirements, standards, or a shared way to debug. I fix the system — templates, automated checks, short design reviews — and coach individuals through pairing and review, so quality does not depend on me being in every conversation."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q7</div>
      <div class="qa-body">
        <div class="qa-question">If the team is not following the standard, how do you enforce it?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — make the right way the easy way and enforce automatically, then coach; escalate only when it is repeated</div>
          <div class="flow-box">
            <div class="flow-step">1 Find out why: unknown, unclear, or inconvenient?</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">2 Make the standard small, written, with examples</div><div class="flow-arrow">→</div>
            <div class="flow-step">3 Automate checks in IDE and pipeline</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">4 Block merges that fail the gate</div><div class="flow-arrow">→</div>
            <div class="flow-step">5 Coach in review, then escalate if it repeats</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Enforcement mechanisms</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Mechanism</div><div>Example</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Code style and analysis</div><div>.editorconfig, Roslyn analyzers, warnings as errors, SonarQube or similar quality gate</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Branch protection</div><div>Pull request required, minimum reviewers, required status checks, no direct push to main</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Pipeline gates</div><div>Unit tests, coverage threshold, dependency and secret scanning, container scan, failing build blocks release</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Infrastructure policy</div><div>Terraform checks and Kubernetes admission policy (Azure Policy, or OPA Gatekeeper and Kyverno if self-managed)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Templates</div><div>Service template with logging, health checks, correlation ID, auth and Dockerfile already in place</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Review checklist</div><div>PR template with a short checklist: security, errors, logging, tests, backward compatibility</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">People</div><div>Pairing, private feedback first, show the reason, one-to-one if repeated, involve the manager only if it continues</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "I prefer enforcement by the pipeline rather than by me: if a standard matters, a check fails the build. Everything else is coaching — explaining why the standard exists. I also allow exceptions through a short, recorded decision, so the standard stays credible."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q8</div>
      <div class="qa-body">
        <div class="qa-question">What kind of standards are followed during development?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — group them: coding, API, security, testing, delivery, and documentation; mention the external ones you actually use</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Group</div><div>Standards and practices</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Coding</div><div>Microsoft C# conventions, SOLID and clean code, async all the way with cancellation tokens, nullable reference types, small methods, no magic strings</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">API design</div><div>REST conventions, correct status codes, versioning, OpenAPI documentation, consistent error format (problem details), pagination</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Security</div><div>OWASP Top 10 and API Top 10, parameterised queries, input validation, least privilege, secrets in a vault never in code, dependency scanning</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Testing</div><div>Unit tests for logic, integration tests for APIs and data, contract tests between services, agreed coverage threshold, test data without real personal data</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Git and review</div><div>Branching strategy, small pull requests, mandatory review, meaningful commit messages, linked work items</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Delivery</div><div>CI/CD with Azure DevOps and GitHub, Docker, Terraform for infrastructure as code, environment parity, rollback plan</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Observability</div><div>Structured logs, correlation IDs, health endpoints, metrics, alerts with runbooks</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Documentation</div><div>ADRs, API docs, README and runbook per service</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">If asked about medical-device context</div>
          <p>Say you know a regulated product adds formal requirements: IEC 62304 for software lifecycle, ISO 14971 for risk, IEC 81001-5-1 for security activities, and traceability from requirement to test to release. State clearly that your hands-on work is on the connected-IoT platform and you would work with the quality and regulatory team on the formal evidence.</p></div>

          <div class="tip-box">✅ Interview line: "Our standards cover how we write code, design APIs, secure the system, test it, and ship it. The important part is that the checks are in the pipeline, so they are applied the same way to every change."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q9</div>
      <div class="qa-body">
        <div class="qa-question">Other than the functional flow, what other aspects are covered during design and review?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — the non-functional requirements; I use a checklist so reviews are consistent</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Aspect</div><div>Review questions</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Security</div><div>Authentication and authorisation on every endpoint, object-level checks, input validation, encryption in transit and at rest, secret handling, threat model, audit logging</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Privacy and compliance</div><div>What personal or patient data is stored, retention, residency, consent, audit evidence</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Performance and scalability</div><div>Indexes and query plans, caching, pagination, load expectations, autoscaling, back-pressure</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Reliability</div><div>Timeouts, retries with backoff, circuit breaker, idempotency, dead-letter handling, graceful degradation, failover</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Data integrity</div><div>Transactions, consistency model, outbox pattern, migrations that are backward compatible</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Observability</div><div>Logs, metrics, traces, correlation ID, alerts, dashboards</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Operability</div><div>Deployment strategy, rollback, configuration, feature flags, runbooks, on-call impact</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Maintainability</div><div>Module boundaries, coupling, test coverage, readability, documentation</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Cost</div><div>Run cost at expected scale, over-provisioning, managed versus self-run</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Portability</div><div>Dependence on vendor-specific services and the exit path, open standards behind interfaces</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Accessibility and UX</div><div>For user interfaces: accessibility, error messages, responsiveness</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">How I run a review</div>
          <div class="flow-box">
            <div class="flow-step">Design review before build</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Threat model and checklist</div><div class="flow-arrow">→</div>
            <div class="flow-step">Pull request review with automated gates</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Pre-release check: load, security scan, rollback</div><div class="flow-arrow">→</div>
            <div class="flow-step">Post-release monitoring and retrospective</div>
          </div></div>

          <div class="tip-box">✅ Interview line: "Functional correctness is the minimum. In every design and review I also ask: is it secure, will it scale, how does it fail, can we see what it is doing, can we deploy and roll back safely, what does it cost, and can we move it if a vendor service is not available. For a regulated device I add traceability and change control."</div>
        </div>
      </div>
    </div>

  </div>
`;
