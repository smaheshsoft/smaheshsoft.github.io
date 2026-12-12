window.Pages = window.Pages || {};
window.Pages['alegeus1'] = `
  <div class="page-header">
    <div class="breadcrumb">Home › <span>Alegeus – Round 1</span></div>
    <h1>🏛️ Alegeus — Round 1: Legacy Migration to Cloud, Data Movement Tools, REST API Design, Keyed DI, Async Output, Paging and SQL</h1>
    <p>25-year-old on-prem system to cloud · database data-movement tools · REST controller design (GET, POST filter, PUT, PATCH, DELETE) · keyed dependency injection · async/await output order · Skip and Take paging · EXISTS query with a decrypted column</p>
  </div>
  <div class="stats-bar" style="margin-bottom:20px;">
    <div class="stat-box"><div class="num">7</div><div class="label">Questions</div></div>
    <div class="stat-box"><div class="num">2</div><div class="label">Migration / Architecture</div></div>
    <div class="stat-box"><div class="num">5</div><div class="label">Coding / Hands-on</div></div>
  </div>
  <div class="warn-box" style="margin-bottom:16px;">⚠️ For Q1 and Q2, describe a migration only as far as you have really done it; the structure below is the method. The code snippets in the interview contained typos (AddKeyScoped, ToLits, a broken EXISTS) — the corrected versions are given, and it is good practice to point out the typo calmly and write the right form.</div>
  <div class="qa-list">

    <div class="qa-card">
      <div class="qa-num">Q1</div>
      <div class="qa-body">
        <div class="qa-question">We have a 25-year-old legacy system on premises and want to move it to the cloud. How would you handle it?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — do not start with a big-bang rewrite; first discover and assess the system, choose a migration strategy per component (rehost, replatform, refactor, replace, retire), build a secure landing zone, move in small reversible waves with data synchronisation and parallel running, and keep the business running throughout</div>
          <div class="qa-answer">"A system that old holds undocumented business rules, so I begin with discovery: inventory the applications, databases, integrations, batch jobs and who depends on them, and find the rules that live only in code or stored procedures. Then I classify each piece with the 6 Rs, and I usually pick an incremental path — the strangler pattern — rather than a rewrite. I prepare a landing zone for network, identity, security and cost control, migrate data with continuous replication so the cutover window is short, run old and new in parallel, cut over in waves with a tested rollback, and only then decommission the old system. Throughout I measure against the business outcome, not just whether it runs in the cloud."</div></div>

          <div class="ans-block"><div class="ans-label">The path in phases</div>
          <div class="flow-box">
            <div class="flow-step">1 Discover and assess</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">2 Strategy per component (6 Rs)</div><div class="flow-arrow">→</div>
            <div class="flow-step">3 Landing zone: network, identity, security, cost</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">4 Pilot with a low-risk workload</div><div class="flow-arrow">→</div>
            <div class="flow-step">5 Migrate in waves: data sync, parallel run, cutover</div><div class="flow-arrow">→</div>
            <div class="flow-step">6 Optimise, then retire legacy</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">1 Discover and assess — the part that decides everything</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Area</div><div>What to find out</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Applications</div><div>Technology and version, size, owners, how often it changes, how critical it is, licences, end-of-support dates</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Data</div><div>Databases and sizes, stored procedures and triggers, jobs, data quality, retention and compliance rules, encryption</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Integrations</div><div>File drops, batch interfaces, message queues, partner connections, hard-coded addresses, scheduled jobs</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Dependencies</div><div>A dependency map so you move things that talk to each other together, or keep connectivity between them</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Non-functional</div><div>Peak load, response times, availability needs, recovery objectives, security and audit requirements</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Knowledge</div><div>Who understands the system, what documentation exists, which business rules are undocumented</div></div>
          </div>
          <p>Tools that help: Azure Migrate for server and database discovery and assessment, application dependency analysis, and code analysis tools such as the .NET Upgrade Assistant to see what needs change.</p></div>

          <div class="ans-block"><div class="ans-label">2 Choose a strategy per component — the 6 Rs</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div>Strategy</div><div>What it means</div><div>Use when</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Rehost (lift and shift)</div><div>Move the virtual machines as they are</div><div>Fast exit from a data centre; low change risk; little cloud benefit</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Replatform</div><div>Small changes to use managed services (managed database, app hosting)</div><div>Reduce operations effort without rewriting</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Refactor / re-architect</div><div>Redesign into services, containers or serverless</div><div>Core systems where scale, agility or cost justify the effort</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Repurchase</div><div>Replace with a software-as-a-service product</div><div>Commodity functions (for example HR or email)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Retain</div><div>Leave it on premises for now</div><div>Regulatory, hardware, or too risky to move yet</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Retire</div><div>Switch it off</div><div>Unused or duplicated systems — often a surprising share of the estate</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">3 Incremental modernisation — the strangler pattern</div>
          <div class="lyr-wrap">
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card hl">Routing facade (API gateway or reverse proxy): sends each capability to old or new</div></div></div>
            <div class="lyr-down">Route by feature, tenant or percentage</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card">Legacy system (on premises) — shrinks over time</div><div class="lyr-card hl">New cloud services — grow one capability at a time</div></div></div>
            <div class="lyr-down">Anti-corruption layer + data synchronisation</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card">Legacy database</div><div class="lyr-card hl">New databases (one per service as it is extracted)</div></div></div>
            <div class="lyr-cap">Start with a low-risk, loosely coupled capability to prove the pipeline, then take on the core; roll back by changing the route.</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">4 Connectivity and landing zone</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Network</div><div>Private connectivity between the data centre and the cloud (VPN or a dedicated circuit such as ExpressRoute), hub-and-spoke layout, name resolution across both sides</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Identity</div><div>Extend the directory to the cloud, single sign-on, managed identities, least privilege</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Security and compliance</div><div>Policies as code, encryption at rest and in transit, key management, logging, data residency</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Infrastructure as code</div><div>Terraform or Bicep so environments are repeatable and reviewed (Terraform is on your resume)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">CI/CD and observability</div><div>Pipelines for build and deploy, central logging, monitoring and alerts before the first workload moves</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Cost control</div><div>Tags, budgets, right-sizing, reserved capacity once usage is known</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">5 Cutover with low risk</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Data synchronisation</div><div>Initial bulk copy, then continuous change replication until cutover (see Q2); validate row counts and checksums</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Parallel run</div><div>Run old and new side by side and compare outputs before trusting the new system</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Cutover window</div><div>Short, rehearsed more than once, with go and no-go criteria</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Rollback</div><div>A tested way back: keep the legacy system intact and synchronised in reverse until confidence is high</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Decommission</div><div>Only after a stable period, with data archived according to retention rules</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Risks specific to a 25-year-old system</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2fr 1.8fr;"><div>Risk</div><div>Why it happens</div><div>Mitigation</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.8fr;"><div class="dt-name">Hidden business rules</div><div>Logic buried in stored procedures, triggers and reports</div><div>Characterisation tests, compare outputs in parallel run, involve long-time users</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.8fr;"><div class="dt-name">Tight coupling to the database</div><div>Many programs share tables directly</div><div>Anti-corruption layer, change data capture, move data ownership gradually</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.8fr;"><div class="dt-name">Latency to on-premises systems</div><div>Chatty calls that were fast in one data centre</div><div>Move dependent components together; reduce round trips; cache</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.8fr;"><div class="dt-name">Unsupported technology</div><div>Old runtimes, libraries and operating systems</div><div>Replatform first where possible; isolate what cannot be upgraded</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.8fr;"><div class="dt-name">Compliance and data residency</div><div>Regulated data cannot move freely</div><div>Choose regions carefully, encrypt, classify data, involve compliance early</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.8fr;"><div class="dt-name">Skills and change fatigue</div><div>The team knows the old system, not the cloud</div><div>Training, pair work, a small platform team, early wins</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "Assess first, then choose rehost, replatform, refactor, replace or retire per component, build a secured landing zone, and move in small waves using the strangler pattern with continuous data replication, parallel run and a rehearsed rollback. The riskiest part is the undocumented business logic, so I protect it with tests and output comparison, not assumptions."</div>
          <p>Related: Zarthi Round 2 (strangler, anti-corruption layer and cutover waves for a legacy retail system) and Truevaluelabs Q4 (exposing legacy functions as tools).</p>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q2</div>
      <div class="qa-body">
        <div class="qa-question">Which tools did you use for moving the database data?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — the tool follows the source and target engines and the downtime allowed: for the same engine use backup-restore, log shipping or the native replication; for a cross-engine move or minimal downtime use Azure Database Migration Service or change data capture; for batch loads and transformation use Azure Data Factory or SSIS; always validate counts and checksums</div>
          <div class="qa-answer">"I choose by three factors: source and target engine, data volume, and how much downtime the business accepts. For SQL Server to Azure SQL or a managed instance I assess with Data Migration Assistant or Azure Migrate, then move with Azure Database Migration Service — offline for small windows, online with continuous sync for near-zero downtime. For a different engine, such as SQL Server to PostgreSQL, I convert the schema and move data with a migration service or Azure Data Factory, and I use change data capture to keep both sides in sync until cutover. After the move I validate with row counts and checksums, and I rehearse the whole process before the real cutover. [Name the tools you really used.]"</div></div>

          <div class="ans-block"><div class="ans-label">Tools by situation</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.1fr 1.7fr 1.6fr;"><div>Need</div><div>Tool or approach</div><div>Note</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.7fr 1.6fr;"><div class="dt-name">Assess compatibility</div><div>Azure Migrate, Data Migration Assistant, Azure SQL migration extension</div><div>Finds blocking features and sizing before any move</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.7fr 1.6fr;"><div class="dt-name">Same engine, offline</div><div>Backup and restore (to Blob storage, then restore), BACPAC export and import</div><div>Simple; downtime equals copy time</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.7fr 1.6fr;"><div class="dt-name">Same engine, minimal downtime</div><div>Azure Database Migration Service (online), log shipping or distributed availability groups to a managed instance, native replication</div><div>Continuous sync, then a short cutover</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.7fr 1.6fr;"><div class="dt-name">Different engine</div><div>Schema conversion tools, Azure Database Migration Service for supported paths, SSMA for Oracle or others, pgloader or ora2pg style tools for PostgreSQL targets</div><div>Convert schema and code separately from the data</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.7fr 1.6fr;"><div class="dt-name">Batch ETL and transformation</div><div>Azure Data Factory, SSIS (including the Azure-SSIS runtime), Synapse pipelines</div><div>Use when data is reshaped or cleaned on the way</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.7fr 1.6fr;"><div class="dt-name">Continuous change capture</div><div>SQL Server change data capture or change tracking, Debezium to Kafka or Event Hubs</div><div>Feeds the new system and the strangler transition</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.7fr 1.6fr;"><div class="dt-name">Very large volumes, slow links</div><div>Offline transfer appliance (Azure Data Box), then synchronise the delta</div><div>When bandwidth makes network copy too slow</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.7fr 1.6fr;"><div class="dt-name">Small or custom loads</div><div>bcp, BULK INSERT, SqlBulkCopy, custom .NET programs</div><div>Fine for tables, with care for batching and retries</div></div>
          </div>
          <p>Cloud providers rename and add services often — confirm the current options. If you used a different cloud, the equivalents are AWS Database Migration Service and Schema Conversion Tool, or Google Database Migration Service.</p></div>

          <div class="ans-block"><div class="ans-label">The online migration pattern</div>
          <div class="flow-box">
            <div class="flow-step">1 Assess and fix blockers</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">2 Full initial load</div><div class="flow-arrow">→</div>
            <div class="flow-step">3 Continuous replication of changes</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">4 Validate: counts, checksums, sampled queries</div><div class="flow-arrow">→</div>
            <div class="flow-step">5 Freeze writes, drain the last changes, switch connection strings</div><div class="flow-arrow">→</div>
            <div class="flow-step">6 Keep reverse sync for rollback</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Validating the move (a SQL Server example)</div>
          <div class="code-box">-- row counts per table, run on both sides and compare
SELECT s.name AS SchemaName, t.name AS TableName, SUM(p.rows) AS RowCount
FROM sys.tables t
JOIN sys.schemas s    ON s.schema_id = t.schema_id
JOIN sys.partitions p ON p.object_id = t.object_id AND p.index_id IN (0, 1)
GROUP BY s.name, t.name
ORDER BY s.name, t.name;

-- checksum of the content of a table, compare source and target
SELECT CHECKSUM_AGG(CHECKSUM(*)) AS TableChecksum FROM dbo.Employee;</div>
          <p>For deeper checks compare hashes of business keys and sums of numeric columns per day or per customer; investigate any difference before cutover.</p></div>

          <div class="ans-block"><div class="ans-label">Things that go wrong</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Data type and collation differences</div><div>Dates, decimals, character sets and sort order behave differently; test with real data</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Identity and sequence values</div><div>Reseed after load so new inserts do not collide</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Stored procedures and jobs</div><div>Logic that does not convert automatically; agent jobs need a replacement scheduler</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Performance after the move</div><div>Different hardware and query plans; capture a baseline and test under load</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Sensitive data</div><div>Encrypt in transit and at rest, restrict who can run the migration, mask data in test copies</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "I pick the tool by engine and allowed downtime: assess first, use Database Migration Service or native replication for same-engine moves with continuous sync, Data Factory or SSIS when I transform data, change data capture for gradual transitions, and I always validate with counts and checksums and rehearse the cutover. [Say which of these you used.]"</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q3</div>
      <div class="qa-body">
        <div class="qa-question">Design a REST API for Employee: GET one, GET all, a filtered POST search with paging, POST create, PUT, PATCH and DELETE.</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — resources are nouns, verbs carry the action: GET reads (safe, cacheable), POST creates or runs a search with a body, PUT replaces a whole resource (idempotent), PATCH changes part of it, DELETE removes it (idempotent); return correct status codes, page the list, validate input, and version the route</div>
          <div class="qa-answer">"The URL names the resource — api/v1/employees — and the HTTP method says what to do. GET with an id returns one employee, GET on the collection returns a page of employees, never all rows. A search with many criteria goes to POST api/v1/employees/filter-data with a request body that carries the name and the paging values. POST on the collection creates and returns 201 Created with a Location header; PUT replaces the whole employee; PATCH changes only the supplied fields; DELETE returns 204. I validate input, return a consistent problem-details error, and keep the controller thin by calling a service."</div></div>

          <div class="ans-block"><div class="ans-label">The endpoints</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:0.9fr 1.7fr 2fr;"><div>Verb</div><div>Route</div><div>Purpose, success and error codes</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.7fr 2fr;"><div class="dt-name">GET</div><div>api/v1/employees/{id}</div><div>One employee: 200, 404 if missing</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.7fr 2fr;"><div class="dt-name">GET</div><div>api/v1/employees?page=1&amp;size=50</div><div>A page of employees: 200 with paging information; a maximum page size protects the server</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.7fr 2fr;"><div class="dt-name">POST</div><div>api/v1/employees/filter-data</div><div>Search with a body (name, page size, current index): 200 with a page of results. POST is used because the criteria are complex; it is a read, so it creates nothing</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.7fr 2fr;"><div class="dt-name">POST</div><div>api/v1/employees</div><div>Create: 201 Created with Location header, 400 or 422 for invalid input, 409 for a duplicate</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.7fr 2fr;"><div class="dt-name">PUT</div><div>api/v1/employees/{id}</div><div>Replace the whole resource: 204 or 200, 404 if missing; the client sends every field</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.7fr 2fr;"><div class="dt-name">PATCH</div><div>api/v1/employees/{id}</div><div>Partial update: 200 or 204; only supplied fields change</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.7fr 2fr;"><div class="dt-name">DELETE</div><div>api/v1/employees/{id}</div><div>Remove: 204, and a repeated call stays safe (idempotent); consider a soft delete</div></div>
          </div>
          <p>The sample used the route Api/v1/Employee. Plural resource names are the common convention, but consistency matters more; say which you pick. Routes are case-insensitive in ASP.NET Core.</p></div>

          <div class="ans-block"><div class="ans-label">The controller</div>
          <div class="code-box">public class EmployeeFilterRequest
{
    public string? Name { get; set; }
    public int CurrentIndex { get; set; } = 1;     // page number, starting at 1
    public int Size { get; set; } = 100;           // page size
}

public record PagedResult&lt;T&gt;(IReadOnlyList&lt;T&gt; Items, int TotalCount, int CurrentIndex, int Size);

[ApiController]
[Route("api/v1/[controller]")]                      // api/v1/Employee; use [Route("api/v1/employees")] for a fixed plural
public class EmployeeController(IEmployeeService service) : ControllerBase
{
    [HttpGet("{id:int}")]
    public async Task&lt;ActionResult&lt;EmployeeDto&gt;&gt; GetById(int id, CancellationToken ct)
    {
        var e = await service.GetAsync(id, ct);
        return e is null ? NotFound() : Ok(e);
    }

    [HttpGet]
    public async Task&lt;ActionResult&lt;PagedResult&lt;EmployeeDto&gt;&gt;&gt; GetAll(
        [FromQuery] int page = 1, [FromQuery] int size = 50, CancellationToken ct = default)
        =&gt; Ok(await service.ListAsync(page, Math.Min(size, 200), ct));   // cap the page size

    [HttpPost("filter-data")]
    public async Task&lt;ActionResult&lt;PagedResult&lt;EmployeeDto&gt;&gt;&gt; Filter(
        [FromBody] EmployeeFilterRequest request, CancellationToken ct)
        =&gt; Ok(await service.SearchAsync(request, ct));

    [HttpPost]
    public async Task&lt;ActionResult&lt;EmployeeDto&gt;&gt; Create(CreateEmployeeRequest request, CancellationToken ct)
    {
        var created = await service.CreateAsync(request, ct);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);   // 201 + Location
    }

    [HttpPut("{id:int}")]
    public async Task&lt;IActionResult&gt; Replace(int id, UpdateEmployeeRequest request, CancellationToken ct)
        =&gt; await service.ReplaceAsync(id, request, ct) ? NoContent() : NotFound();

    [HttpPatch("{id:int}")]
    public async Task&lt;IActionResult&gt; Patch(int id, JsonPatchDocument&lt;UpdateEmployeeRequest&gt; patch, CancellationToken ct)
        =&gt; await service.PatchAsync(id, patch, ct) ? NoContent() : NotFound();

    [HttpDelete("{id:int}")]
    public async Task&lt;IActionResult&gt; Delete(int id, CancellationToken ct)
    {
        await service.DeleteAsync(id, ct);           // idempotent: deleting a missing item is not an error
        return NoContent();
    }
}</div>
          <p>The sample wrote Get(int? id) for both one and all. A nullable id mixes two resources in one action and makes the contract unclear — two routes are clearer.</p></div>

          <div class="ans-block"><div class="ans-label">PUT versus PATCH, and POST versus GET for search</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Topic</div><div>Point</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">PUT</div><div>Replaces the full representation; missing fields reset to defaults; idempotent</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">PATCH</div><div>Applies a partial change; use JSON Patch (RFC 6902) or JSON Merge Patch; not guaranteed idempotent unless designed so</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">POST for search</div><div>Used when criteria are large or sensitive and do not fit a URL; it is not cacheable by default; for simple filters prefer GET with query parameters so it can be cached and bookmarked</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Idempotency of POST create</div><div>Support an Idempotency-Key header so a retried request does not create a duplicate</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Paging in the service</div>
          <div class="code-box">public async Task&lt;PagedResult&lt;EmployeeDto&gt;&gt; SearchAsync(EmployeeFilterRequest r, CancellationToken ct)
{
    var size  = Math.Clamp(r.Size, 1, 200);
    var index = Math.Max(r.CurrentIndex, 1);

    var query = db.Employees.AsNoTracking();
    if (!string.IsNullOrWhiteSpace(r.Name))
        query = query.Where(e =&gt; e.Name.Contains(r.Name));

    var total = await query.CountAsync(ct);
    var items = await query.OrderBy(e =&gt; e.Id)                 // a stable order is required for paging
        .Skip((index - 1) * size).Take(size)
        .Select(e =&gt; new EmployeeDto(e.Id, e.Name, e.Department))
        .ToListAsync(ct);

    return new PagedResult&lt;EmployeeDto&gt;(items, total, index, size);
}</div>
          <p>For very large tables, keyset (cursor) paging — WHERE Id is greater than the last seen id — avoids the cost of skipping many rows (see Q6).</p></div>

          <div class="ans-block"><div class="ans-label">Quality points to add</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Versioning</div><div>Version in the URL (v1) or a header; never break an existing version</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Errors</div><div>Problem Details (RFC 7807) with a clear status code and message</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">DTOs, not entities</div><div>Do not expose database entities; map to response models</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Security</div><div>Authentication and authorisation on every action; do not return fields the caller may not see</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Concurrency</div><div>ETag or a row version with If-Match so two editors do not overwrite each other</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Documentation</div><div>OpenAPI (Swagger) generated from the code</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "Nouns for resources, verbs for actions: GET one and a paged GET all, POST filter-data with a request carrying name, page size and index, POST create returning 201 with Location, PUT to replace, PATCH to change part, DELETE returning 204 idempotently — with validation, problem-details errors, a capped page size, versioning and authorisation."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q4</div>
      <div class="qa-body">
        <div class="qa-question">Two storage implementations are registered for IFileStorage (Azure Blob and NAS). How do you register and inject a specific one in the controller?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — use keyed services from .NET 8: register with AddKeyedScoped and a key, and inject with the FromKeyedServices attribute; the sample's AddKeyScoped and IFileStorage["AzureBlob"] are not valid syntax; an unkeyed registration remains the default</div>
          <div class="qa-answer">"With two implementations of one interface, plain injection can only return the last registration. From .NET 8 I register each implementation with a key — AddKeyedScoped of the interface and implementation with the key AzureBlob — and in the controller I ask for the one I want with the FromKeyedServices attribute on the constructor parameter. The sample's method name and the indexer in the parameter list are shorthand; the real API is AddKeyedScoped and FromKeyedServices. If I want a default for code that does not specify a key, I also register an unkeyed one."</div></div>

          <div class="ans-block"><div class="ans-label">The corrected code</div>
          <div class="code-box">// Program.cs
builder.Services.AddKeyedScoped&lt;IFileStorage, AzureBlobStorageService&gt;("AzureBlob");
builder.Services.AddKeyedScoped&lt;IFileStorage, NASStorageService&gt;("Nas");

// optional default for consumers that do not ask for a key
builder.Services.AddScoped&lt;IFileStorage, AzureBlobStorageService&gt;();

// FileController.cs — constructor injection with a key
public class FileController : ControllerBase
{
    private readonly IFileStorage _fileStorage;

    public FileController([FromKeyedServices("AzureBlob")] IFileStorage fileStorage)
    {
        _fileStorage = fileStorage;
    }
}

// Minimal API form
app.MapPost("/files", ([FromKeyedServices("Nas")] IFileStorage storage, IFormFile file) =&gt; storage.SaveAsync(file));

// Manual resolution when the key is only known at run time
public class FileRouter(IServiceProvider sp)
{
    public IFileStorage For(string key) =&gt; sp.GetRequiredKeyedService&lt;IFileStorage&gt;(key);
}</div></div>

          <div class="ans-block"><div class="ans-label">What the sample code does without keys</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Two normal registrations</div><div>Injecting a single IFileStorage returns the last registered one; IEnumerable of IFileStorage returns both</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Mixed keyed and unkeyed</div><div>The unkeyed registration serves requests that name no key; keyed ones are found only by their key</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Wrong key</div><div>An unknown key throws an InvalidOperationException when the service is resolved</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Alternatives and when each fits</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.9fr 1.6fr;"><div>Approach</div><div>How</div><div>Use when</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.9fr 1.6fr;"><div class="dt-name">Keyed services</div><div>Register by key, inject by key</div><div>A fixed set of named implementations (.NET 8 and later)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.9fr 1.6fr;"><div class="dt-name">Factory or resolver</div><div>Inject a factory with a method that returns an implementation by name or by tenant</div><div>The choice is made at run time from data</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.9fr 1.6fr;"><div class="dt-name">IEnumerable of the interface</div><div>Inject all and pick one by a property such as a Name</div><div>Before .NET 8, or when implementations describe themselves</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.9fr 1.6fr;"><div class="dt-name">Distinct interfaces</div><div>IBlobStorage and INasStorage</div><div>The two behave differently enough to deserve different contracts</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.9fr 1.6fr;"><div class="dt-name">Configuration-driven</div><div>One registration chosen by a setting</div><div>The choice changes per environment, not per request</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "With two implementations I use keyed services — AddKeyedScoped with a key and FromKeyedServices in the constructor — and an unkeyed default if needed. If the choice is made at run time I use a factory instead, and I mention lifetimes: both are scoped here."</div>
          <p>Related: DI &amp; Service Lifetimes page (Deep Dive) and Truevaluelabs Q9 (two registrations of one interface).</p>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q5</div>
      <div class="qa-body">
        <div class="qa-question">What is the output of this async code, and why?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — Start first; then C and A can appear in either order because Task.Run queues the work to a thread-pool thread while the main thread keeps going; B comes after the one-second delay; D prints only after the awaited task finishes. The usual output is Start, C, A, B, D, but A before C is also possible</div>
          <div class="code-box">Console.WriteLine("Start");

var task = Task.Run(async () =&gt;
{
    Console.WriteLine("A");
    await Task.Delay(1000);
    Console.WriteLine("B");
});

Console.WriteLine("C");

await task;

Console.WriteLine("D");</div>
          <div class="qa-answer">"Start prints first. Task.Run schedules the lambda on a thread-pool thread and returns a task immediately, so the main thread goes straight on to print C. The lambda prints A on the pool thread, then awaits a one-second delay without blocking a thread, and prints B when the delay ends. Meanwhile the main thread reaches await task and waits asynchronously. When the lambda completes, the main flow resumes and prints D. So the sequence is Start, then C and A, then B, then D. Usually C comes before A because starting a pool thread takes a moment, but that is a race, not a guarantee."</div></div>

          <div class="ans-block"><div class="ans-label">Timeline</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:0.8fr 1.6fr 1.6fr;"><div>Time</div><div>Main thread</div><div>Thread-pool thread</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 1.6fr 1.6fr;"><div class="dt-name">0 ms</div><div>Prints Start; calls Task.Run and gets a task back</div><div>Not started yet, or starting</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 1.6fr 1.6fr;"><div class="dt-name">0 ms</div><div>Prints C (normally here)</div><div>Prints A (normally just after); hits the delay and is released</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 1.6fr 1.6fr;"><div class="dt-name">0 ms</div><div>await task: yields, waiting without blocking</div><div>No thread is held during the delay (a timer is running)</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 1.6fr 1.6fr;"><div class="dt-name">1000 ms</div><div>Still waiting</div><div>Timer fires; the continuation prints B and completes the task</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 1.6fr 1.6fr;"><div class="dt-name">After</div><div>Resumes and prints D</div><div>—</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Points the interviewer is looking for</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Task.Run starts work immediately</div><div>It does not wait for await; await only waits for the result</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Ordering of C and A is not guaranteed</div><div>Two threads run concurrently; saying so shows you understand the scheduler. Adding a delay or synchronisation would be needed to force an order</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">await does not block a thread</div><div>Task.Delay uses a timer; compare Thread.Sleep, which would block a pool thread</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">B always comes before D</div><div>D runs only after the task completes</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Top-level await</div><div>The sample uses await in Main without declaring it async — valid in top-level statements, or in async Task Main</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Variations they might ask next</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.6fr 2.6fr;"><div>Change</div><div>Result</div></div>
            <div class="dt-row" style="grid-template-columns:1.6fr 2.6fr;"><div class="dt-name">Remove Task.Run; call an async method directly</div><div>The method runs on the calling thread until its first real await, so A prints before C, deterministically: Start, A, C, B, D</div></div>
            <div class="dt-row" style="grid-template-columns:1.6fr 2.6fr;"><div class="dt-name">Replace await task with task.Wait()</div><div>The main thread blocks; same prints, but it can deadlock in a context with a synchronisation context such as older UI or ASP.NET frameworks</div></div>
            <div class="dt-row" style="grid-template-columns:1.6fr 2.6fr;"><div class="dt-name">Remove await task completely</div><div>D may print before B (and the process may end before B prints), because nothing waits</div></div>
            <div class="dt-row" style="grid-template-columns:1.6fr 2.6fr;"><div class="dt-name">Use Task.Delay without awaiting it inside the lambda</div><div>B prints immediately, and D follows; the delay is ignored</div></div>
            <div class="dt-row" style="grid-template-columns:1.6fr 2.6fr;"><div class="dt-name">Exception inside the lambda</div><div>The task faults; await task rethrows it at that line, and D is not printed</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "Start, then C and A in a race — normally C first — then B after a second, then D. Task.Run begins immediately on the thread pool, await frees the caller without blocking, and D is guaranteed to follow B because the main flow awaits the task."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q6</div>
      <div class="qa-body">
        <div class="qa-question">What does names.Skip(49).Take(5).ToList() return for a list of names?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — it skips the first 49 items and returns the next 5, so items 50 to 54 (zero-based indexes 49 to 53); if the list has fewer items it returns whatever remains, or an empty list, never an error; this is page 11 when the page size is 5</div>
          <div class="code-box">List&lt;string&gt; names = new();                   // the sample wrote  = []  (collection expression, C# 12)
var page = names.Skip(49).Take(5).ToList();    // the sample wrote ToLits — a typo for ToList</div>
          <div class="qa-answer">"Skip(49) bypasses the first 49 elements and Take(5) takes the next five, so the result holds the 50th to 54th names. If the list has only 52 names I get three, and if it has 49 or fewer I get an empty list — Skip and Take do not throw when the range is out of bounds. For the empty list in the sample the result is an empty list. In paging terms, with a page size of 5 that is page number 11, because skip equals (page minus 1) times size."</div></div>

          <div class="ans-block"><div class="ans-label">By list length</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Count of names</div><div>Result</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">0 (the sample)</div><div>Empty list</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">49 or fewer</div><div>Empty list</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">52</div><div>3 names (50th, 51st, 52nd)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">54 or more</div><div>Exactly 5 names (50th to 54th)</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">The general paging formula</div>
          <div class="code-box">// page is 1-based
var items = names.Skip((page - 1) * pageSize).Take(pageSize).ToList();

// page 11, size 5  -&gt;  Skip(50)   (the sample's Skip(49) is a 0-based offset, so it is "from item 50")
// page 10, size 5  -&gt;  Skip(45).Take(5)  gives items 46 to 50

// in EF Core the same calls become SQL, and an ORDER BY is required for a stable page
var rows = await db.Users.OrderBy(u =&gt; u.Id).Skip(49).Take(5).ToListAsync();
// SQL Server:  ... ORDER BY Id OFFSET 49 ROWS FETCH NEXT 5 ROWS ONLY</div></div>

          <div class="ans-block"><div class="ans-label">Points to mention</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Order matters</div><div>Without OrderBy the database does not guarantee a stable order, so pages can overlap or miss rows</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Deferred execution</div><div>Skip and Take build a query; ToList runs it. On a database, the paging happens in SQL, not in memory — unless you called ToList earlier</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Cost of deep pages</div><div>OFFSET still reads the skipped rows; for large tables use keyset paging: WHERE Id &gt; lastId ORDER BY Id, then Take</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Take(5) on the original list</div><div>Skip and Take work on any enumerable, including LINQ to objects, and do not change the source list</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Newer helpers</div><div>Newer .NET versions have Take with a range (for example Take(49..54)), which expresses the same slice</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "It returns items 50 to 54 — Skip(49) drops the first 49 and Take(5) returns the next five, giving an empty list for the empty sample and never an exception. As paging it is Skip((page minus 1) times size) with a stable OrderBy, and for very deep pages I switch to keyset paging."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q7</div>
      <div class="qa-body">
        <div class="qa-question">Fix and explain this SQL: Select * from Users a where 1=1 and Exists (Select 0 ConvertDecrpt(a.name) like '%_delete)')</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — the query as written is not valid (EXISTS needs a complete subquery with FROM or WHERE, and there is a stray bracket); the intent is: return users whose decrypted name ends with _delete; write it with a proper EXISTS or, more simply, a direct WHERE; and note that the underscore is a wildcard in LIKE, so it must be escaped, and that decrypting every row prevents index use</div>
          <div class="qa-answer">"Reading it as: find users whose decrypted name ends with the text underscore-delete. First, the syntax: EXISTS wraps a SELECT, and the subquery needs a WHERE clause — here the SELECT 0 is followed directly by a function call with no FROM or WHERE, and the closing bracket is in the pattern. Second, in LIKE the underscore means any single character, so I escape it. Third, since the name is stored encrypted, the function runs per row, which is a full scan — so I would look at storing a searchable form instead."</div></div>

          <div class="ans-block"><div class="ans-label">Corrected query — EXISTS form (as the interviewer wrote it)</div>
          <div class="code-box">SELECT a.*
FROM Users a
WHERE 1 = 1
  AND EXISTS (
        SELECT 1                                           -- the value selected does not matter inside EXISTS
        WHERE dbo.ConvertDecrypt(a.Name) LIKE '%!_delete' ESCAPE '!'
  );</div>
          <p>SQL Server allows a SELECT without FROM, so EXISTS with a WHERE works; in PostgreSQL and MySQL the same form is accepted too, and Oracle needs FROM DUAL. The ConvertDecrypt name is the sample's; it stands for the real decryption function.</p></div>

          <div class="ans-block"><div class="ans-label">Simpler and equivalent — no EXISTS needed</div>
          <div class="code-box">SELECT a.*
FROM Users a
WHERE dbo.ConvertDecrypt(a.Name) LIKE '%!_delete' ESCAPE '!';</div>
          <p>EXISTS earns its place when the condition depends on another table, for example users who have a row in a related table. Here the condition is on the same row, so a plain WHERE is clearer.</p></div>

          <div class="ans-block"><div class="ans-label">Mistakes in the original</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.1fr 2.7fr;"><div>Issue</div><div>Explanation and fix</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Incomplete subquery</div><div>SELECT 0 followed by a function has no WHERE; add WHERE before the condition</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Stray closing bracket</div><div>The bracket belongs after the subquery, not inside the pattern; the pattern for "ends with _delete" is '%!_delete'</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Underscore is a wildcard</div><div>In LIKE, _ matches any one character, so '%_delete' also matches "xdelete"; escape it with an ESCAPE character, or use brackets in SQL Server: '%[_]delete'</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">1=1</div><div>Harmless; it is a trick to make adding further AND conditions easy in dynamic SQL</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">SELECT *</div><div>List the needed columns; also avoid returning the encrypted column unless required</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Function on a column</div><div>Applying a function to a column in WHERE makes it non-sargable: no index can be used and every row is decrypted</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Better designs when the name is encrypted</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2fr 1.6fr;"><div>Option</div><div>How</div><div>Trade-off</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.6fr;"><div class="dt-name">Soft-delete flag</div><div>An IsDeleted column instead of a naming convention such as _delete</div><div>Clear, indexable; the right fix if _delete marks deletion</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.6fr;"><div class="dt-name">Searchable hash (blind index)</div><div>Store a keyed hash of the normalised value in a separate indexed column</div><div>Supports equality search only, not suffix patterns</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.6fr;"><div class="dt-name">Derived column for the suffix</div><div>Store a flag or the last characters in a protected column computed at write time</div><div>Fast; adds write logic and leaks a little information</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.6fr;"><div class="dt-name">Database-level encryption</div><div>Transparent data encryption protects files on disk while queries see plain text</div><div>Normal indexes and LIKE work; does not protect against a database login</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.6fr;"><div class="dt-name">Always Encrypted</div><div>Client-side column encryption</div><div>Deterministic mode allows equality; pattern search like LIKE is not supported, with secure enclaves extending some operations</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 1.6fr;"><div class="dt-name">Filter in the application</div><div>Fetch candidates with other filters, decrypt, then match in code</div><div>Only for small candidate sets</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">The same filter in LINQ (to show the cost)</div>
          <div class="code-box">// the decryption function cannot be translated to SQL by EF Core unless it is mapped,
// so this runs in memory after loading rows — acceptable only for a small set
var users = (await db.Users.ToListAsync())
    .Where(u =&gt; decryptor.Decrypt(u.Name).EndsWith("_delete", StringComparison.Ordinal))
    .ToList();

// better: filter first by indexed, non-encrypted columns, then decrypt the few rows left
var candidates = await db.Users.Where(u =&gt; u.IsActive &amp;&amp; u.TenantId == tenantId).ToListAsync();</div></div>

          <div class="tip-box">✅ Interview line: "The query as written does not run: EXISTS needs a complete subquery and the bracket is misplaced. The intent is users whose decrypted name ends with _delete — a plain WHERE with the underscore escaped does it — but decrypting every row is a full scan, so I would add a deletion flag or a searchable hash rather than encode state in the name."</div>
          <p>Related: Solera Attempt 2, Q4 (SQL join design) and Carl Zeiss Q4 (SQL and LINQ).</p>
        </div>
      </div>
    </div>

  </div>
`;
