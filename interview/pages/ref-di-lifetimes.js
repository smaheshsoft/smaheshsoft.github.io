window.Pages['ref-di-lifetimes'] = `
<div class="page-header">
  <div class="breadcrumb">Deep Dive › <span>Dependency Injection &amp; Service Lifetimes</span></div>
  <h1>💉 Dependency Injection &amp; Service Lifetimes</h1>
  <p>Singleton, Scoped and Transient · which can depend on which · captive dependencies · compile-time versus run-time errors · IServiceScopeFactory · background workers · how the container works internally</p>
</div>

<div class="ref-section">
  <div class="ref-title">At A Glance — Priority: High</div>
  <div class="ref-body">
    <div class="principle-grid">
      <div class="principle-card"><div class="principle-icon">1️⃣</div><div class="principle-name">Singleton</div><p>One instance for the whole application lifetime — configuration, caches, stateless helpers.</p></div>
      <div class="principle-card"><div class="principle-icon">🔁</div><div class="principle-name">Scoped</div><p>One instance per scope — in ASP.NET Core, one per HTTP request. DbContext is the classic example.</p></div>
      <div class="principle-card"><div class="principle-icon">🆕</div><div class="principle-name">Transient</div><p>A new instance every time it is requested — lightweight, stateless services.</p></div>
      <div class="principle-card"><div class="principle-icon">⚠️</div><div class="principle-name">The rule</div><p>A service must never live longer than something it depends on — otherwise it holds on to a dependency after that dependency should be gone.</p></div>
    </div>
    <div class="tip-box">✅ Rule of thumb: a dependency's lifetime must be equal to or longer than the lifetime of the service that consumes it. Singleton is the longest, then scoped, then transient.</div>
  </div>
</div>

<div class="ref-section">
  <div class="ref-title">The Three Lifetimes</div>
  <div class="ref-body">
    <div class="decision-table">
      <div class="dt-row dt-header" style="grid-template-columns:0.9fr 1.8fr 1.6fr 1.6fr;"><div>Lifetime</div><div>Description</div><div>Typical use</div><div>Watch out for</div></div>
      <div class="dt-row" style="grid-template-columns:0.9fr 1.8fr 1.6fr 1.6fr;"><div class="dt-name">Singleton</div><div>One instance, created on first use (or at registration if you pass an instance), shared by every request and thread until the application stops</div><div>Configuration, caches, HttpClient factories, stateless services</div><div>Must be thread-safe; must not hold scoped or per-request state</div></div>
      <div class="dt-row" style="grid-template-columns:0.9fr 1.8fr 1.6fr;"><div class="dt-name">Scoped</div><div>One instance per scope; the framework creates a scope for each HTTP request, and you can create your own</div><div>DbContext, unit of work, current-user and tenant context</div><div>Not thread-safe by default; not available outside a scope</div></div>
      <div class="dt-row" style="grid-template-columns:0.9fr 1.8fr 1.6fr;"><div class="dt-name">Transient</div><div>A new instance on every resolution, including every constructor injection</div><div>Lightweight stateless services, validators, mappers</div><div>Disposable transients are tracked by the scope that resolved them and live until that scope ends</div></div>
    </div>
    <div class="code-box">services.AddSingleton&lt;IClock, SystemClock&gt;();           // one for the whole app
services.AddScoped&lt;IOrderRepository, OrderRepository&gt;(); // one per request
services.AddTransient&lt;IPriceCalculator, PriceCalculator&gt;(); // new every time</div>
  </div>
</div>

<div class="ref-section">
  <div class="ref-title">Which Lifetime Can Depend on Which?</div>
  <div class="ref-body">
    <div class="decision-table">
      <div class="dt-row dt-header" style="grid-template-columns:1.1fr 1fr 1fr 1fr;"><div>Consumer depends on →</div><div>Singleton</div><div>Scoped</div><div>Transient</div></div>
      <div class="dt-row" style="grid-template-columns:1.1fr 1fr 1fr 1fr;"><div class="dt-name">Singleton</div><div class="dt-yes">✅ Allowed</div><div class="dt-no">❌ Invalid (captive)</div><div>⚠️ Allowed, but the transient is effectively a singleton</div></div>
      <div class="dt-row" style="grid-template-columns:1.1fr 1fr 1fr 1fr;"><div class="dt-name">Scoped</div><div class="dt-yes">✅ Allowed</div><div class="dt-yes">✅ Allowed (same scope)</div><div class="dt-yes">✅ Allowed</div></div>
      <div class="dt-row" style="grid-template-columns:1.1fr 1fr 1fr 1fr;"><div class="dt-name">Transient</div><div class="dt-yes">✅ Allowed</div><div>⚠️ Allowed inside a scope; invalid if resolved from the root provider</div><div class="dt-yes">✅ Allowed</div></div>
    </div>
    <div class="warn-box">⚠️ Captive dependency: a longer-lived service holds on to a shorter-lived one. The scoped service stops being "per request" and lives as long as the singleton — shared across all requests and threads, after the request that created it has ended.</div>
  </div>
</div>

<div class="ref-section">
  <div class="ref-title">Interview Question — What Happens If a Singleton Depends on a Scoped Service?</div>
  <div class="ref-body">
    <div class="code-box">services.AddSingleton&lt;IOrderService, OrderService&gt;();
services.AddScoped&lt;IOrderRepository, OrderRepository&gt;();

public class OrderService : IOrderService
{
    private readonly IOrderRepository _repo;           // scoped, captured by a singleton
    public OrderService(IOrderRepository repo) { _repo = repo; }
}</div>
    <p><strong>Answer:</strong> This is a lifetime mismatch. The singleton is built once, so it receives one scoped instance and keeps it for the life of the application. The "per request" service now serves every request and thread: state leaks between users, a DbContext is used concurrently (it is not thread-safe) and returns stale tracked data, and the instance is never disposed at the end of a request.</p>
    <p><strong>Fixes:</strong></p>
    <div class="decision-table">
      <div class="dt-row dt-header" style="grid-template-columns:1.2fr 2.4fr;"><div>Fix</div><div>When</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.4fr;"><div class="dt-name">Change the consumer to scoped</div><div>The consumer does not need to be a singleton — the usual and simplest fix</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.4fr;"><div class="dt-name">Create a scope on demand with IServiceScopeFactory</div><div>The consumer must be a singleton (or a background service) but sometimes needs a scoped service</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.4fr;"><div class="dt-name">Use a factory such as IDbContextFactory</div><div>A singleton needs short-lived database contexts</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.4fr;"><div class="dt-name">Pass the data in, not the service</div><div>The singleton only needs values (a tenant id, a user id) — pass them as method arguments</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.4fr;"><div class="dt-name">Make the dependency a singleton</div><div>Only if it really is stateless and thread-safe</div></div>
    </div>
    <div class="code-box">// Singleton that creates a scope for each unit of work
public class OrderService : IOrderService
{
    private readonly IServiceScopeFactory _scopeFactory;
    public OrderService(IServiceScopeFactory scopeFactory) { _scopeFactory = scopeFactory; }

    public async Task ProcessAsync(int orderId)
    {
        using var scope = _scopeFactory.CreateScope();        // new scope = new scoped instances
        var repo = scope.ServiceProvider.GetRequiredService&lt;IOrderRepository&gt;();
        await repo.MarkProcessedAsync(orderId);
    }                                                          // scope disposed here, repo disposed with it
}</div>
  </div>
</div>

<div class="ref-section">
  <div class="ref-title">Compile Time or Run Time? — Where the Error Appears</div>
  <div class="ref-body">
    <div class="tip-box">✅ Short answer: <strong>not at compile time.</strong> The C# compiler knows nothing about the container — registrations are ordinary method calls. The error is a <strong>run-time</strong> exception, and only when scope validation is switched on. Without it, there is no error at all.</div>
    <div class="decision-table">
      <div class="dt-row dt-header" style="grid-template-columns:1.1fr 1.6fr 1.8fr;"><div>Situation</div><div>What happens</div><div>When</div></div>
      <div class="dt-row" style="grid-template-columns:1.1fr 1.6fr 1.8fr;"><div class="dt-name">Build (compile)</div><div>Compiles and builds cleanly</div><div>The compiler cannot see the lifetime mismatch</div></div>
      <div class="dt-row" style="grid-template-columns:1.1fr 1.6fr 1.8fr;"><div class="dt-name">Run, ValidateOnBuild on</div><div>Startup fails with an exception when the provider is built</div><div>Application start — the earliest possible point</div></div>
      <div class="dt-row" style="grid-template-columns:1.1fr 1.6fr 1.8fr;"><div class="dt-name">Run, ValidateScopes on</div><div>InvalidOperationException when the singleton is resolved — the message reads: Cannot consume scoped service 'IOrderRepository' from singleton 'IOrderService'</div><div>The first resolution of the singleton, which may be the first request that needs it</div></div>
      <div class="dt-row" style="grid-template-columns:1.1fr 1.6fr 1.8fr;"><div class="dt-name">Run, validation off (typical Production)</div><div>No error: the scoped instance is silently captured</div><div>Shows up later as wrong data, concurrency errors or leaks</div></div>
    </div>
    <p>The default host builders turn <strong>ValidateScopes</strong> and <strong>ValidateOnBuild</strong> on only in the <strong>Development</strong> environment (verify for your .NET version). That is why a mismatch can pass local testing and surface in Production only if the environment settings differ — and why the safest practice is to force validation on in a test that runs in the pipeline.</p>
    <div class="code-box">// Force validation in every environment (or in tests)
builder.Host.UseDefaultServiceProvider(o =&gt;
{
    o.ValidateScopes  = true;   // catches resolving a scoped service from the root provider or from a singleton
    o.ValidateOnBuild = true;   // checks every registration when the provider is built, at startup
});

// A pipeline test that fails the build if any registration has a lifetime problem
[Fact]
public void Container_is_valid()
{
    using var factory = new WebApplicationFactory&lt;Program&gt;()
        .WithWebHostBuilder(b =&gt; b.UseDefaultServiceProvider(o =&gt;
        {
            o.ValidateScopes = true;
            o.ValidateOnBuild = true;
        }));
    using var client = factory.CreateClient();   // building the host runs the validation
}</div>
    <div class="warn-box">⚠️ ValidateOnBuild is not a guarantee: it cannot see what a factory lambda resolves at run time, nor service-locator calls to GetService inside your own code. Those are caught only when they actually execute, so cover them with integration tests as well.</div>
  </div>
</div>

<div class="ref-section">
  <div class="ref-title">Additional Questions</div>
  <div class="ref-body">
    <div class="decision-table">
      <div class="dt-row dt-header" style="grid-template-columns:1.3fr 2.7fr;"><div>Question</div><div>Answer</div></div>
      <div class="dt-row" style="grid-template-columns:1.3fr 2.7fr;"><div class="dt-name">Can a transient depend on a singleton?</div><div>Yes — a longer-lived dependency is always safe. Each new transient simply receives the same singleton.</div></div>
      <div class="dt-row" style="grid-template-columns:1.3fr 2.7fr;"><div class="dt-name">Can a scoped service depend on a transient?</div><div>Yes. The transient is created when the scoped service is created and, if it is disposable, is disposed when the scope ends. Each consumer gets its own transient instance.</div></div>
      <div class="dt-row" style="grid-template-columns:1.3fr 2.7fr;"><div class="dt-name">Can a transient depend on a scoped service?</div><div>Yes, when the transient is resolved inside a scope — it receives that scope's instance. It is invalid if the transient is resolved from the root provider (for example, captured by a singleton), where there is no scope.</div></div>
      <div class="dt-row" style="grid-template-columns:1.3fr 2.7fr;"><div class="dt-name">What is IServiceScopeFactory?</div><div>A singleton service that creates new scopes. A scope owns its scoped instances and disposes them (and disposable transients it resolved) when the scope is disposed. It is the supported way for long-lived code to use scoped services.</div></div>
      <div class="dt-row" style="grid-template-columns:1.3fr 2.7fr;"><div class="dt-name">What happens to a scoped service in a background worker?</div><div>A BackgroundService or hosted service is registered as a singleton and runs outside any HTTP request, so there is no ambient scope. Injecting a scoped service in its constructor is the captive-dependency bug. Instead, inject IServiceScopeFactory and create a scope for each unit of work (each message, each timer tick).</div></div>
      <div class="dt-row" style="grid-template-columns:1.3fr 2.7fr;"><div class="dt-name">What about a transient that implements IDisposable?</div><div>The container tracks it and disposes it when its scope ends. Resolved from the root provider, it is tracked until the application stops — a memory leak in a long-running service. Create a scope or avoid disposable transients at the root.</div></div>
    </div>
    <div class="code-box">// Background worker: one scope per unit of work
public class OrderWorker : BackgroundService
{
    private readonly IServiceScopeFactory _scopeFactory;
    public OrderWorker(IServiceScopeFactory scopeFactory) { _scopeFactory = scopeFactory; }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            using (var scope = _scopeFactory.CreateScope())
            {
                var handler = scope.ServiceProvider.GetRequiredService&lt;IOrderHandler&gt;();   // scoped
                await handler.RunBatchAsync(stoppingToken);
            }
            await Task.Delay(TimeSpan.FromSeconds(30), stoppingToken);
        }
    }
}</div>
  </div>
</div>

<div class="ref-section">
  <div class="ref-title">How DI Works Internally in ASP.NET Core</div>
  <div class="ref-body">
    <div class="flow-box">
      <div class="flow-step">Register — ServiceCollection of ServiceDescriptor</div><div class="flow-arrow">→</div>
      <div class="flow-step blue">Build — ServiceProvider analyses the descriptors</div><div class="flow-arrow">→</div>
      <div class="flow-step">Resolve — call-site tree walked and compiled</div><div class="flow-arrow">→</div>
      <div class="flow-step">Scope — instances cached and disposed per scope</div>
    </div>
    <div class="decision-table">
      <div class="dt-row dt-header" style="grid-template-columns:1.2fr 2.6fr;"><div>Part</div><div>What it does</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">ServiceDescriptor</div><div>One registration: service type, implementation (type, instance or factory) and lifetime. Registering is just adding descriptors to the list.</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">ServiceProvider</div><div>Built from the collection (BuildServiceProvider). It is the root provider and also the root scope — singletons live here.</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">CallSiteFactory</div><div>For a requested type, picks the constructor (the one it can fully satisfy, preferring the most parameters) and builds a tree of call sites for its dependencies. It also finds the lifetime problems that validation reports.</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Resolver</div><div>Call sites are turned into delegates (compiled expression trees, after the first calls) so repeated resolution is fast rather than reflection-heavy.</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">ServiceProviderEngineScope</div><div>The scope object. It caches scoped instances and keeps a list of disposable instances so it can dispose them when the scope ends.</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Per-request scope</div><div>The hosting pipeline creates a scope for each HTTP request and exposes it as HttpContext.RequestServices; controllers and middleware resolve from it.</div></div>
      <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Other built-in features</div><div>IEnumerable of T (all registrations), open generics (IRepository of T), keyed services (.NET 8), factory registrations, last registration wins for a single parameter.</div></div>
    </div>
    <div class="tip-box">✅ The built-in container is deliberately small. It has no property injection, no convention scanning and no interceptors; libraries such as Scrutor (assembly scanning and decoration) or Autofac fill those gaps when needed.</div>
  </div>
</div>

<div class="ref-section">
  <div class="ref-title">Common Mistakes and How to Spot Them</div>
  <div class="ref-body">
    <div class="decision-table">
      <div class="dt-row dt-header" style="grid-template-columns:1.4fr 2.6fr;"><div>Mistake</div><div>Symptom and fix</div></div>
      <div class="dt-row" style="grid-template-columns:1.4fr 2.6fr;"><div class="dt-name">DbContext captured by a singleton</div><div>Concurrency exceptions, stale data. Use a scoped consumer, IDbContextFactory or a scope per operation.</div></div>
      <div class="dt-row" style="grid-template-columns:1.4fr 2.6fr;"><div class="dt-name">Stateful service registered as singleton</div><div>Data leaks between users. Make it scoped, or remove the state.</div></div>
      <div class="dt-row" style="grid-template-columns:1.4fr 2.6fr;"><div class="dt-name">Service locator (GetService everywhere)</div><div>Hidden dependencies, errors only at run time. Inject what you need through the constructor.</div></div>
      <div class="dt-row" style="grid-template-columns:1.4fr 2.6fr;"><div class="dt-name">new HttpClient per request</div><div>Socket exhaustion. Use IHttpClientFactory (see the pool-starvation page).</div></div>
      <div class="dt-row" style="grid-template-columns:1.4fr 2.6fr;"><div class="dt-name">Scoped service used from a background thread after the request ends</div><div>Object-disposed errors. Create a new scope for the background work.</div></div>
      <div class="dt-row" style="grid-template-columns:1.4fr 2.6fr;"><div class="dt-name">Circular dependency</div><div>Run-time exception when resolving. Break the cycle by introducing an abstraction or moving shared logic out.</div></div>
      <div class="dt-row" style="grid-template-columns:1.4fr 2.6fr;"><div class="dt-name">Validation switched off in Production only</div><div>Lifetime bugs pass local testing. Turn validation on in a pipeline test.</div></div>
    </div>
  </div>
</div>

<div class="ref-section">
  <div class="ref-title">Interview Summary</div>
  <div class="ref-body">
    <div class="tip-box">✅ "There are three lifetimes: singleton once per application, scoped once per request or scope, transient every time. A service must not outlive its dependencies, so a singleton cannot take a scoped service — it would capture it forever and share it across requests and threads. That is not a compile-time error; the container is resolved at run time, so it is an InvalidOperationException when scope validation is on (by default only in Development), and a silent bug when it is off. I enable ValidateScopes and ValidateOnBuild in a pipeline test, and where a singleton or background service needs scoped work I inject IServiceScopeFactory and create a scope per unit of work."</div>
    <p>Related: Aezion Round 1 (DI internals and service communication), AM Tech Round 2 (captive-dependency bug) and ThreadPool &amp; Connection Pool Starvation.</p>
  </div>
</div>
`;
