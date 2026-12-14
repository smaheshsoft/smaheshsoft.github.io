window.Pages = window.Pages || {};
window.Pages['soleraprep'] = `
  <div class="page-header">
    <div class="breadcrumb">Home › <span>Solera – Next-Round Prep Guide</span></div>
    <h1>🔋 Solera — Next-Round Preparation Guide (One Page)</h1>
    <p>Built from the recruiter's two preparation notes (feedback summary and the interview-invite focus list): architecture, hands-on .NET and LINQ, DI and EF Core, distributed reliability, troubleshooting, multitenancy and security, AI / RAG / MCP, code review. Practise the coding parts without AI help.</p>
  </div>

  <div class="stats-bar" style="margin-bottom:16px;">
    <div class="stat-box"><div class="num">9</div><div class="label">Focus Areas</div></div>
    <div class="stat-box"><div class="num">6</div><div class="label">Code Drills</div></div>
    <div class="stat-box"><div class="num">2</div><div class="label">Real Systems to Prepare</div></div>
    <div class="stat-box"><div class="num">1h</div><div class="label">Interview Length</div></div>
  </div>

  <div class="tip-box" style="margin-bottom:16px;">✅ Panel already liked: architecture, cloud, scalability, practical AI. Panel wants more of: <strong>live coding (LINQ, collections, time-window matching), DI / EF Core depth, reliability patterns with real implementations, troubleshooting stories, tenant security, AI depth, and finding bugs in code</strong>. For a Principal role: show trade-offs, failure scenarios and complexity, not definitions.</div>

  <div class="ans-block"><div class="ans-label">Priority map and time plan</div>
  <div class="decision-table">
    <div class="dt-row dt-header" style="grid-template-columns:2fr 0.9fr 2.4fr;"><div>Area</div><div>Priority</div><div>Do this</div></div>
    <div class="dt-row" style="grid-template-columns:2fr 0.9fr 2.4fr;"><div class="dt-name">2. Hands-on C# / LINQ / SQL / time-window matching</div><div>Very high</div><div>Type drills A–F below from memory; say Big-O aloud</div></div>
    <div class="dt-row" style="grid-template-columns:2fr 0.9fr 2.4fr;"><div class="dt-name">1. System design and real-project architecture</div><div>High</div><div>Prepare 2 systems: battery platform and one modernisation</div></div>
    <div class="dt-row" style="grid-template-columns:2fr 0.9fr 2.4fr;"><div class="dt-name">4. Distributed reliability (outbox, saga, idempotency)</div><div>High</div><div>Explain implementations, not definitions</div></div>
    <div class="dt-row" style="grid-template-columns:2fr 0.9fr 2.4fr;"><div class="dt-name">3. DI and EF Core</div><div>High</div><div>Singleton plus scoped DbContext answer</div></div>
    <div class="dt-row" style="grid-template-columns:2fr 0.9fr 2.4fr;"><div class="dt-name">8. Code review</div><div>High</div><div>Spot-the-bug snippet below</div></div>
    <div class="dt-row" style="grid-template-columns:2fr 0.9fr 2.4fr;"><div class="dt-name">5, 6, 7. Troubleshooting, tenancy and security, AI</div><div>Medium</div><div>One crisp structure per topic</div></div>
  </div>
  <p>Suggested split of preparation time: 40% coding drills, 20% design stories, 15% reliability, 10% DI and EF, 10% AI, 5% security and troubleshooting.</p></div>

  <div class="qa-list">

  <div class="qa-card"><div class="qa-num">1</div><div class="qa-body">
    <div class="qa-question">System design and architecture (high priority)</div>
    <div class="qa-answer">
      <div class="ans-block"><div class="ans-label">Template for any design question (say it in this order)</div>
      <div class="flow-box">
        <div class="flow-step">Requirements, scale numbers, SLAs</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">Ingest and queue</div><div class="flow-arrow">→</div>
        <div class="flow-step">Process (stateless workers)</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">Store (right DB per access pattern)</div><div class="flow-arrow">→</div>
        <div class="flow-step">Serve and cache</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">Failures, DR, observability, cost</div>
      </div></div>

      <div class="ans-block"><div class="ans-label">Large-volume sensor data (revisit from last time): continuous ingestion, low latency, global</div>
      <div class="flow-box">
        <div class="flow-step">Devices → regional IoT Hub / MQTT broker</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">Event Hub / Kafka, partition key = device ID</div><div class="flow-arrow">→</div>
        <div class="flow-step">Hot path: stream processor, rules, alerts</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">Cold path: raw to Blob/data lake</div><div class="flow-arrow">→</div>
        <div class="flow-step">Serving store: PostgreSQL (time partitioned) + Redis latest value</div>
      </div>
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Continuous ingestion</div><div>Queue in front of everything absorbs bursts; stateless consumers scale with partitions; batch writes; back-pressure rather than dropping</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Low latency</div><div>Hot path touches only the stream and Redis; heavy analytics off the hot path; pre-aggregate in windows</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Global</div><div>Regional ingestion close to devices, regional processing, replicate aggregates not raw data, data residency per region, failover region</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Ordering and duplicates</div><div>Order only per device (partition key); idempotent writes keyed by device ID plus timestamp; late data handled with event-time windows</div></div>
      </div></div>

      <div class="ans-block"><div class="ans-label">Quick decision tables</div>
      <div class="decision-table">
        <div class="dt-row dt-header" style="grid-template-columns:1.1fr 2.8fr;"><div>Choice</div><div>Pick it when</div></div>
        <div class="dt-row" style="grid-template-columns:1.1fr 2.8fr;"><div class="dt-name">Azure Functions</div><div>Spiky, short, event-triggered work; small team; scale to zero; accept cold starts and platform limits</div></div>
        <div class="dt-row" style="grid-template-columns:1.1fr 2.8fr;"><div class="dt-name">AKS</div><div>Many services, steady load, long-running work, custom networking, need portability and fine control; you own operations</div></div>
        <div class="dt-row" style="grid-template-columns:1.1fr 2.8fr;"><div class="dt-name">Kafka</div><div>High throughput, replay, ordering per key, multiple independent consumer groups, event log as source of truth</div></div>
        <div class="dt-row" style="grid-template-columns:1.1fr 2.8fr;"><div class="dt-name">Service Bus</div><div>Business messages: sessions, dead-letter, scheduled delivery, transactions, simpler operations</div></div>
        <div class="dt-row" style="grid-template-columns:1.1fr 2.8fr;"><div class="dt-name">PostgreSQL</div><div>Relational plus JSON, partitioning, extensions (pgvector, PostGIS), open and portable</div></div>
        <div class="dt-row" style="grid-template-columns:1.1fr 2.8fr;"><div class="dt-name">SQL Server</div><div>Existing Microsoft estate, tooling, mature features and support</div></div>
        <div class="dt-row" style="grid-template-columns:1.1fr 2.8fr;"><div class="dt-name">Cassandra</div><div>Massive write volume, known query patterns, multi-region active-active, no joins or ad hoc queries</div></div>
        <div class="dt-row" style="grid-template-columns:1.1fr 2.8fr;"><div class="dt-name">Sync vs async</div><div>Sync when the caller needs the answer now; async (events) to decouple, absorb load and tolerate downstream failure</div></div>
      </div></div>

      <div class="ans-block"><div class="ans-label">Modernising .NET Framework to modern .NET</div>
      <p>Run the .NET Upgrade Assistant and API analyzer, retarget shared libraries to netstandard or multi-target, migrate behind a strangler façade (YARP) one feature at a time, replace System.Web, WCF and Web.config with ASP.NET Core, minimal config and DI, keep the database shared at first and split later, add characterization tests before moving code.</p></div>

      <div class="ans-block"><div class="ans-label">Databases at scale and reliability</div>
      <p>Partition by time or tenant; index for the actual query (covering, filtered); replicas for read scale; cache-aside with TTL and explicit invalidation; horizontal scale for stateless services, partitioned scale for state; fault tolerance with timeouts, retries, circuit breakers and bulkheads; DR with defined RPO and RTO, backups restored in drills, paired regions.</p></div>

      <div class="warn-box">⚠️ Prepare two systems end to end: (1) the battery platform (IoT Hub → Event Hub → Functions → AKS → PostgreSQL/Redis/Blob; 99.99% availability, 6 to 2 week releases, about 20% cost saving) and (2) one modernisation or migration story you really did. Add failure scenarios and what you would change.</div>
    </div>
  </div></div>

  <div class="qa-card"><div class="qa-num">2</div><div class="qa-body">
    <div class="qa-question">Hands-on C#, collections, LINQ, SQL, async (very high priority)</div>
    <div class="qa-answer">
      <div class="ans-block"><div class="ans-label">Collections cheat sheet</div>
      <div class="decision-table">
        <div class="dt-row dt-header" style="grid-template-columns:1.2fr 0.8fr 2.6fr;"><div>Type</div><div>Lookup</div><div>Use / watch out</div></div>
        <div class="dt-row" style="grid-template-columns:1.2fr 0.8fr 2.6fr;"><div class="dt-name">List&lt;T&gt;</div><div>O(n) find</div><div>Ordered, index access O(1), append amortised O(1), insert in the middle O(n)</div></div>
        <div class="dt-row" style="grid-template-columns:1.2fr 0.8fr 2.6fr;"><div class="dt-name">Dictionary&lt;K,V&gt;</div><div>O(1)</div><div>Key lookup; not thread-safe; needs good GetHashCode</div></div>
        <div class="dt-row" style="grid-template-columns:1.2fr 0.8fr 2.6fr;"><div class="dt-name">HashSet&lt;T&gt;</div><div>O(1)</div><div>Uniqueness and membership; Add returns false for a duplicate</div></div>
        <div class="dt-row" style="grid-template-columns:1.2fr 0.8fr 2.6fr;"><div class="dt-name">ConcurrentDictionary</div><div>O(1)</div><div>Thread-safe; GetOrAdd factory may run more than once, wrap values in Lazy to run once</div></div>
        <div class="dt-row" style="grid-template-columns:1.2fr 0.8fr 2.6fr;"><div class="dt-name">ConcurrentQueue / BlockingCollection / Channel</div><div>-</div><div>Producer-consumer; BlockingCollection blocks threads, Channel is async and bounded (preferred in modern code)</div></div>
      </div></div>

      <div class="ans-block"><div class="ans-label">Drill A — numbers that appear more than once (O(n) time, O(n) space)</div>
      <div class="code-box">var dups = nums.GroupBy(x =&gt; x).Where(g =&gt; g.Count() &gt; 1).Select(g =&gt; g.Key).ToList();

// manual version, one pass
var seen = new HashSet&lt;int&gt;();
var dupSet = new HashSet&lt;int&gt;();
foreach (var n in nums)
    if (!seen.Add(n)) dupSet.Add(n);</div></div>

      <div class="ans-block"><div class="ans-label">Drill B — group orders by customer, total revenue, top 5</div>
      <div class="code-box">var top5 = orders
    .GroupBy(o =&gt; o.CustomerId)
    .Select(g =&gt; new { CustomerId = g.Key, Revenue = g.Sum(o =&gt; o.Amount), Orders = g.Count() })
    .OrderByDescending(x =&gt; x.Revenue)
    .Take(5)
    .ToList();

// join to names
var named = top5.Join(customers, t =&gt; t.CustomerId, c =&gt; c.Id,
                      (t, c) =&gt; new { c.Name, t.Revenue });</div>
      <p>Complexity: grouping O(n), ordering O(k log k) for k groups. In SQL, the same is GROUP BY, ORDER BY SUM(Amount) DESC, then TOP 5 (or FETCH FIRST 5 ROWS ONLY).</p></div>

      <div class="ans-block"><div class="ans-label">Drill C — match two sensor sources within ±5 seconds (the one that needed refinement)</div>
      <div class="qa-answer">Naive: for every speed reading, scan all sensor readings. That is O(n × m). Better: sort both by time, then walk two pointers. That is O(n log n + m log m) to sort, O(n + m) to match, O(1) extra space.</div>
      <div class="code-box">public record Reading(DateTime Time, double Value);

public static List&lt;(Reading A, Reading B)&gt; MatchWithin(
    List&lt;Reading&gt; a, List&lt;Reading&gt; b, TimeSpan tolerance)
{
    var x = a.OrderBy(r =&gt; r.Time).ToList();
    var y = b.OrderBy(r =&gt; r.Time).ToList();
    var result = new List&lt;(Reading, Reading)&gt;();
    int start = 0;                                    // first y that can still match

    foreach (var ra in x)
    {
        while (start &lt; y.Count &amp;&amp; y[start].Time &lt; ra.Time - tolerance) start++;   // too old for ra and all later ra

        for (int j = start; j &lt; y.Count &amp;&amp; y[j].Time &lt;= ra.Time + tolerance; j++)
            result.Add((ra, y[j]));                   // every candidate inside the window
    }
    return result;
}

// one best match per reading: pick the closest instead of adding all
// var best = candidates.MinBy(c =&gt; Math.Abs((c.Time - ra.Time).Ticks));</div>
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Say aloud</div><div>Ask: one match or all? ties? time zones (use UTC)? Is the data already sorted? Out of order data? Memory for millions of rows?</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Streaming variant</div><div>Keep a small buffer per source, evict items older than tolerance using a watermark, emit matches as events arrive</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">In SQL</div><div>Join on ABS(DATEDIFF(SECOND, a.Time, b.Time)) &lt;= 5 cannot use an index. Instead: b.Time BETWEEN DATEADD(SECOND,-5,a.Time) AND DATEADD(SECOND,5,a.Time) with an index on b.Time</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Pitfall</div><div>Worst case is still large when many readings fall in the same window; mention bucketing by time slice if needed</div></div>
      </div></div>

      <div class="ans-block"><div class="ans-label">Drill D — sequential await versus Task.WhenAll</div>
      <div class="code-box">// sequential: total = a + b + c
var u = await GetUserAsync(id);
var o = await GetOrdersAsync(id);
var p = await GetPricesAsync(id);

// concurrent: total = max(a, b, c); calls must be independent
var userTask = GetUserAsync(id);
var ordersTask = GetOrdersAsync(id);
var pricesTask = GetPricesAsync(id);
await Task.WhenAll(userTask, ordersTask, pricesTask);
var result = (userTask.Result, ordersTask.Result, pricesTask.Result);   // already complete, no blocking

// many items with a limit (do not fire 10,000 at once)
using var gate = new SemaphoreSlim(8);
var tasks = ids.Select(async i =&gt; { await gate.WaitAsync(); try { return await CallAsync(i); } finally { gate.Release(); } });
var all = await Task.WhenAll(tasks);</div>
      <p>Notes: WhenAll throws the first exception but all tasks run; inspect each task for all errors. Never use .Result or .Wait() on incomplete tasks (deadlock risk). Use cancellation tokens. Do not share one DbContext across concurrent tasks.</p></div>

      <div class="ans-block"><div class="ans-label">Drill E — ConcurrentDictionary done safely</div>
      <div class="code-box">private readonly ConcurrentDictionary&lt;string, Lazy&lt;Task&lt;Config&gt;&gt;&gt; _cache = new();

public Task&lt;Config&gt; GetAsync(string key) =&gt;
    _cache.GetOrAdd(key, k =&gt; new Lazy&lt;Task&lt;Config&gt;&gt;(() =&gt; LoadAsync(k))).Value;   // loader runs once per key

// counter
_counts.AddOrUpdate(key, 1, (k, old) =&gt; old + 1);</div></div>

      <div class="ans-block"><div class="ans-label">Drill F — SQL across tables, time windows</div>
      <div class="code-box">-- customers with more than 3 orders in the last 30 days, and their revenue
SELECT c.Id, c.Name, COUNT(*) AS Orders, SUM(o.Amount) AS Revenue
FROM Customers c
JOIN Orders o ON o.CustomerId = c.Id
WHERE o.CreatedAt &gt;= DATEADD(DAY, -30, SYSUTCDATETIME())     -- sargable: no function on the column
GROUP BY c.Id, c.Name
HAVING COUNT(*) &gt; 3
ORDER BY Revenue DESC;

-- duplicates
SELECT Email, COUNT(*) FROM Users GROUP BY Email HAVING COUNT(*) &gt; 1;</div></div>
    </div>
  </div></div>

  <div class="qa-card"><div class="qa-num">3</div><div class="qa-body">
    <div class="qa-question">Dependency injection, ASP.NET Core pipeline, EF Core</div>
    <div class="qa-answer">
      <div class="ans-block"><div class="ans-label">Lifetimes</div>
      <div class="decision-table">
        <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Lifetime</div><div>Meaning and typical use</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Singleton</div><div>One instance for the app; must be thread-safe; caches, configuration, HttpClient factories</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Scoped</div><div>One per request (scope); DbContext, unit of work, per-request state</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Transient</div><div>New every resolve; light stateless helpers</div></div>
      </div></div>

      <div class="ans-block"><div class="ans-label">"What happens if a singleton depends on a scoped DbContext?" (captive dependency)</div>
      <div class="qa-answer">The default DbContext lifetime is scoped. A singleton lives for the whole app, so it captures the first request's DbContext and keeps it forever. That context is not thread-safe, tracks every entity it ever loaded (memory growth, stale data) and may use a closed connection. In Development, scope validation (ValidateScopes, on by default) throws "Cannot consume scoped service from singleton". In production without validation it fails subtly under concurrency.</div>
      <div class="code-box">// fix 1: make the consumer scoped (best when possible)
services.AddScoped&lt;IOrderService, OrderService&gt;();

// fix 2: singleton or background service creates a short-lived context per operation
services.AddDbContextFactory&lt;AppDbContext&gt;(o =&gt; o.UseNpgsql(cs));

public class Worker : BackgroundService
{
    private readonly IDbContextFactory&lt;AppDbContext&gt; _factory;
    public Worker(IDbContextFactory&lt;AppDbContext&gt; factory) { _factory = factory; }

    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        while (!ct.IsCancellationRequested)
        {
            await using var db = _factory.CreateDbContext();     // one per unit of work
            // ... work ...
            await Task.Delay(1000, ct);
        }
    }
}

// fix 3: IServiceScopeFactory.CreateScope() and resolve scoped services inside it</div></div>

      <div class="ans-block"><div class="ans-label">EF Core essentials</div>
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">AsNoTracking</div><div>Read-only queries skip change tracking: less memory and faster; do not use if you will update the entities</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">N+1</div><div>One query for parents, then one per child in a loop. Fix with Include (eager), projection to a DTO with Select, or AsSplitQuery for big graphs</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Lazy vs eager</div><div>Lazy loads on property access (hidden N+1, needs proxies); eager uses Include; explicit loading is manual. Prefer projections for APIs</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Thread safety</div><div>DbContext is not thread-safe: never run two operations on the same instance at once, never share across tasks</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">EF Core vs Dapper</div><div>EF: productivity, change tracking, migrations. Dapper: raw speed, full SQL control, reports and hot paths. Many systems use both</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Transactions</div><div>SaveChanges is already one transaction; use BeginTransaction for multi-step work; keep it short; use the execution strategy for retries; bulk update with ExecuteUpdate</div></div>
      </div>
      <div class="code-box">// N+1
foreach (var o in db.Orders.ToList()) Console.WriteLine(o.Customer.Name);      // lazy: 1 + N queries

// fixed with projection (best for read APIs)
var rows = await db.Orders.AsNoTracking()
    .Select(o =&gt; new { o.Id, CustomerName = o.Customer.Name, o.Total })
    .ToListAsync(ct);</div></div>

      <div class="ans-block"><div class="ans-label">Middleware pipeline (order matters)</div>
      <div class="flow-box">
        <div class="flow-step">Exception handling</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">HTTPS / HSTS</div><div class="flow-arrow">→</div>
        <div class="flow-step">Static files / routing</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">CORS</div><div class="flow-arrow">→</div>
        <div class="flow-step">Authentication</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">Authorization</div><div class="flow-arrow">→</div>
        <div class="flow-step">Endpoints</div>
      </div>
      <p>Each middleware gets next and can short-circuit; the response travels back in reverse order. Authentication must come before authorization.</p></div>

      <div class="ans-block"><div class="ans-label">Also revise quickly</div>
      <p>Garbage collection: generations 0, 1, 2, large object heap, server vs workstation GC, finalizers and IDisposable (use using), why large allocations and long-lived references cause pressure. SOLID with one concrete example each; Repository (and why many teams use DbContext directly) and Strategy (swap behaviour through an interface, resolved by key with keyed DI in .NET 8).</p></div>
    </div>
  </div></div>

  <div class="qa-card"><div class="qa-num">4</div><div class="qa-body">
    <div class="qa-question">Distributed systems and reliability — explain implementations</div>
    <div class="qa-answer">
      <div class="ans-block"><div class="ans-label">Transactional outbox: how consistency is guaranteed</div>
      <div class="flow-box">
        <div class="flow-step">One DB transaction: business row + outbox row</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">Relay reads unsent outbox rows</div><div class="flow-arrow">→</div>
        <div class="flow-step">Publishes to broker</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">Marks row sent</div><div class="flow-arrow">→</div>
        <div class="flow-step">Consumer dedupes by message ID</div>
      </div>
      <div class="code-box">// producer side: both writes commit or neither
await using var tx = await db.Database.BeginTransactionAsync(ct);
db.Orders.Add(order);
db.Outbox.Add(new OutboxMessage { Id = Guid.NewGuid(), Type = "OrderCreated", Payload = json, CreatedAt = DateTime.UtcNow });
await db.SaveChangesAsync(ct);
await tx.CommitAsync(ct);

// relay (BackgroundService): crash after publish but before marking sent means a re-send,
// so delivery is at-least-once and the consumer must be idempotent
var batch = await db.Outbox.Where(m =&gt; m.SentAt == null).OrderBy(m =&gt; m.CreatedAt).Take(100).ToListAsync(ct);
foreach (var m in batch) { await bus.PublishAsync(m, ct); m.SentAt = DateTime.UtcNow; }
await db.SaveChangesAsync(ct);</div></div>

      <div class="ans-block"><div class="ans-label">Idempotency: prevent duplicate payment processing</div>
      <div class="code-box">// client sends Idempotency-Key header; unique index on (Key) in the Payments table
public async Task&lt;PaymentResult&gt; PayAsync(string key, PaymentRequest req, CancellationToken ct)
{
    var existing = await db.Payments.AsNoTracking().FirstOrDefaultAsync(p =&gt; p.IdempotencyKey == key, ct);
    if (existing != null) return existing.ToResult();             // same result, no second charge

    var payment = new Payment { IdempotencyKey = key, Status = "Pending", Amount = req.Amount };
    db.Payments.Add(payment);
    try { await db.SaveChangesAsync(ct); }                         // unique index decides the race
    catch (DbUpdateException) { return (await LoadAsync(key, ct)).ToResult(); }

    var charge = await gateway.ChargeAsync(req, providerIdempotencyKey: key, ct);   // pass the key to the provider too
    payment.Status = charge.Ok ? "Completed" : "Failed";
    await db.SaveChangesAsync(ct);
    return payment.ToResult();
}</div>
      <p>For consumers, keep a processed-messages table (message ID unique) written in the same transaction as the effect. The database constraint, not an in-memory check, is what makes it safe across workers.</p></div>

      <div class="ans-block"><div class="ans-label">Failure handling questions and answers</div>
      <div class="decision-table">
        <div class="dt-row dt-header" style="grid-template-columns:1.2fr 2.8fr;"><div>Question</div><div>Answer</div></div>
        <div class="dt-row" style="grid-template-columns:1.2fr 2.8fr;"><div class="dt-name">Message fails repeatedly</div><div>Retry a few times with exponential backoff and jitter; separate transient from permanent errors (do not retry validation failures); then dead-letter with error and context; alert; replay tool after the fix. In Kafka use retry topics plus a DLQ topic</div></div>
        <div class="dt-row" style="grid-template-columns:1.2fr 2.8fr;"><div class="dt-name">Failure midway through a distributed transaction</div><div>Saga: each step has a compensating action (refund, release stock); orchestrator or choreography records state; compensations are idempotent; stuck sagas time out and alert</div></div>
        <div class="dt-row" style="grid-template-columns:1.2fr 2.8fr;"><div class="dt-name">Background workers restart</div><div>Work is durable (queue or outbox), acknowledge only after success, visibility timeout or offset commit after processing, idempotent handlers, graceful shutdown with cancellation tokens, lease or lock for singleton jobs</div></div>
        <div class="dt-row" style="grid-template-columns:1.2fr 2.8fr;"><div class="dt-name">Exactly-once?</div><div>Practically at-least-once delivery plus idempotent processing gives an exactly-once effect. Kafka transactions help within Kafka only</div></div>
        <div class="dt-row" style="grid-template-columns:1.2fr 2.8fr;"><div class="dt-name">Circuit breaker</div><div>After N failures stop calling for a period (open), probe with a trial call (half-open), then close; pair with timeout and bulkhead. Polly or Microsoft.Extensions.Http.Resilience</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Eventual consistency</div><div>Accept a short delay between services; show pending state; design reads for it; reconcile periodically</div></div>
      </div>
      <div class="code-box">// resilience in .NET 8
builder.Services.AddHttpClient("payments")
    .AddStandardResilienceHandler();      // retry with backoff, circuit breaker, timeouts</div></div>

      <div class="ans-block"><div class="ans-label">Kafka fundamentals in one table</div>
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Topic and partition</div><div>Topic is a log split into partitions; order is guaranteed only within a partition; key decides partition</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Consumer group</div><div>Each partition is read by one consumer in the group; more consumers than partitions sit idle; different groups each get all messages</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Offset</div><div>Position in a partition; commit after processing for at-least-once; rebalances can cause reprocessing</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Producer-consumer in .NET</div><div>In process: Channel or BlockingCollection with bounded capacity gives back-pressure</div></div>
      </div></div>
    </div>
  </div></div>

  <div class="qa-card"><div class="qa-num">5</div><div class="qa-body">
    <div class="qa-question">Debugging, troubleshooting, performance</div>
    <div class="qa-answer">
      <div class="ans-block"><div class="ans-label">Scenario: "After moving to microservices, performance degraded a lot — investigate"</div>
      <div class="flow-box">
        <div class="flow-step">1 Define: what, since when, which endpoints, how bad</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">2 Baseline and compare with the monolith</div><div class="flow-arrow">→</div>
        <div class="flow-step">3 Trace one slow request end to end</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">4 Find the biggest span: network, DB, serialisation, queue</div><div class="flow-arrow">→</div>
        <div class="flow-step">5 Fix one thing, measure again</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">6 Add alert and test so it stays fixed</div>
      </div>
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Usual causes</div><div>Chatty calls (one in-process call became many network calls), N+1 across services, synchronous chains, missing indexes after splitting the database, no caching, large payloads, no connection pooling, cold starts, too-small pod limits, retries amplifying load</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Fixes</div><div>Batch or aggregate calls, async where possible, cache, merge services that always change together, add indexes, compress, tune pools and limits, add timeouts and backoff</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Validate</div><div>Load test before and after, compare p95 and p99 latency, check error rate and resource use, canary release</div></div>
      </div></div>

      <div class="ans-block"><div class="ans-label">Toolbox</div>
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Slow API</div><div>Application Insights end-to-end trace, dependency durations, then drill into the SQL or HTTP call</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Slow query</div><div>Actual execution plan: scans vs seeks, key lookups, row estimate errors, missing indexes, parameter sniffing; Query Store; EXPLAIN ANALYZE in PostgreSQL</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Memory leak</div><div>Watch working set and GC counts, take dumps (dotnet-dump, dotnet-gcdump), look for event handlers, static collections, unbounded caches, undisposed objects</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">CPU</div><div>dotnet-trace or counters, find hot method, check thread-pool starvation (blocking on async code), lock contention, excessive allocations</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Intermittent failure</div><div>Correlate by time and ID, check deploys, dependencies, timeouts, DNS, pool exhaustion, concurrency; add logging around the suspect; reproduce with load</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Stale cache</div><div>Check key design, TTL, invalidation on write (event or explicit remove), cache stampede protection, tenant in the key</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Logs</div><div>Log Analytics (KQL) or Elasticsearch with structured logs, correlation ID and trace ID on every line</div></div>
      </div></div>
      <div class="tip-box">✅ Prepare one real incident: symptom, how you narrowed it, root cause, immediate fix, permanent fix, what you added to prevent it. Mention the correlation ID work from the Carl Zeiss round if it is genuinely yours.</div>
    </div>
  </div></div>

  <div class="qa-card"><div class="qa-num">6</div><div class="qa-body">
    <div class="qa-question">Multitenancy, security, production readiness</div>
    <div class="qa-answer">
      <div class="ans-block"><div class="ans-label">"How do you ensure one customer cannot see another customer's data?" — layer it</div>
      <div class="decision-table">
        <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Layer</div><div>Control</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Identity</div><div>Tenant ID comes from the validated token (claim), never from the request body or a header the client controls</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Application</div><div>EF Core global query filter on TenantId; repository or service always scoped to the current tenant; authorisation checks on the object</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Database</div><div>Row-level security policy (SQL Server or PostgreSQL) so even a missed filter returns nothing; or schema or database per tenant for stronger isolation</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Cache</div><div>Tenant ID in every cache key; never cache user-specific data under a shared key</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Operations</div><div>Per-tenant rate limits, encryption keys per tenant where needed, audit log, tests that try cross-tenant access</div></div>
      </div>
      <div class="code-box">// EF Core: automatic tenant filter
modelBuilder.Entity&lt;Order&gt;().HasQueryFilter(o =&gt; o.TenantId == _tenant.Id);

-- SQL Server row-level security
CREATE FUNCTION dbo.TenantPredicate(@TenantId int) RETURNS TABLE WITH SCHEMABINDING AS
RETURN SELECT 1 AS ok WHERE @TenantId = CAST(SESSION_CONTEXT(N'TenantId') AS int);

CREATE SECURITY POLICY TenantPolicy
ADD FILTER PREDICATE dbo.TenantPredicate(TenantId) ON dbo.Orders;

-- PostgreSQL
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON orders USING (tenant_id = current_setting('app.tenant_id')::int);</div>
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Tenancy models</div><div>Shared database and schema (cheapest, needs filters and RLS), schema per tenant, database per tenant (strongest isolation, highest cost and operations)</div></div>
      </div></div>

      <div class="ans-block"><div class="ans-label">Other security points</div>
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">AuthN vs AuthZ</div><div>Authentication proves who; authorisation decides what. JWT carries claims; validate signature, issuer, audience, expiry; use roles and policies; check ownership in the query</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">SQL injection</div><div>Parameterised queries or EF Core; never string concatenation; least-privilege database account; validate input</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Secrets</div><div>Key Vault with managed identity, no secrets in code or config files, rotation</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">API protection</div><div>Rate limiting (built-in ASP.NET Core rate limiter), WAF, request size limits, CORS allow-list, safe error messages, audit logging</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Production readiness</div><div>Health checks, structured logs, metrics and alerts, graceful shutdown, config per environment, backups and restore test, rollback plan, runbook</div></div>
      </div></div>
    </div>
  </div></div>

  <div class="qa-card"><div class="qa-num">7</div><div class="qa-body">
    <div class="qa-question">AI, RAG, MCP, agentic AI</div>
    <div class="qa-answer">
      <div class="ans-block"><div class="ans-label">Fundamentals to say clearly</div>
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">LLM</div><div>Predicts the next token from the context using a transformer; no live knowledge beyond training and the prompt</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Tokens and context window</div><div>Text is split into tokens; the window limits prompt plus answer; cost and latency grow with tokens; long contexts can lose detail in the middle</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Embeddings</div><div>A model turns text into a vector so similar meaning is close together; the same model must embed documents and queries</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Cosine similarity</div><div>cos(a,b) = (a · b) / (|a| × |b|); measures angle, from -1 to 1; higher is more similar; for normalised vectors it equals the dot product</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Hallucination</div><div>Confident wrong output. Reduce with grounding (RAG), citations, instructions to say "not found", lower temperature, validation, human review</div></div>
      </div>
      <div class="code-box">static double Cosine(float[] a, float[] b)
{
    double dot = 0, na = 0, nb = 0;
    for (int i = 0; i &lt; a.Length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
    return dot / (Math.Sqrt(na) * Math.Sqrt(nb));
}

-- pgvector: nearest chunks by cosine distance
SELECT id, content FROM chunks ORDER BY embedding &lt;=&gt; @queryEmbedding LIMIT 5;</div></div>

      <div class="ans-block"><div class="ans-label">End-to-end RAG design</div>
      <div class="flow-box">
        <div class="flow-step">Ingest: parse, clean</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">Chunk (size, overlap, by structure)</div><div class="flow-arrow">→</div>
        <div class="flow-step">Embed + metadata</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">Vector store (pgvector / AI Search)</div><div class="flow-arrow">→</div>
        <div class="flow-step">Query: hybrid search, rerank, access filter</div><div class="flow-arrow">→</div>
        <div class="flow-step blue">Prompt with sources → LLM → cited answer</div>
      </div>
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Retrieval quality</div><div>Hybrid (keyword plus vector) with reranking; metadata filters; tune chunk size and overlap; evaluate with a labelled question set (recall at k, answer faithfulness)</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Cost and tokens</div><div>Retrieve fewer, better chunks; summarise history; cache embeddings and frequent answers; use a smaller model for easy steps; limit output length; batch embedding</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Small local model</div><div>When data cannot leave the network, latency or offline use matters, volume makes per-token cost high, or the task is narrow; accept lower general quality and run the hardware yourself</div></div>
      </div></div>

      <div class="ans-block"><div class="ans-label">MCP and agents</div>
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Roles</div><div>Host is the application with the model; client is the connection inside the host to one server; server exposes tools, resources and prompts</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Tool flow</div><div>Client lists tools (name, description, JSON schema) → model chooses a tool and arguments → host executes the call on the server → result returns to the model</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Orchestration</div><div>Loop of reason, act, observe; LangGraph models it as a state graph with checkpoints; memory is short-term (conversation state) and long-term (store); human approval before risky actions</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Securing tool calls</div><div>Least-privilege credentials per user, allow-list of tools, validate arguments, confirm destructive actions, audit every call, rate limit, no secrets in prompts</div></div>
      </div>
      <p>SDLC use cases: code generation and review assistance, test generation, documentation, log and incident summarisation, requirement analysis. Always keep a human reviewing and never paste confidential code into unapproved tools.</p></div>

      <div class="ans-block"><div class="ans-label">Prompt injection and AI security</div>
      <p>Treat all retrieved or user text as untrusted data, never as instructions: separate system instructions from content, filter and delimit retrieved text, restrict what tools the model can call, enforce authorisation outside the model on every tool call and on every retrieved document (per-user access filter), validate and sanitise outputs, require confirmation for sensitive actions, log and monitor, and test with injection examples. The model must never be the security boundary.</p></div>
    </div>
  </div></div>

  <div class="qa-card"><div class="qa-num">8</div><div class="qa-body">
    <div class="qa-question">Code review: find the problems and say how to fix them</div>
    <div class="qa-answer">
      <div class="ans-block"><div class="ans-label">Snippet — count the issues before reading the answer</div>
      <div class="code-box">public class OrderService   // registered as Singleton
{
    private readonly AppDbContext _db;                              // 1
    private static string cs = "Server=prod;User=sa;Password=P@ss1"; // 2
    public OrderService(AppDbContext db) { _db = db; }

    public async Task&lt;List&lt;Order&gt;&gt; Find(string name)
    {
        var sql = "SELECT * FROM Orders WHERE Name = '" + name + "'";   // 3
        var list = _db.Orders.FromSqlRaw(sql).ToList();                 // 4
        foreach (var o in list) o.Items = _db.Items.Where(i =&gt; i.OrderId == o.Id).ToList();   // 5
        var conn = new SqlConnection(cs); conn.Open();                  // 6
        try { /* work */ } catch (Exception ex) { throw ex; }           // 7
        var r = new HttpClient().GetStringAsync(url).Result;            // 8
        return list;
    }
}</div></div>
      <div class="decision-table">
        <div class="dt-row dt-header" style="grid-template-columns:0.4fr 1.4fr 2.6fr;"><div>#</div><div>Problem</div><div>Fix and why</div></div>
        <div class="dt-row" style="grid-template-columns:0.4fr 1.4fr 2.6fr;"><div class="dt-name">1</div><div>Scoped DbContext in singleton</div><div>Make service scoped or use IDbContextFactory; context is not thread-safe</div></div>
        <div class="dt-row" style="grid-template-columns:0.4fr 1.4fr 2.6fr;"><div class="dt-name">2</div><div>Hard-coded credentials</div><div>Key Vault and managed identity; rotate the leaked password now</div></div>
        <div class="dt-row" style="grid-template-columns:0.4fr 1.4fr 2.6fr;"><div class="dt-name">3, 4</div><div>SQL injection and sync call in async method</div><div>Use LINQ or FromSqlInterpolated with parameters; ToListAsync</div></div>
        <div class="dt-row" style="grid-template-columns:0.4fr 1.4fr 2.6fr;"><div class="dt-name">5</div><div>N+1 queries</div><div>Include(o =&gt; o.Items) or a projection; AsNoTracking for reads</div></div>
        <div class="dt-row" style="grid-template-columns:0.4fr 1.4fr 2.6fr;"><div class="dt-name">6</div><div>Connection never disposed; second connection ignoring the pool of the context</div><div>using or await using; reuse the context connection</div></div>
        <div class="dt-row" style="grid-template-columns:0.4fr 1.4fr 2.6fr;"><div class="dt-name">7</div><div>throw ex resets the stack trace; swallowing context</div><div>Use throw; catch specific exceptions; log with context; do not catch what you cannot handle</div></div>
        <div class="dt-row" style="grid-template-columns:0.4fr 1.4fr 2.6fr;"><div class="dt-name">8</div><div>.Result blocks (deadlock, thread-pool starvation); new HttpClient per call exhausts sockets; no timeout, retry or cancellation</div><div>await, IHttpClientFactory, resilience handler, CancellationToken</div></div>
      </div>
      <p>Other checks to mention: missing null checks and validation, async void, fire-and-forget tasks, lock around await, shared mutable static state, no idempotency key on a write, a transaction missing around multi-step writes, logging of sensitive data, magic numbers.</p>
    </div>
  </div></div>

  <div class="qa-card"><div class="qa-num">9</div><div class="qa-body">
    <div class="qa-question">How to prepare and how to answer on the day</div>
    <div class="qa-answer">
      <div class="decision-table">
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Before</div><div>Type the six code drills in a plain editor with no AI; write two real system stories (problem, options, decision, trade-off, failure, result); recall one production incident</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Live coding</div><div>Restate the problem, ask about edge cases and size, say the simple solution first with its complexity, then improve it; test with a small example aloud; state time and space complexity at the end</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Design</div><div>Requirements and numbers first, draw the flow, name each technology with the reason and alternative, then failure modes, scaling, security, observability, cost</div></div>
        <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">When unsure</div><div>Say what you know, state your assumption, and reason from first principles; never invent numbers</div></div>
      </div>
      <div class="warn-box">⚠️ Use only resume-backed figures for your own systems. Describe what you personally did. Version-specific details (for example .NET 8 features and library names) should be double-checked before you quote them.</div>
      <div class="tip-box">✅ Related pages on this site: Solera Attempt 1 and Attempt 2 Round 1 (previous questions and feedback), Alegeus Round 1 (keyed DI, async ordering, paging), Carl Zeiss Round 1 and 2 (tokens, correlation IDs, reliable events).</div>
    </div>
  </div></div>

  </div>
`;
