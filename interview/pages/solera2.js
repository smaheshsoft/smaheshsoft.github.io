window.Pages = window.Pages || {};
window.Pages['solera2'] = `
  <div class="page-header">
    <div class="breadcrumb">Home › <span>Solera – Attempt 2, Round 2</span></div>
    <h1>🚗 Solera — Attempt 2, Round 2: Code Review (DI, Null Handling, Collection Modification, Controller) and Agentic AI Design</h1>
    <p>Four code-review snippets (captive dependency, null reference, modifying a list while iterating, API controller) · agent framework vs tool or workflow · agent handover · LLM context and cost control · semantic vs hybrid search · context and memory · securing the LLM system · small models for guardrails · usage limits · why agentic document search · supervisor pattern</p>
  </div>
  <div class="stats-bar" style="margin-bottom:20px;">
    <div class="stat-box"><div class="num">16</div><div class="label">Questions</div></div>
    <div class="stat-box"><div class="num">4</div><div class="label">Code Review</div></div>
    <div class="stat-box"><div class="num">12</div><div class="label">Agentic AI / RAG</div></div>
  </div>
  <div class="warn-box" style="margin-bottom:16px;">⚠️ The interviewer's numbering repeated "3" three times, so this page numbers the questions Q1–Q16 in the order they were asked. For the agentic questions, describe only what you really built on the Battery Swapping and Energy Platform (resume: GenAI and RAG on Azure AI Search, MCP tool integration); bracketed [ ] items are for your own details. Product-specific settings (for example gateway token-limit policies) change between versions — verify before quoting.</div>
  <div class="qa-list">

    <div class="qa-card">
      <div class="qa-num">Q1</div>
      <div class="qa-body">
        <div class="qa-question">What is the issue in this code, and how do you fix it with a single-line change? (Customer takes AppDbContext; registered with AddDbContext and AddSingleton&lt;Customer&gt;)</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — a captive dependency: a singleton holds a scoped DbContext. Change the registration to AddScoped</div>
          <div class="code-box">public class Customer
{
    private readonly AppDbContext context;
    public Customer(AppDbContext _context) { context = _context; }
}

services.AddDbContext&lt;AppDbContext&gt;(...);          // scoped by default
services.AddSingleton&lt;Customer&gt;();                  // problem: lives forever, captures one DbContext

// one-line fix
services.AddScoped&lt;Customer&gt;();</div></div>

          <div class="ans-block"><div class="ans-label">Why it is a problem</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Lifetime mismatch</div><div>The DbContext is created once for the first scope and then reused for the whole application life</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Not thread-safe</div><div>Many requests use one DbContext at the same time: "A second operation was started on this context" and corrupt state</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Stale and growing</div><div>The change tracker keeps every entity it ever loaded: stale data and a memory leak</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Detected how</div><div>In Development, scope validation throws "Cannot consume scoped service from singleton"; production may not validate, so it fails under load</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">If it really must stay a singleton</div>
          <div class="code-box">services.AddDbContextFactory&lt;AppDbContext&gt;(...);
public Customer(IDbContextFactory&lt;AppDbContext&gt; factory) { _factory = factory; }
// inside each method:  await using var db = _factory.CreateDbContext();</div>
          <p>Rule: a service may only depend on services with the same or a longer lifetime.</p></div>
          <div class="tip-box">✅ Interview line: "Singleton capturing a scoped DbContext is a captive dependency. The one-line fix is AddScoped. If the class must be a singleton, inject IDbContextFactory and create a short-lived context per operation."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q2</div>
      <div class="qa-body">
        <div class="qa-question">What is the issue in IsAdmin(User user)? How is nullability handled?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — NullReferenceException if user or user.Role is null; also a weak check (substring match) and verbose code</div>
          <div class="code-box">public bool IsAdmin(User user)
{
    if (user.Role.Contains("Admin"))   // user null? Role null? -&gt; NullReferenceException
        return true;
    return false;
}</div></div>

          <div class="ans-block"><div class="ans-label">Fixes, from smallest to best</div>
          <div class="code-box">// 1. null-conditional, one expression
public bool IsAdmin(User? user) =&gt; user?.Role?.Contains("Admin") == true;

// 2. better: exact, case-insensitive comparison (Contains matches "SuperAdminstrator", "NotAdmin")
public bool IsAdmin(User? user) =&gt;
    string.Equals(user?.Role, "Admin", StringComparison.OrdinalIgnoreCase);

// 3. roles list
public bool IsAdmin(User? user) =&gt;
    user?.Roles?.Contains("Admin", StringComparer.OrdinalIgnoreCase) ?? false;</div></div>

          <div class="ans-block"><div class="ans-label">Nullable handling in C#</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Nullable reference types</div><div>Enable with Nullable in the project file; the compiler warns on possible null dereference; mark honestly: User? means may be null, User means never null</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Operators</div><div>?. null-conditional, ?? null-coalescing, ??= assign if null, ! null-forgiving (suppresses the warning only, does not protect at runtime)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Guard at the boundary</div><div>ArgumentNullException.ThrowIfNull(user) for a required argument, or return false for an optional one</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Real design</div><div>In ASP.NET Core, authorise with roles, claims and policies ([Authorize(Roles = "Admin")]) rather than string checks in code</div></div>
          </div></div>
          <div class="tip-box">✅ Interview line: "Two nulls are possible — user and Role. I would enable nullable reference types, use user?.Role, and compare exactly instead of Contains. Better still, make authorisation a policy, not a string check."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q3</div>
      <div class="qa-body">
        <div class="qa-question">Remove(List&lt;User&gt; users) removes inactive users inside a foreach. What error is thrown and why?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — InvalidOperationException: "Collection was modified; enumeration operation may not execute"</div>
          <div class="code-box">public void Remove(List&lt;User&gt; users)
{
    foreach (var user in users)
    {
        if (!user.IsActive)
            users.Remove(user);     // changes the list while the enumerator is walking it
    }
}</div></div>
          <div class="ans-block"><div class="ans-label">Why</div>
          <p>List&lt;T&gt; keeps an internal version number that changes on every Add or Remove. The foreach enumerator remembers the version it started with; on MoveNext it compares and throws if they differ. This is a deliberate fail-fast guard, because removing shifts items and the loop would silently skip elements. (It may not throw if the removed item is the second-last one, which makes the bug intermittent.)</p></div>
          <div class="ans-block"><div class="ans-label">Fixes</div>
          <div class="code-box">// best: one pass, O(n), no exception
users.RemoveAll(u =&gt; !u.IsActive);

// walk backwards with an index
for (int i = users.Count - 1; i &gt;= 0; i--)
    if (!users[i].IsActive) users.RemoveAt(i);

// iterate a copy (extra memory, each Remove is O(n))
foreach (var u in users.ToList())
    if (!u.IsActive) users.Remove(u);

// do not mutate the caller's list at all
public List&lt;User&gt; ActiveOnly(IEnumerable&lt;User&gt; users) =&gt; users.Where(u =&gt; u.IsActive).ToList();</div>
          <p>Also mention: the original is O(n²) in the worst case because each Remove searches and shifts; RemoveAll is linear. In concurrent code use a thread-safe collection or lock — the same error appears when another thread changes the list.</p></div>
          <div class="tip-box">✅ Interview line: "It throws InvalidOperationException because the list's version changed during enumeration. RemoveAll with a predicate is the one-line fix and also the fastest."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q4</div>
      <div class="qa-body">
        <div class="qa-question">What is the issue in this UserController, and how do you improve it?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">The snippet as given (note the typos)</div>
          <div class="code-box">[ApiController]
[Route("api/[controller]")]
public class UserController : ControllerBase
{
    private ready IUserservice _userService;          // "ready" should be readonly; interface name casing
    Public UserController(IUserservice userService)   // "Public" should be public
    { _userService = userService; }

    [HttpGet("{id}")]
    public IActionResult GetUser(int id)
    {
        var userId = _userService.GetUserId(id);      // sync call, returns an id not a user
        if (userId == null) return NotFound("User not found");
        return Ok(new { Id = userId, Message = "User retrieved successfully" });   // anonymous type
    }
}</div></div>

          <div class="ans-block"><div class="ans-label">Issues and improvements</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div>Area</div><div>Problem</div><div>Improvement</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Compile errors</div><div>ready, Public, IUserservice vs IUserService</div><div>readonly, public, consistent names</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Async</div><div>Blocking synchronous call to a data layer</div><div>async Task with await and CancellationToken</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Null check</div><div>If GetUserId returns int, "== null" is never true (always found); naming also misleading: it returns an id, not a user</div><div>Return int? or the user object (UserDto?), and check that</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Security</div><div>No [Authorize]; any caller can read any id (broken object-level authorisation / IDOR)</div><div>[Authorize], check the caller may see this user, return 404 or 403 consistently</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Response contract</div><div>Anonymous type, free-text message, string NotFound, IActionResult hides the type</div><div>ActionResult&lt;UserDto&gt;, a DTO, ProducesResponseType, ProblemDetails for errors; never return entities or sensitive fields</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Validation and routing</div><div>Any int accepted</div><div>Route constraint {id:int:min(1)}</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Operations</div><div>No logging, no error handling policy</div><div>Structured logging, global exception handler, correlation ID</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Primary constructor</div><div>Boilerplate</div><div>C# 12 primary constructor (optional style)</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Improved version</div>
          <div class="code-box">[ApiController]
[Route("api/[controller]")]
[Authorize]
public class UsersController(IUserService userService) : ControllerBase
{
    [HttpGet("{id:int:min(1)}")]
    [ProducesResponseType(typeof(UserDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task&lt;ActionResult&lt;UserDto&gt;&gt; GetUser(int id, CancellationToken ct)
    {
        var user = await userService.GetByIdAsync(id, User, ct);   // service enforces ownership
        return user is null ? NotFound() : Ok(user);                // framework turns NotFound into ProblemDetails
    }
}</div></div>
          <div class="tip-box">✅ Interview line: "Beyond the typos, I would make it async, return a typed DTO, authorise at object level, use ProblemDetails, and make the null check meaningful. The most serious issue is the missing authorisation — anyone could enumerate user ids."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q5</div>
      <div class="qa-body">
        <div class="qa-question">Why do we need an agent framework when this can be done as a tool or with the current workflow?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — often we do not. Use the simplest thing that works; reach for an agent framework only when the path through the steps cannot be fixed in advance</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div>Option</div><div>Use when</div><div>Limit</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Plain function / tool</div><div>One known action: fetch a document, call an API</div><div>No reasoning about what to do next</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Fixed workflow (code pipeline)</div><div>Steps and order are known: classify, retrieve, answer</div><div>Brittle if requests vary; every new case needs code</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Agent</div><div>The model must choose tools, loop, recover from failures, handle open-ended requests</div><div>Higher cost, latency and variability; harder to test</div></div>
          </div></div>
          <div class="ans-block"><div class="ans-label">What a framework gives you (so you do not rebuild it)</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Loop and tool calling</div><div>Reason, call tool, observe, repeat, with step limits</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">State and memory</div><div>Conversation state, checkpoints, resume after failure</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Multi-agent</div><div>Handover, supervisor, shared context</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Human in the loop</div><div>Pause for approval of risky actions</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Observability</div><div>Traces of every model and tool step, token usage, evaluation hooks</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Safety hooks</div><div>Guardrails, filters, approval, rate and budget limits in one place</div></div>
          </div></div>
          <div class="tip-box">✅ Interview line: "I start with a tool, then a workflow. I move to an agent only when the sequence depends on what the model finds along the way. The framework earns its place for state, tool loops, handover, approvals and tracing — otherwise it is extra cost and a harder system to test."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q6</div>
      <div class="qa-body">
        <div class="qa-question">How do you pass control between agents — communication and handover?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — a structured handoff message: who is handing over, the goal, the minimum context, constraints, and the expected output; the receiving agent has its own instructions and tools</div>
          <div class="flow-box">
            <div class="flow-step">Agent A decides it is out of scope</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Builds handoff payload</div><div class="flow-arrow">→</div>
            <div class="flow-step">Router or framework passes it to Agent B</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">B runs with own prompt and tools</div><div class="flow-arrow">→</div>
            <div class="flow-step">Result returns (or B takes over the user)</div>
          </div></div>
          <div class="code-box">public record Handoff(
    string FromAgent, string ToAgent,
    string Goal,                       // what B must achieve
    string Summary,                    // condensed conversation, not the raw transcript
    Dictionary&lt;string, string&gt; Facts,  // ids, filters, user and tenant
    string[] Constraints,              // permissions, budget, deadline
    string ExpectedOutput,             // format of the answer
    string CorrelationId);             // trace across agents</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Two patterns</div><div>Handoff: control moves to the new agent, which talks to the user. Agent-as-tool: the main agent calls the other agent like a function and keeps control</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Across services</div><div>Agent-to-agent protocols (A2A) over HTTP with capability descriptions, or a message queue; MCP is for exposing tools, not for agent-to-agent talk</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Rules</div><div>Pass a summary, not the full history; keep the user's identity and permissions attached; limit hops to avoid loops; log every handoff</div></div>
          </div>
          <div class="tip-box">✅ Interview line: "Handover is a contract: the goal, the necessary facts, the constraints and the identity of the user travel with it. I keep it small to control tokens and I never lose the user's permissions on the way."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q7</div>
      <div class="qa-body">
        <div class="qa-question">What kind of agentic platform did you create, and how are the LLM context and cost controlled?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Describe your real platform in this order</div>
          <div class="flow-box">
            <div class="flow-step">User question</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Gateway: auth, quota, filters</div><div class="flow-arrow">→</div>
            <div class="flow-step">Orchestrator / agent</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Tools (MCP), RAG on Azure AI Search</div><div class="flow-arrow">→</div>
            <div class="flow-step">Model(s)</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Trace, cost and evaluation logs</div>
          </div>
          <p>[Say what you actually built: agents and their roles, tools exposed through MCP, the document and data sources, models used, where it runs.] Resume-backed: GenAI/RAG on Azure AI Search and MCP tool integration within the Battery Swapping and Energy Platform.</p></div>
          <div class="ans-block"><div class="ans-label">Context and cost controls</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Lever</div><div>How</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Retrieve less, better</div><div>Top-k small, rerank, metadata filters, chunk size tuned; send only relevant passages</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">History</div><div>Summarise old turns, keep the last few verbatim, drop tool output that is no longer needed</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Right-size models</div><div>Small model for routing, rewriting, classification and guardrails; large model for planning and final answers</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Limits</div><div>Max tokens in and out, max agent steps, max tool calls, timeout per request</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Caching</div><div>Cache embeddings and repeated answers; prompt caching where the platform supports it</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Measure</div><div>Tokens and cost per request, per user and per tenant on dashboards; alerts on anomalies</div></div>
          </div></div>
          <div class="warn-box">⚠️ Quote no cost or latency figures unless you measured them. "I would track tokens per request and set a budget" is better than a made-up number.</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q8</div>
      <div class="qa-body">
        <div class="qa-question">How is it decided whether to use semantic search or hybrid search, and on what basis in an agentic framework?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — hybrid (keyword plus vector, fused and reranked) is the safe default; choose per query type, and let a cheap router or the agent pick the mode and filters</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div>Mode</div><div>Good for</div><div>Weak at</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Keyword (BM25)</div><div>Exact terms: battery ID, error code, part number, names</div><div>Synonyms and paraphrases</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Semantic (vector)</div><div>Natural-language, conceptual questions, different wording</div><div>Exact identifiers, rare terms, numbers</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Hybrid + rerank</div><div>Mixed queries; most real workloads</div><div>Slightly more cost and latency</div></div>
          </div></div>
          <div class="ans-block"><div class="ans-label">Decision basis</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Query type</div><div>Contains an identifier or code → keyword weight up; open question → semantic weight up; both → hybrid</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Data</div><div>Structured and ID-heavy content favours keyword; prose manuals favour semantic</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Evidence</div><div>Run an evaluation set (recall at k, answer faithfulness) for each mode and pick by results, not opinion</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Agent control</div><div>Expose search as a tool with parameters (mode, filters, top k); a small router model sets them, and the agent may retry with a different mode if results are weak</div></div>
          </div></div>
          <div class="tip-box">✅ Interview line: "I default to hybrid with reranking, because users mix IDs and natural language. In the agent, search is a tool with a mode parameter; a router picks it per query, and I validate the choice with an offline evaluation set."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q9</div>
      <div class="qa-body">
        <div class="qa-question">How is context maintained in an agentic flow?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — the model itself is stateless; the application stores state and rebuilds the prompt each turn</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Layer</div><div>What it holds and how</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Working context</div><div>Current prompt: system instructions, recent turns, retrieved passages, tool results — limited by the context window</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Thread state</div><div>Conversation and agent state stored by thread ID (database or Redis); checkpoints let a run resume after failure</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Summary memory</div><div>Older turns condensed into a summary to save tokens</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Long-term memory</div><div>User preferences and facts stored outside the model and retrieved when relevant (vector or key-value store), with retention and privacy rules</div></div>
          </div></div>
          <div class="code-box">public class AgentState
{
    public string ThreadId { get; set; }
    public string UserId { get; set; }
    public string TenantId { get; set; }
    public List&lt;Message&gt; RecentMessages { get; set; } = new();
    public string Summary { get; set; }                    // older turns
    public Dictionary&lt;string, string&gt; Facts { get; set; } = new();   // ids, filters, decisions
    public int Steps { get; set; }                          // loop guard
}
// each turn: load state by ThreadId, build prompt (instructions + summary + recent + facts + retrieved), call model, save state</div>
          <p>Mind the security side: store state per user and tenant, do not mix sessions, and keep sensitive data out of long-term memory unless needed.</p>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q10</div>
      <div class="qa-body">
        <div class="qa-question">How do we protect the system from unauthorised access when using an LLM?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — the model is never the security boundary; enforce identity and permissions in code, around and underneath it</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Layer</div><div>Control</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Entry</div><div>Authenticate the user (OIDC), authorise the feature, rate limit, WAF</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Retrieval</div><div>Security trimming: filter documents by the user's permissions (user, group, tenant) inside the search query, so the model never sees what the user may not see</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Tools</div><div>Allow-list per agent; call downstream APIs with the user's token (on-behalf-of) or a narrow service identity; validate arguments; approval for destructive actions</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Prompt injection</div><div>Treat retrieved and user text as data; delimit it; do not give the model more tool power than the user has; check outputs</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Data</div><div>Redact secrets and personal data before the prompt; keep prompts and logs access-controlled; no training on customer data without approval</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Audit</div><div>Log who asked, which sources and tools were used, decisions; alert on anomalies</div></div>
          </div></div>
          <div class="tip-box">✅ Interview line: "If the model can reach it, a clever prompt can try to reach it. So permissions are enforced in the search filter and in every tool call using the user's identity, not by asking the model to behave."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q11</div>
      <div class="qa-body">
        <div class="qa-question">Why do we use small models for guardrails?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — guardrails run on every request (input and output), so they must be fast and cheap; the task is narrow classification, which a small model does well</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Latency</div><div>Adds milliseconds, not seconds, to each call</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Cost</div><div>Run on every input and output; a large model would multiply cost</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Narrow task</div><div>Safe or unsafe, on topic or not, contains personal data or not, injection attempt or not — can be fine-tuned and tested</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Independence</div><div>A separate model from the one being protected cannot be talked out of its role by the same prompt</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Privacy and control</div><div>Can run in your own environment so the content is not sent out</div></div>
          </div></div>
          <p>Be honest about limits: a small model has lower accuracy and can be evaded, so guardrails are one layer. Combine them with rules and regex, allow-lists, schema validation of outputs and permission checks in code.</p>
          <div class="tip-box">✅ Interview line: "Guardrails are a high-volume, low-complexity check. A small model gives enough accuracy at a fraction of the latency and cost, and I back it with deterministic rules so it is not the only defence."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q12</div>
      <div class="qa-body">
        <div class="qa-question">Why can't we use a small model for the RAG and agentic parts too?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — we can for some steps; the question is the difficulty of each step. Use small models where the task is simple and a larger one where reasoning matters</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div>Step</div><div>Small model?</div><div>Reason</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Routing, intent, query rewriting</div><div>Yes</div><div>Simple, high volume</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Embeddings, reranking</div><div>Yes (specialised models)</div><div>Purpose-built</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Summarising history</div><div>Often</div><div>Cheap, low risk</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.8fr;"><div class="dt-name">Planning and tool selection</div><div>Risky</div><div>Multi-step reasoning, reliable argument formatting, long instructions</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2fr 2fr;"><div class="dt-name">Final answer over many passages</div><div>Depends</div><div>Faithfulness, long context, instruction following; hallucination risk is higher</div></div>
          </div></div>
          <p>Where small models fall short: weaker multi-step reasoning, less reliable tool-call JSON, shorter effective context, and lower faithfulness on complex documents. Where they win: latency, cost, running on-premises or offline for private data. Decide with an evaluation on your own questions; keep a fallback to the larger model when confidence is low.</p>
          <div class="tip-box">✅ Interview line: "It is not either-or. I route: small models for the cheap, repetitive steps and the larger model for planning and the final grounded answer, and I let evaluation results decide where the line is."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q13</div>
      <div class="qa-body">
        <div class="qa-question">How do you control LLM cost, set usage limits, and where is that configured in an agentic framework?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — limits at three levels: per request (in the agent), per user or tenant (in the gateway), and overall (budgets and alerts in the platform)</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.2fr 1.8fr;"><div>Level</div><div>Where</div><div>Setting</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.2fr 1.8fr;"><div class="dt-name">Per call</div><div>Model options</div><div>max output tokens, temperature, timeout</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.2fr 1.8fr;"><div class="dt-name">Per run</div><div>Agent or workflow config</div><div>max steps or iterations, max tool calls, token budget per run, stop on repeated tool calls</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.2fr 1.8fr;"><div class="dt-name">Per user / tenant</div><div>API gateway in front of the model</div><div>tokens per minute and per day quotas, request rate limit, returns 429; Azure API Management has a token-limit policy for model APIs — verify the current policy name</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.2fr 1.8fr;"><div class="dt-name">Overall</div><div>Cloud and model deployment</div><div>Deployment quota (tokens per minute), budget alerts, cost dashboards by tag</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.2fr 1.8fr;"><div class="dt-name">Design</div><div>Architecture</div><div>Model routing, caching, smaller context, batch for non-urgent jobs</div></div>
          </div></div>
          <div class="code-box">public class RunBudget
{
    public int MaxSteps = 8;
    public int MaxTotalTokens = 20000;       // [your own limits; these are placeholders]
    public int StepsUsed, TokensUsed;
    public bool Exceeded =&gt; StepsUsed &gt;= MaxSteps || TokensUsed &gt;= MaxTotalTokens;
}
// agent loop: before each model call, if (budget.Exceeded) stop and return a partial answer with an explanation
// after each call: budget.TokensUsed += response.Usage.TotalTokens (record per user and tenant)</div>
          <div class="tip-box">✅ Interview line: "The agent enforces step and token budgets per run, the gateway enforces quotas per user and tenant, and the platform enforces the overall ceiling with alerts. All three, because a runaway loop is the most common surprise."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q14</div>
      <div class="qa-body">
        <div class="qa-question">Why add an agentic flow for document search using a RAG pipeline in the battery movement tracking system, when we already have a tool that shows the documents?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — if the need is only "find and show this document", a search tool is enough and an agent is the wrong choice. An agent is justified only for requests that need several steps, judgement or combining sources</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div>Need</div><div>Plain tool or RAG pipeline</div><div>Agentic flow</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Show document X</div><div>Yes</div><div>Unnecessary</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Answer a question from one manual</div><div>Yes (single RAG step)</div><div>Unnecessary</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Question needs the document and live data, for example "why did battery B-123 stop, and what does the manual say to do?"</div><div>Hard: fixed pipeline cannot decide what to look up</div><div>Fits: query telemetry tool, find the fault code, search manuals, compare, suggest action</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Ambiguous or follow-up questions</div><div>Weak</div><div>Can ask a clarifying question, refine search, retry with another mode</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Actions after finding (create ticket, notify)</div><div>Needs extra code</div><div>Tools plus human approval</div></div>
          </div></div>
          <div class="ans-block"><div class="ans-label">Costs to admit</div>
          <p>More tokens and latency, harder testing, more security surface. So: keep the existing document tool for direct lookups, add the agent only for the multi-step cases, route simple requests around it, and measure whether it improves answers before expanding it. [Describe the real reason on your project; if the agent was a proof of concept, say so.]</p></div>
          <div class="tip-box">✅ Interview line: "I would not put an agent in front of a simple document lookup. I add it where users ask questions that combine documents with live battery data or require follow-up steps — and I keep the plain tool as the fast path."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q15</div>
      <div class="qa-body">
        <div class="qa-question">How do you share memory, instructions and context between agents?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — share through a controlled state object and a memory store, not by letting agents read each other's raw prompts; each agent keeps its own instructions</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>What</div><div>How it is shared</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Instructions</div><div>Layered: global policy (all agents) + role instructions (per agent) + task instructions (per request); stored as versioned templates in configuration</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Context</div><div>A shared state object (graph state or run context) holding goal, facts, decisions and results; each agent receives only the fields it needs</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Memory</div><div>Shared store keyed by thread, user and tenant: short-term in Redis or a database, long-term in a vector or key-value store; agents read and write through a memory service with access rules</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Between handoffs</div><div>The handoff payload from Q6: summary, facts, constraints</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Guard rails</div><div>Least privilege per agent, redact sensitive fields, size limits, versioned and audited memory writes</div></div>
          </div></div>
          <div class="code-box">public interface IAgentMemory
{
    Task&lt;string?&gt; GetAsync(string threadId, string key, CancellationToken ct);
    Task SetAsync(string threadId, string key, string value, string writtenByAgent, CancellationToken ct);
    Task&lt;IReadOnlyList&lt;string&gt;&gt; SearchAsync(string userId, string query, int top, CancellationToken ct);   // long-term, per user
}</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q16</div>
      <div class="qa-body">
        <div class="qa-question">How do you create a supervisor model agentic AI system?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — one supervisor agent decides which specialist agent runs next, passes it a task, reads the result, and decides to continue or finish; specialists have narrow tools and instructions</div>
          <div class="flow-box">
            <div class="flow-step">User request</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Supervisor: plan, choose worker</div><div class="flow-arrow">→</div>
            <div class="flow-step">Worker: Document search (RAG)</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Worker: Telemetry / battery data</div><div class="flow-arrow">→</div>
            <div class="flow-step">Worker: Action (ticket, notify) with approval</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Supervisor: check, combine, answer</div>
          </div>
          <p>The supervisor loops: after each worker returns, it decides the next worker or FINISH. This maps to a state graph where the supervisor is a router node and workers are nodes that return to it.</p></div>
          <div class="ans-block"><div class="ans-label">Framework-neutral sketch</div>
          <div class="code-box">public interface IWorkerAgent
{
    string Name { get; }
    string Description { get; }                                  // supervisor uses this to choose
    Task&lt;WorkerResult&gt; RunAsync(string task, AgentState state, CancellationToken ct);
}

public class Supervisor
{
    private readonly IChatModel _model;                          // planning-capable model
    private readonly Dictionary&lt;string, IWorkerAgent&gt; _workers;

    public async Task&lt;string&gt; RunAsync(string request, AgentState state, RunBudget budget, CancellationToken ct)
    {
        while (!budget.Exceeded)
        {
            // structured output: { "next": "DocSearch" | "Telemetry" | "Action" | "FINISH", "task": "..." }
            var decision = await _model.DecideAsync(request, state, _workers.Values, ct);
            if (decision.Next == "FINISH") break;

            var worker = _workers[decision.Next];                // only registered workers: allow-list
            var result = await worker.RunAsync(decision.Task, state, ct);
            state.Facts[worker.Name] = result.Summary;           // shared state, summarised
            budget.StepsUsed++;
        }
        return await _model.ComposeAnswerAsync(request, state, ct);
    }
}</div></div>
          <div class="ans-block"><div class="ans-label">Design rules</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Workers</div><div>Narrow role, minimal tools, own instructions; easier to test and secure</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Supervisor</div><div>Structured output for the decision, a step limit, and no direct tool access, so it only routes</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Safety</div><div>Human approval before actions; user identity passed to every worker; a trace for each hop</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">When not to</div><div>If one agent with a few tools solves it, skip the supervisor — each layer adds cost and latency</div></div>
          </div></div>
          <div class="tip-box">✅ Interview line: "The supervisor is a router with a plan. It picks specialist agents from an allow-list, reads their summarised results, and stops on finish or on a budget limit. I would only introduce it when a single agent's prompt and tool list become too large to be reliable."</div>
        </div>
      </div>
    </div>

  </div>
`;
