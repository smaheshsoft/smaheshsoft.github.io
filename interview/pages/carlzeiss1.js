window.Pages = window.Pages || {};
window.Pages['carlzeiss1'] = `
  <div class="page-header">
    <div class="breadcrumb">Home › <span>Carl Zeiss – Round 1</span></div>
    <h1>🔬 Carl Zeiss — Round 1: Mutual TLS, Certificate Auth, Token Flow through APIM, Top-N SQL and LINQ, Reliable Events, Module Federation, OAuth</h1>
    <p>Mutual TLS · certificate-based service authentication · authentication from client to API gateway (Azure APIM) to API · top 3 per department in SQL and LINQ · recent module and public URL protection · not losing events · module federation · OAuth flows · how APIM and App Service trust a Microsoft token · whether each call hits Entra ID · device integration with a local system</p>
  </div>
  <div class="stats-bar" style="margin-bottom:20px;">
    <div class="stat-box"><div class="num">11</div><div class="label">Questions</div></div>
    <div class="stat-box"><div class="num">7</div><div class="label">Security / Identity</div></div>
    <div class="stat-box"><div class="num">1</div><div class="label">SQL + LINQ</div></div>
    <div class="stat-box"><div class="num">1</div><div class="label">Device / IoT</div></div>
  </div>
  <div class="warn-box" style="margin-bottom:16px;">⚠️ The Patient, Procedure and Department table columns in Q4 are <strong>assumed</strong> because the interviewer did not give a schema — say so, then state the ranking rule you pick. For Q5, describe only what you actually built on the Battery Swapping and Energy Platform; the protections listed there are the standard design to compare against your real setup.</div>
  <div class="qa-list">

    <div class="qa-card">
      <div class="qa-num">Q1</div>
      <div class="qa-body">
        <div class="qa-question">How does mutual TLS (mTLS) communication happen?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — ordinary TLS proves only the server to the client; in mTLS the server also asks the client for a certificate and verifies it, so both sides are authenticated before any application data flows</div>
          <div class="qa-answer">"In normal TLS the client verifies the server's certificate. In mutual TLS the server additionally sends a CertificateRequest, the client presents its own certificate and proves it holds the private key by signing the handshake, and the server validates that certificate against a trusted certificate authority. Once both are verified, they derive session keys and the traffic is encrypted. So the connection itself carries a strong identity for both parties."</div></div>

          <div class="ans-block"><div class="ans-label">The handshake step by step (TLS 1.3 view)</div>
          <div class="flow-box">
            <div class="flow-step">1 ClientHello: versions, ciphers, key share</div><div class="flow-arrow">→</div>
            <div class="flow-step">2 ServerHello + server certificate + CertificateRequest</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">3 Client verifies server certificate</div><div class="flow-arrow">→</div>
            <div class="flow-step">4 Client sends its certificate + CertificateVerify (signature)</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">5 Server validates client certificate</div><div class="flow-arrow">→</div>
            <div class="flow-step">6 Finished both ways → encrypted application data</div>
          </div>
          <p>The proof of possession is the key point: the certificate is public, so the client signs handshake data with its private key, and only the real owner can do that.</p></div>

          <div class="ans-block"><div class="ans-label">What each side checks</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Check</div><div>Detail</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Chain of trust</div><div>The certificate is signed by an issuer in the trust store (root plus intermediates)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Validity</div><div>Not expired and not yet valid is rejected; short lifetimes limit damage</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Revocation</div><div>CRL or OCSP check, or short-lived certificates instead</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Identity match</div><div>Server: name matches the host (SAN). Client: subject, SAN or thumbprint is on the allowed list</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Usage</div><div>Extended key usage allows client authentication or server authentication as needed</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Possession</div><div>The signature over the handshake proves the private key</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Server side in ASP.NET Core (Kestrel)</div>
          <div class="code-box">builder.WebHost.ConfigureKestrel(k =&gt;
{
    k.ConfigureHttpsDefaults(h =&gt;
    {
        h.ClientCertificateMode = ClientCertificateMode.RequireCertificate;   // mTLS
        h.SslProtocols = SslProtocols.Tls12 | SslProtocols.Tls13;
    });
});

builder.Services.AddAuthentication(CertificateAuthenticationDefaults.AuthenticationScheme)
    .AddCertificate(o =&gt;
    {
        o.AllowedCertificateTypes = CertificateTypes.Chained;
        o.RevocationMode = X509RevocationMode.Online;
        o.Events = new CertificateAuthenticationEvents
        {
            OnCertificateValidated = ctx =&gt;
            {
                // authorise the identity: only known callers may pass
                var allowed = ctx.HttpContext.RequestServices
                    .GetRequiredService&lt;IAllowedClients&gt;();
                if (!allowed.Contains(ctx.ClientCertificate.Thumbprint))
                    ctx.Fail("Client certificate is not on the allow list");
                else
                    ctx.Success();
                return Task.CompletedTask;
            }
        };
    });</div></div>

          <div class="ans-block"><div class="ans-label">Client side</div>
          <div class="code-box">var handler = new HttpClientHandler();
handler.ClientCertificates.Add(clientCertificate);   // loaded from Key Vault or the certificate store
var http = new HttpClient(handler) { BaseAddress = new Uri("https://orders.internal") };</div></div>

          <div class="ans-block"><div class="ans-label">Where TLS ends matters</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Terminated at a gateway or load balancer</div><div>The gateway checks the client certificate and forwards the result, for example in a header — the backend must only accept traffic from the gateway, or the header can be forged</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">End to end to the service</div><div>The service itself validates the certificate; simpler trust, more certificates to manage</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Service mesh sidecar</div><div>The sidecar proxies handle mTLS and rotate certificates automatically; the application sees plain traffic on localhost</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "mTLS is TLS with the client authenticated too: the server requests a client certificate, validates its chain, validity, revocation and allowed identity, and checks the client signed the handshake with its private key. I use it for service-to-service trust, with certificates in Key Vault and short lifetimes with automatic rotation."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q2</div>
      <div class="qa-body">
        <div class="qa-question">How does certificate-based authentication between services work?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — every service gets an identity certificate from a trusted internal authority; callers present it during the handshake, the receiver maps the certificate identity to permissions, and certificates are issued, stored, rotated and revoked automatically</div>
          <div class="qa-answer">"Each service has its own certificate issued by a private certificate authority, with the private key kept in a secure store such as Key Vault. When service A calls service B over mTLS, B validates the chain and maps the certificate's subject or SAN to an allowed caller, then applies authorisation for that caller. The hard part is lifecycle: issuing, rotating before expiry, and revoking — so I automate it with short-lived certificates, through a mesh or a certificate manager. Where the platform offers it, I prefer managed identities with tokens, because there is nothing to rotate."</div></div>

          <div class="ans-block"><div class="ans-label">Lifecycle</div>
          <div class="flow-box">
            <div class="flow-step">Private CA (root offline, issuing CA online)</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Issue per-service certificate</div><div class="flow-arrow">→</div>
            <div class="flow-step">Private key in Key Vault or workload memory</div><div class="flow-arrow">→</div>
            <div class="flow-step">Present in mTLS handshake</div><div class="flow-arrow">→</div>
            <div class="flow-step">Auto-rotate before expiry · revoke on compromise</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Options compared</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div>Approach</div><div>How identity is proved</div><div>Trade-off</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Client certificate (mTLS)</div><div>X.509 certificate and private key in the handshake</div><div>Strong; needs a CA and rotation</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Service mesh mTLS</div><div>Sidecars issue and rotate workload certificates</div><div>Automatic and uniform; adds mesh complexity and overhead</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Managed identity + token</div><div>Platform issues an access token for a service identity</div><div>No secrets to manage; Azure-specific</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Client credentials with a certificate</div><div>The app signs a client assertion with its certificate to get a token</div><div>Certificate instead of a shared secret; authorisation via token claims</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">API key or shared secret</div><div>A static value</div><div>Weakest: easy to leak and hard to rotate</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Practical points</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Authentication is not authorisation</div><div>A valid certificate says who the caller is; still check what it may do (allow list, roles, policies)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Key protection</div><div>Private keys in Key Vault or a hardware-backed store; never in the repository or the image</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Rotation without downtime</div><div>Overlap validity, reload certificates without restart, monitor days to expiry and alert</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Revocation</div><div>Short lifetimes are more reliable than CRL or OCSP in practice; keep a block list for emergencies</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">In Azure</div><div>APIM can validate client certificates for inbound calls and present a client certificate to the backend; App Service has a client certificate mode; Kubernetes can use a mesh or cert-manager</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "Each service has its own short-lived certificate from a private CA, kept in Key Vault and rotated automatically; the receiver validates the chain and maps the certificate identity to an allow list or role. Where possible I use managed identities instead, so there is no certificate to manage — and I always separate authentication from authorisation."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q3</div>
      <div class="qa-body">
        <div class="qa-question">How is authentication passed from the client, through the API gateway (Azure APIM), to the API service?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — the client signs in with an identity provider and gets an access token for the API; the gateway validates it, applies policies, and forwards either the same token or a new one to the backend, which validates it again and authorises the action — never trust a request just because it came through the gateway</div>
          <div class="qa-answer">"The client authenticates with Microsoft Entra ID using authorization code with PKCE and receives an access token whose audience is my API. It sends the token as a bearer header to APIM. APIM validates the token — signature, issuer, audience, expiry and scopes — and applies rate limits and other policies. It then forwards the call to the backend, either passing the same token on, or using its managed identity for a gateway-to-backend token. The backend validates the token again, because defence in depth means the service must be safe even if it is reached another way, and then authorises by roles, scopes or permissions."</div></div>

          <div class="ans-block"><div class="ans-label">The path of a request</div>
          <div class="lyr-wrap">
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card hl">Client (SPA or mobile): sign in with Entra ID, authorization code + PKCE, MSAL</div></div></div>
            <div class="lyr-down">Authorization: Bearer access token (audience = API)</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card">APIM: validate-jwt (signature, issuer, audience, expiry, scope/role) · rate limit · optional client certificate · subscription key as a plan control only</div></div></div>
            <div class="lyr-down">Forward the same token, or a gateway-issued token via managed identity</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card hl">API service: validate the token again · authorise (roles, scopes, resource and tenant checks)</div></div></div>
            <div class="lyr-down">On-behalf-of or managed identity for downstream calls</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card">Downstream services, database, Key Vault: identity-based access, no stored secrets</div></div></div>
            <div class="lyr-cap">Each hop verifies; the user identity travels as a token, the service identity as a managed identity or certificate.</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">APIM inbound policy</div>
          <div class="code-box">&lt;inbound&gt;
  &lt;base /&gt;
  &lt;validate-jwt header-name="Authorization" failed-validation-httpcode="401"
                failed-validation-error-message="Unauthorized"&gt;
    &lt;openid-config url="https://login.microsoftonline.com/{tenant-id}/v2.0/.well-known/openid-configuration" /&gt;
    &lt;audiences&gt;&lt;audience&gt;api://{api-client-id}&lt;/audience&gt;&lt;/audiences&gt;
    &lt;issuers&gt;&lt;issuer&gt;https://login.microsoftonline.com/{tenant-id}/v2.0&lt;/issuer&gt;&lt;/issuers&gt;
    &lt;required-claims&gt;
      &lt;claim name="scp" match="any"&gt;&lt;value&gt;orders.read&lt;/value&gt;&lt;/claim&gt;
    &lt;/required-claims&gt;
  &lt;/validate-jwt&gt;
  &lt;rate-limit-by-key calls="100" renewal-period="60"
      counter-key="@(context.Request.Headers.GetValueOrDefault(&quot;Authorization&quot;,&quot;&quot;))" /&gt;
&lt;/inbound&gt;</div>
          <p>Replace the placeholders with your tenant and API application ids. The v2 issuer and the audience must match what the token actually carries.</p></div>

          <div class="ans-block"><div class="ans-label">Backend validation</div>
          <div class="code-box">builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddMicrosoftIdentityWebApi(builder.Configuration.GetSection("AzureAd"));

builder.Services.AddAuthorization(o =&gt;
    o.AddPolicy("OrdersRead", p =&gt; p.RequireScope("orders.read")));

app.MapGet("/orders", () =&gt; Results.Ok()).RequireAuthorization("OrdersRead");</div></div>

          <div class="ans-block"><div class="ans-label">Design choices to state</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Pass the user token on, or replace it?</div><div>Pass it on when the backend needs the user identity; use on-behalf-of for further downstream calls so each service gets a token for its own audience</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Backend reachable only through the gateway</div><div>Private endpoint, network rules or an IP and header restriction, plus the token check, so the gateway cannot be bypassed</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Subscription keys</div><div>Useful to identify a consumer and apply plans, but they are not user authentication</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Audience per API</div><div>A token for one API must be rejected by another (confused deputy protection)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Authorisation lives in the service</div><div>The gateway checks coarse access; the service enforces resource and tenant rules</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "The client gets a token from Entra ID using code flow with PKCE; APIM validates signature, issuer, audience, expiry and scopes and rate-limits; the backend validates again and authorises. Downstream calls use on-behalf-of or managed identity, and the backend is only reachable through the gateway."</div>
          <p>Related: Truevaluelabs Q6 (Entra ID authentication and backend authorisation).</p>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q4</div>
      <div class="qa-body">
        <div class="qa-question">From the Patient, Procedure and Department tables, get the top 3 records overall and the top 3 within each department — write the LINQ and the SQL.</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — state the assumed schema and the ranking rule first; overall top 3 is ORDER BY with TOP or LIMIT; top 3 per department is ROW_NUMBER() OVER (PARTITION BY department ORDER BY ...) filtered to rank 3 or less; in LINQ it is GroupBy then OrderBy then Take(3)</div>
          <div class="qa-answer">"The question does not give columns, so I will assume a schema and say how I rank. I will take the top procedures by cost — and if you meant most-performed procedures, or the busiest patients, only the ranking expression changes. For the overall top 3 I order and take three. For the top 3 within each department I use a window function that numbers rows per department and keep numbers one to three. The same idea in LINQ is group by department, order each group, take three."</div></div>

          <div class="ans-block"><div class="ans-label">Assumed schema (state this out loud)</div>
          <div class="code-box">Department ( DepartmentId PK, Name )
Patient    ( PatientId PK, Name, DepartmentId FK )          -- patient admitted to a department
Procedure  ( ProcedureId PK, PatientId FK, Name, Cost, PerformedOn )</div>
          <p>Ranking rule used below: highest procedure Cost, ties broken by latest PerformedOn. Procedure is a reserved word in some databases, so quote it or use a different table name in practice.</p></div>

          <div class="ans-block"><div class="ans-label">SQL — top 3 overall</div>
          <div class="code-box">-- SQL Server
SELECT TOP (3) p.ProcedureId, p.Name AS ProcedureName, p.Cost, pt.Name AS PatientName, d.Name AS Department
FROM Procedure p
JOIN Patient pt    ON pt.PatientId = p.PatientId
JOIN Department d  ON d.DepartmentId = pt.DepartmentId
ORDER BY p.Cost DESC, p.PerformedOn DESC;

-- PostgreSQL: end the same query with  ORDER BY p.Cost DESC, p.PerformedOn DESC LIMIT 3;</div></div>

          <div class="ans-block"><div class="ans-label">SQL — top 3 within each department</div>
          <div class="code-box">WITH ranked AS (
    SELECT d.DepartmentId, d.Name AS Department,
           p.ProcedureId, p.Name AS ProcedureName, p.Cost, pt.Name AS PatientName,
           ROW_NUMBER() OVER (PARTITION BY d.DepartmentId
                              ORDER BY p.Cost DESC, p.PerformedOn DESC) AS rn
    FROM Procedure p
    JOIN Patient pt   ON pt.PatientId = p.PatientId
    JOIN Department d ON d.DepartmentId = pt.DepartmentId
)
SELECT Department, ProcedureName, PatientName, Cost, rn
FROM ranked
WHERE rn &lt;= 3
ORDER BY Department, rn;</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Function</div><div>Behaviour on ties</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">ROW_NUMBER</div><div>Exactly 3 rows per department; ties are broken arbitrarily unless the ORDER BY is made unique</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">RANK</div><div>Ties share a rank and leave gaps, so more than 3 rows can appear</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">DENSE_RANK</div><div>Ties share a rank with no gaps, so top 3 distinct values may return many rows</div></div>
          </div>
          <p>Ask the interviewer which tie behaviour they want; ROW_NUMBER with a unique tie-breaker is the safe default.</p></div>

          <div class="ans-block"><div class="ans-label">SQL — if "top" means the departments with most procedures</div>
          <div class="code-box">-- top 3 departments overall by number of procedures
SELECT TOP (3) d.Name AS Department, COUNT(*) AS ProcedureCount
FROM Procedure p
JOIN Patient pt   ON pt.PatientId = p.PatientId
JOIN Department d ON d.DepartmentId = pt.DepartmentId
GROUP BY d.Name
ORDER BY ProcedureCount DESC;

-- top 3 patients by number of procedures within each department
WITH counts AS (
    SELECT d.Name AS Department, pt.PatientId, pt.Name AS PatientName, COUNT(*) AS ProcedureCount
    FROM Procedure p
    JOIN Patient pt   ON pt.PatientId = p.PatientId
    JOIN Department d ON d.DepartmentId = pt.DepartmentId
    GROUP BY d.Name, pt.PatientId, pt.Name
), ranked AS (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY Department ORDER BY ProcedureCount DESC) AS rn FROM counts
)
SELECT Department, PatientName, ProcedureCount FROM ranked WHERE rn &lt;= 3;</div></div>

          <div class="ans-block"><div class="ans-label">LINQ — top 3 overall</div>
          <div class="code-box">var topOverall = await db.Procedures
    .OrderByDescending(p =&gt; p.Cost)
    .ThenByDescending(p =&gt; p.PerformedOn)
    .Select(p =&gt; new
    {
        p.ProcedureId,
        ProcedureName = p.Name,
        p.Cost,
        PatientName = p.Patient.Name,
        Department  = p.Patient.Department.Name
    })
    .Take(3)
    .ToListAsync();</div></div>

          <div class="ans-block"><div class="ans-label">LINQ — top 3 per department</div>
          <div class="code-box">// Query syntax friendly version: group by department, order each group, take 3
var topPerDepartment = await db.Procedures
    .GroupBy(p =&gt; new { p.Patient.DepartmentId, DepartmentName = p.Patient.Department.Name })
    .Select(g =&gt; new
    {
        g.Key.DepartmentName,
        Top = g.OrderByDescending(p =&gt; p.Cost)
               .ThenByDescending(p =&gt; p.PerformedOn)
               .Take(3)
               .Select(p =&gt; new { p.Name, p.Cost, PatientName = p.Patient.Name })
               .ToList()
    })
    .ToListAsync();</div>
          <p>Recent EF Core versions translate this group-then-take shape to SQL, but the generated query varies by version and provider — check it with ToQueryString or logging. If it does not translate, load the needed columns first and group in memory, or call the window-function SQL through FromSql with a keyless result type.</p>
          <div class="code-box">// In-memory version, always correct (use only when the row set is small enough to load)
var rows = await db.Procedures
    .Select(p =&gt; new { p.Patient.Department.Name, p.Patient.DepartmentId, ProcedureName = p.Name, p.Cost, p.PerformedOn })
    .ToListAsync();

var result = rows
    .GroupBy(r =&gt; r.DepartmentId)
    .SelectMany(g =&gt; g.OrderByDescending(r =&gt; r.Cost).ThenByDescending(r =&gt; r.PerformedOn).Take(3));</div></div>

          <div class="ans-block"><div class="ans-label">Performance points to add</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Indexes</div><div>An index on Procedure (PatientId, Cost DESC) and on Patient (DepartmentId) supports the join and the ordering</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Do it in the database</div><div>Do not load all rows and rank in memory for large tables</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Apply CROSS APPLY as an alternative</div><div>For few departments, a per-department TOP (3) with CROSS APPLY can use an index seek per department</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "I state the schema and the ranking rule, then overall top 3 is order and take; per department I use ROW_NUMBER partitioned by department and filter to three, and in LINQ I group by department, order each group and take three — checking the generated SQL. I would also mention ties and indexes."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q5</div>
      <div class="qa-body">
        <div class="qa-question">What is the most recent module you have worked on — the Battery Tracking system with a public URL — and how are authentication and authorisation protected?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — describe the module and your role in one minute, then explain defence in depth for a public endpoint: edge protection, token authentication, authorisation in the service, data and network isolation, and monitoring</div>
          <div class="qa-answer">"My recent work is the battery tracking part of the Battery Swapping and Energy Platform: telemetry from batteries and stations arrives through IoT Hub and Event Hub, is processed by Azure Functions and AKS microservices, and stored in PostgreSQL with Redis and Blob storage, with users viewing status and history. The public URL sits behind a gateway and web application firewall. Users sign in through Entra ID and the API validates tokens; permissions are enforced in the service by role and by tenant or ownership; devices use their own identity, not user credentials; and everything is logged and monitored. [Describe exactly what you implemented versus what the team did.]"</div></div>

          <div class="ans-block"><div class="ans-label">What your resume supports</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Platform</div><div>Battery Swapping and Energy Platform, Wissen Technology, December 2024 to present</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Architecture</div><div>IoT Hub, Event Hub, Azure Functions, AKS microservices, PostgreSQL, Redis, Blob; multi-region; 99.99% availability; multi-currency billing</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">AI and tools</div><div>GenAI and RAG on Azure AI Search; MCP-based tool integration</div></div>
          </div>
          <p>Authentication and authorisation specifics (which gateway, which identity provider, which policies) are not on the resume — answer with what your project really uses and use the layers below as a checklist.</p></div>

          <div class="ans-block"><div class="ans-label">Protecting a public URL — layer by layer</div>
          <div class="lyr-wrap">
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card hl">Edge: DNS, DDoS protection, CDN, web application firewall, TLS 1.2+ only, rate limiting and bot rules</div></div></div>
            <div class="lyr-down">HTTPS only</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card">Gateway: token validation, scopes, throttling, request size limits, CORS allow list</div></div></div>
            <div class="lyr-down">Validated identity</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card hl">Services: re-validate token · role and permission checks · tenant and ownership filters · input validation</div></div></div>
            <div class="lyr-down">Managed identity</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card">Data: private endpoints, encryption at rest, secrets in Key Vault, least-privilege database accounts</div></div></div>
            <div class="lyr-cap">Plus audit logging, alerting and regular security testing across all layers.</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Authentication and authorisation — who proves what</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div>Caller</div><div>Authentication</div><div>Authorisation</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Web or mobile user</div><div>Entra ID sign-in (code flow with PKCE), multi-factor and conditional access, short-lived access token</div><div>Roles or permission claims plus a check that this user may see this battery, station or tenant</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Device or station</div><div>Device identity with a certificate or per-device credential in IoT Hub; never user logins</div><div>The device may send only its own telemetry</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Internal service</div><div>Managed identity or mTLS</div><div>Narrow roles per service</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">Partner or external system</div><div>Client credentials with a certificate, or an API subscription</div><div>Scopes limited to the needed endpoints</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Object-level authorisation — the commonly missed layer</div>
          <div class="code-box">// A token proves who the caller is; the query must still limit what they can see
[HttpGet("batteries/{id}")]
[Authorize(Policy = "BatteryRead")]
public async Task&lt;IActionResult&gt; Get(Guid id)
{
    var tenantId = User.GetTenantId();                 // from the validated token, never from the request body
    var battery = await db.Batteries
        .Where(b =&gt; b.Id == id &amp;&amp; b.TenantId == tenantId)   // ownership filter inside the query
        .Select(b =&gt; new BatteryDto(b.Id, b.Status, b.LastSeenAt))
        .FirstOrDefaultAsync();
    return battery is null ? NotFound() : Ok(battery);   // same answer for "missing" and "not yours"
}</div>
          <p>Returning not-found for another tenant's resource avoids leaking that it exists; this addresses broken object-level authorisation, the most common API weakness.</p></div>

          <div class="ans-block"><div class="ans-label">Other protections to mention</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Secrets</div><div>Key Vault with managed identity; no secrets in code or configuration files</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Input and output</div><div>Validation, parameterised queries, response filtering to avoid exposing internal fields</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Tokens</div><div>Short lifetime, refresh handled by the client library, no tokens in URLs or local storage for browser apps where a safer option exists</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Monitoring</div><div>Failed sign-in alerts, unusual access patterns, audit log of who accessed what</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Assurance</div><div>Dependency scanning, container scanning, penetration testing, threat modelling in design</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "The public URL is protected in layers: WAF and rate limits at the edge, token validation at the gateway, re-validation and object-level authorisation in the service, devices with their own identities, private data access through managed identity, and monitoring. [Name which of these you personally built.]"</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q6</div>
      <div class="qa-body">
        <div class="qa-question">In an event-driven architecture, how do you make sure events are not lost?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — protect every hop: the producer must not lose the event between its database commit and the publish (transactional outbox), the broker must keep it durably and replicated, and the consumer must acknowledge only after successful processing, with retries, a dead-letter queue and idempotency — which gives at-least-once delivery with effectively-once results</div>
          <div class="qa-answer">"Events can be lost at three places: before publish, inside the broker, and after delivery. For the producer I write the business change and an outbox row in one database transaction, and a relay publishes it with retries, so a crash never leaves a committed change without an event. The broker is configured for durability — replication, and with Kafka acks=all with idempotent producers; with Service Bus peek-lock. The consumer commits its offset or completes the message only after the work is done, retries with backoff, parks poison messages in a dead-letter queue, and is idempotent so duplicates are harmless. And I monitor lag and dead-letter depth."</div></div>

          <div class="ans-block"><div class="ans-label">Protection at each stage</div>
          <div class="flow-box">
            <div class="flow-step">Producer: state change + outbox row, one transaction</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Relay: publish, retry until broker acknowledges</div><div class="flow-arrow">→</div>
            <div class="flow-step">Broker: replicated, durable, retained</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Consumer: process, then acknowledge</div><div class="flow-arrow">→</div>
            <div class="flow-step">Failures: retry, then dead-letter queue and alert</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Where loss happens and the fix</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.5fr 2fr;"><div>Stage</div><div>Failure</div><div>Protection</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 2fr;"><div class="dt-name">Producer</div><div>Commit succeeds, publish fails or the process crashes</div><div>Transactional outbox, or change data capture from the database log; never publish and save as two independent steps</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 2fr;"><div class="dt-name">Producer to broker</div><div>Network error, no acknowledgement</div><div>Wait for a full acknowledgement (Kafka acks=all, idempotent producer); retry safely</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 2fr;"><div class="dt-name">Broker</div><div>Node failure, retention expiry</div><div>Replication across zones, minimum in-sync replicas, retention longer than the worst outage, geo-replication where needed</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 2fr;"><div class="dt-name">Delivery to consumer</div><div>Consumer crashes after reading</div><div>Acknowledge after processing (Kafka commit after work, Service Bus peek-lock then complete); the message is redelivered</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 2fr;"><div class="dt-name">Processing</div><div>Poison message or a bug blocks the queue</div><div>Bounded retries with backoff, then dead-letter queue with the reason; alert and replay after the fix</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 2fr;"><div class="dt-name">Duplicates</div><div>Redelivery processes the same event twice</div><div>Idempotent consumer: processed-event table or natural idempotency</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 2fr;"><div class="dt-name">Ordering</div><div>Related events processed out of order</div><div>Partition or session by the entity key; version numbers on events</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Outbox and idempotent consumer (C#)</div>
          <div class="code-box">// 1 Producer: business change and event in ONE transaction
await using var tx = await db.Database.BeginTransactionAsync(ct);
order.MarkPaid();
db.Outbox.Add(new OutboxMessage
{
    Id = Guid.NewGuid(), Type = "OrderPaid",
    Payload = JsonSerializer.Serialize(new OrderPaid(order.Id, order.Total)),
    OccurredAt = DateTime.UtcNow
});
await db.SaveChangesAsync(ct);
await tx.CommitAsync(ct);

// 2 Relay: publish unsent rows, mark sent only after the broker confirms
var batch = await db.Outbox.Where(o =&gt; o.SentAt == null).OrderBy(o =&gt; o.OccurredAt).Take(100).ToListAsync(ct);
foreach (var m in batch)
{
    await bus.PublishAsync(m.Type, m.Payload, messageId: m.Id.ToString(), ct);   // retries on failure
    m.SentAt = DateTime.UtcNow;
}
await db.SaveChangesAsync(ct);

// 3 Consumer: skip duplicates, act, then complete the message
public async Task Handle(ServiceBusReceivedMessage msg, ProcessMessageEventArgs args)
{
    var id = msg.MessageId;
    if (await db.Processed.AnyAsync(p =&gt; p.MessageId == id)) { await args.CompleteMessageAsync(msg); return; }

    await using var tx = await db.Database.BeginTransactionAsync();
    await ApplyBusinessChange(msg);                       // the real work
    db.Processed.Add(new ProcessedMessage { MessageId = id });
    await db.SaveChangesAsync();
    await tx.CommitAsync();

    await args.CompleteMessageAsync(msg);                 // acknowledge only after success
}</div>
          <p>If the relay publishes and then crashes before marking the row sent, the event is published again — that is the at-least-once behaviour, which the idempotent consumer absorbs.</p></div>

          <div class="ans-block"><div class="ans-label">Platform settings worth naming</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Azure Service Bus</div><div>Peek-lock receive mode, maximum delivery count then dead-letter queue, duplicate detection with a message id, sessions for ordering, geo-disaster recovery for the namespace</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Azure Event Hubs / Kafka</div><div>Partitions by key, checkpoint or commit offsets after processing, replication and minimum in-sync replicas (Kafka), retention that exceeds outages, consumer groups per subscriber</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Recovery</div><div>Replay from retained events or the outbox, and a runbook for dead-letter handling</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Observability</div><div>Consumer lag, dead-letter depth, outbox backlog age, and a reconciliation job that compares source and target</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "No loss means no gaps at each hop: a transactional outbox before publish, durable replicated brokering, acknowledge-after-processing, bounded retries into a dead-letter queue, and idempotent consumers to absorb duplicates — at-least-once delivery with effectively-once processing, watched through lag and dead-letter alerts."</div>
          <p>Related: Zarthi Round 1, Q5 (event-driven patterns, outbox and inbox) and Solera Attempt 2 (outbox and idempotency).</p>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q7</div>
      <div class="qa-body">
        <div class="qa-question">What is module federation in the front end?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — module federation lets separately built and deployed front-end applications share code at run time: a host loads remote modules from other builds, so teams can release independently (micro front ends) and share libraries without rebuilding the host</div>
          <div class="qa-answer">"Module federation, introduced in Webpack 5, allows one application — the host or shell — to load modules from another independently deployed application — a remote — at run time, through a small remote entry file. Each team builds and deploys its own remote; the shell loads it by URL when needed. Shared dependencies such as Angular or React are declared as shared singletons so the page loads one copy. It enables micro front ends with independent release cycles, at the cost of version coordination and more operational complexity."</div></div>

          <div class="ans-block"><div class="ans-label">How it fits together</div>
          <div class="lyr-wrap">
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card hl">Shell (host): routing, layout, authentication, shared services; loads remotes at run time</div></div></div>
            <div class="lyr-down">Loads remoteEntry.js from each remote's URL (often via a manifest)</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card">Remote A: orders module (own repo, own pipeline)</div><div class="lyr-card">Remote B: devices module</div><div class="lyr-card">Remote C: reports module</div></div></div>
            <div class="lyr-down">Shared singletons negotiated at run time</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card hl">Shared libraries: framework, router, design system, auth library (one version in the page)</div></div></div>
            <div class="lyr-cap">The shell does not know the remote code at build time; it learns it at run time.</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Webpack configuration (host and remote)</div>
          <div class="code-box">// remote: exposes a module
new ModuleFederationPlugin({
  name: "orders",
  filename: "remoteEntry.js",
  exposes: { "./Routes": "./src/app/orders/orders.routes.ts" },
  shared: { "@angular/core": { singleton: true, strictVersion: true, requiredVersion: "auto" } }
});

// host: consumes the remote
new ModuleFederationPlugin({
  remotes: { orders: "orders@https://orders.example.com/remoteEntry.js" },
  shared: { "@angular/core": { singleton: true, strictVersion: true, requiredVersion: "auto" } }
});

// host routing (Angular): lazy-load the remote's routes
{ path: "orders",
  loadChildren: () =&gt; loadRemoteModule({ type: "module", remoteEntry: "https://orders.example.com/remoteEntry.js",
                                         exposedModule: "./Routes" }).then(m =&gt; m.ORDERS_ROUTES) }</div>
          <p>In Angular, the Native Federation or Module Federation helpers from the community and Nx wrap this; the configuration above shows the idea — confirm the options for the version you use.</p></div>

          <div class="ans-block"><div class="ans-label">When it helps and when it does not</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div>Aspect</div><div>Benefit</div><div>Cost or risk</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Independent deployment</div><div>Teams release their area without rebuilding the shell</div><div>Needs contract discipline; a bad remote release can break the page</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Shared libraries</div><div>One framework copy, smaller downloads</div><div>Version mismatches, singleton conflicts; use strict version rules</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Team scaling</div><div>Clear ownership per domain</div><div>Inconsistent look and behaviour without a shared design system</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Performance</div><div>Load only what the route needs</div><div>Extra network calls and waterfalls; cache remote entries</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Operations</div><div>Per-module pipelines</div><div>Version compatibility testing, monitoring, fallback when a remote is down</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Practical rules</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Share authentication once</div><div>The shell owns sign-in and token handling and passes them to remotes through a shared library or service</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Shared design system</div><div>Distribute UI components as a shared package to keep a consistent look</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Fail safely</div><div>If a remote fails to load, show a fallback and keep the shell working</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Contracts</div><div>Treat the exposed module as a versioned interface; avoid sharing state between remotes except through well-defined events or services</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Do you need it?</div><div>For one team and one release cadence a well-structured monolithic front end with lazy-loaded modules is simpler</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "Module federation lets a shell load independently built and deployed front-end modules at run time, sharing libraries as singletons. It suits large organisations with several teams and release cycles; the price is version coordination, so I keep a shared design system, shell-owned authentication and fallbacks — and I use it only when team structure justifies it."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q8</div>
      <div class="qa-body">
        <div class="qa-question">What is the OAuth flow and how does it work?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — OAuth 2.0 is a delegation framework: a user lets a client application access a protected API on their behalf without giving it their password; the client gets a short-lived access token from an authorisation server, and OpenID Connect adds an ID token to prove who signed in</div>
          <div class="qa-answer">"OAuth 2.0 separates four roles: the resource owner (the user), the client (the application), the authorisation server (Microsoft Entra ID) and the resource server (the API). For a web or mobile app I use the authorization code flow with PKCE: the app redirects the user to the identity provider, the user signs in and consents, the provider returns a short-lived code to the app's redirect address, and the app exchanges the code plus the PKCE verifier for an access token — and a refresh token. The app then calls the API with the access token as a bearer token. OAuth is about authorisation; OpenID Connect on top adds the ID token for authentication."</div></div>

          <div class="ans-block"><div class="ans-label">Authorization code flow with PKCE</div>
          <div class="flow-box">
            <div class="flow-step">1 App creates code_verifier, sends code_challenge, redirects to authorise endpoint</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">2 User signs in (MFA) and consents</div><div class="flow-arrow">→</div>
            <div class="flow-step">3 Provider redirects back with an authorisation code</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">4 App sends code + code_verifier to the token endpoint</div><div class="flow-arrow">→</div>
            <div class="flow-step">5 Access token (+ ID token, refresh token) returned</div><div class="flow-arrow">→</div>
            <div class="flow-step">6 App calls the API with Authorization: Bearer token</div>
          </div>
          <p>PKCE stops a stolen authorisation code from being used: only the app that created the verifier can redeem it. It is required for public clients (browser and mobile apps) and recommended for all.</p></div>

          <div class="ans-block"><div class="ans-label">Which flow for which situation</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div>Flow</div><div>Use for</div><div>Notes</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Authorization code + PKCE</div><div>Single-page, mobile and web apps with a signed-in user</div><div>The current recommended choice for user sign-in</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Client credentials</div><div>Service to service with no user</div><div>The app authenticates with a secret or certificate; token carries app roles</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">On-behalf-of</div><div>An API calling another API as the signed-in user</div><div>Exchanges the incoming user token for a downstream token</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Device code</div><div>Devices without a browser or keyboard</div><div>User completes sign-in on another device</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">Implicit and password grants</div><div>Avoid</div><div>Deprecated for security reasons; replaced by code with PKCE</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">The tokens</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Access token</div><div>Proves permission to call an API; short lived (often about an hour); audience is the API; scopes or roles inside; sent as a bearer token</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">ID token</div><div>OpenID Connect: proves who signed in; consumed by the client, not sent to APIs</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Refresh token</div><div>Gets new access tokens without another sign-in; long lived; protect it carefully and rotate it</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Scopes and roles</div><div>Delegated scopes (what the user allowed the app to do) versus app roles (what an application or user role may do)</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Client credentials example (service to service, C#)</div>
          <div class="code-box">var app = ConfidentialClientApplicationBuilder
    .Create(clientId)
    .WithCertificate(clientCertificate)                   // certificate rather than a shared secret
    .WithAuthority("https://login.microsoftonline.com/" + tenantId)
    .Build();

var result = await app.AcquireTokenForClient(new[] { "api://orders-api/.default" }).ExecuteAsync();

var request = new HttpRequestMessage(HttpMethod.Get, "https://orders.example.com/orders");
request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", result.AccessToken);</div></div>

          <div class="ans-block"><div class="ans-label">Security points to mention</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Exact redirect URIs</div><div>Register and match exactly; prevents code interception</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">State and nonce</div><div>State prevents cross-site request forgery on the callback; nonce binds the ID token to the session</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Validate everything in the API</div><div>Signature, issuer, audience, expiry, scope or role — never accept a token only because it is well formed</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Least privilege</div><div>Request only the scopes needed; consent only what is required</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Token storage</div><div>Use the identity library to manage tokens; avoid long-lived tokens in browser storage</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "OAuth 2.0 delegates access with tokens instead of passwords. For apps with a user I use authorization code with PKCE; for services, client credentials with a certificate; for chained APIs, on-behalf-of. OpenID Connect adds identity, and every API validates signature, issuer, audience, expiry and scope."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q9</div>
      <div class="qa-body">
        <div class="qa-question">How do APIM and App Service understand and trust a token created by Microsoft (Entra ID)?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — they do not call Microsoft for each request: the token is a signed JWT, and the receiver downloads Microsoft's public signing keys from the published metadata, verifies the signature locally, then checks issuer, audience, validity time and claims; the keys are cached and refreshed when Microsoft rotates them</div>
          <div class="qa-answer">"The access token is a JSON Web Token signed by Entra ID with its private key. Entra publishes the matching public keys at a JWKS address referenced by the OpenID Connect discovery document for the tenant. APIM's validate-jwt policy, or App Service authentication and the JWT bearer middleware in my code, read that metadata once, cache the keys, and verify the signature locally on every request. Then they check the issuer is my tenant, the audience is my API, the token has not expired, and that the required scopes or roles are present. If the key id in the token is new — because Microsoft rotated keys — the metadata is refreshed."</div></div>

          <div class="ans-block"><div class="ans-label">What happens on each request</div>
          <div class="flow-box">
            <div class="flow-step">1 Read the token: header (alg, kid) · payload (claims) · signature</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">2 Find the public key with that kid from cached JWKS</div><div class="flow-arrow">→</div>
            <div class="flow-step">3 Verify the signature</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">4 Check iss, aud, exp, nbf</div><div class="flow-arrow">→</div>
            <div class="flow-step">5 Check scp or roles, tenant, then authorise</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Where the keys come from</div>
          <div class="code-box">Discovery document (per tenant, v2):
https://login.microsoftonline.com/{tenant-id}/v2.0/.well-known/openid-configuration
   -&gt; issuer: https://login.microsoftonline.com/{tenant-id}/v2.0
   -&gt; jwks_uri: https://login.microsoftonline.com/{tenant-id}/discovery/v2.0/keys

Token claims that matter
   iss  issuer        who created the token (your tenant)
   aud  audience      which API it is for (api://... or the application id)
   exp / nbf          validity window
   scp                delegated scopes (user tokens)
   roles              app roles (application tokens or assigned user roles)
   tid / oid / sub    tenant, object id, subject
   azp / appid        the client application that requested it</div></div>

          <div class="ans-block"><div class="ans-label">The three places it is done</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.8fr 1.6fr;"><div>Layer</div><div>How</div><div>Gives you</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.6fr;"><div class="dt-name">APIM</div><div>validate-jwt policy with openid-config, audience, issuer and required claims</div><div>Reject bad tokens at the edge, before the backend</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.6fr;"><div class="dt-name">App Service authentication (Easy Auth)</div><div>Built-in middleware configured with the Entra provider; validates the token and injects identity headers</div><div>Authentication without code; fine-grained authorisation still in the app</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.6fr;"><div class="dt-name">Application code</div><div>JwtBearer middleware with Microsoft Identity Web</div><div>Full control and defence in depth; policies and resource checks</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Backend configuration</div>
          <div class="code-box">// appsettings.json
"AzureAd": {
  "Instance": "https://login.microsoftonline.com/",
  "TenantId": "{tenant-id}",
  "ClientId": "{api-client-id}",
  "Audience": "api://{api-client-id}"
}

// Program.cs
builder.Services.AddMicrosoftIdentityWebApiAuthentication(builder.Configuration, "AzureAd");
// the library fetches the metadata, caches the signing keys, refreshes on rotation,
// and validates issuer, audience, lifetime and signature</div></div>

          <div class="ans-block"><div class="ans-label">Common problems</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">401 invalid audience</div><div>The token was issued for a different resource; check the requested scope and the audience configuration</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Issuer mismatch</div><div>v1 and v2 tokens have different issuer values; match the token version configured on the API</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Clock skew</div><div>Expiry and not-before checks need a small tolerance</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Key rotation</div><div>Never hard-code a key; always use the metadata so rotation is handled</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Wrong tenant</div><div>For multi-tenant APIs validate the tenant id against an allow list, not only the signature</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Debugging</div><div>Decode the token (header and payload) and compare aud, iss, scp and roles with the policy</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "The token is a JWT signed by Entra ID; APIM and App Service fetch the public keys from the tenant's OpenID Connect metadata, cache them, verify the signature locally, and check issuer, audience, expiry and scopes. No call to Microsoft per request, and key rotation is handled by refreshing the metadata."</div>
          <p>Related: Q3 (token path through APIM) and Truevaluelabs Q6 (Entra ID token validation).</p>
        </div>
      </div>
    </div>


    <div class="qa-card">
      <div class="qa-num">Q10</div>
      <div class="qa-body">
        <div class="qa-question">How does token validation happen at the APIM level and at the App Service level — do both call Microsoft Entra ID on every request?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — no. Neither calls Entra ID per request. The token is a self-contained signed JWT: each layer validates it locally with Microsoft's public signing keys, which it downloads from the tenant's metadata endpoint and caches; Entra ID is contacted only to refresh the metadata or keys (on first use, on a schedule, or when an unknown key id appears), not to check each token</div>
          <div class="qa-answer">"Both APIM and App Service validate the token locally. Entra ID signs the token with a private key and publishes the matching public keys at the JWKS address in the tenant's OpenID Connect metadata. APIM's validate-jwt policy and App Service authentication, or the JWT bearer middleware in my code, fetch that metadata once, cache the keys, and verify the signature in memory on every call, then check issuer, audience, expiry and scopes. So there is no network call to Microsoft per request — which is also why it scales and keeps working during a short Entra outage. The trade-off is that a valid token stays valid until it expires, even if the user was disabled a minute ago."</div></div>

          <div class="ans-block"><div class="ans-label">Per request versus occasionally</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.5fr 1.5fr;"><div>Layer</div><div>On every request (local)</div><div>Occasionally (call to Entra metadata)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.5fr;"><div class="dt-name">APIM validate-jwt</div><div>Verify signature with a cached key, check iss, aud, exp, nbf and required claims</div><div>Load OpenID configuration and keys; the policy caches them and refreshes periodically or on an unknown key id</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.5fr;"><div class="dt-name">App Service authentication</div><div>The built-in module verifies the token and injects identity headers</div><div>Reads the metadata and keys and caches them</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.5fr 1.5fr;"><div class="dt-name">API code (JwtBearer)</div><div>Library validates signature, issuer, audience and lifetime</div><div>Configuration manager downloads metadata once, then refreshes (about daily, and sooner after a validation failure caused by key rotation)</div></div>
          </div>
          <p>The exact refresh intervals are implementation details that vary by product and version — say "cached and refreshed", not a specific number, unless you have checked.</p></div>

          <div class="ans-block"><div class="ans-label">What does call Entra ID</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">The client getting a token</div><div>Sign-in and token requests go to Entra ID; refresh tokens renew access tokens without another sign-in</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Managed identity or client credentials</div><div>Services request their own tokens; libraries cache them until near expiry</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">On-behalf-of</div><div>An API exchanging the user token for a downstream token calls the token endpoint</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Reading user or group details</div><div>Calls to Microsoft Graph when you need more than the token carries</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Token introspection (not used for these JWTs)</div><div>An online check per request is the pattern for opaque tokens in other systems; with Entra JWTs, local validation is the norm</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">The consequence — revocation and freshness</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Issue</div><div>Handling</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Disabled user, still valid token</div><div>Access continues until the token expires (access tokens are short lived); keep lifetimes short; sensitive actions can re-check against the directory or a cache of revoked users</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Continuous access evaluation</div><div>Entra supports it for supported clients and services so critical events (disabled account, password change) can end access sooner than token expiry — confirm current support for your resources</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Key rotation</div><div>Because keys come from metadata, a rotation is picked up automatically; hard-coded keys would break</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Entra outage</div><div>Already-issued tokens still validate; new sign-ins and token refreshes fail; cached keys keep working until they expire from cache</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Two layers, same keys, no double call to Microsoft</div>
          <div class="flow-box">
            <div class="flow-step">Client gets token from Entra ID (once per token lifetime)</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">APIM: local signature + claim checks (keys cached)</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">App Service or API: local signature + claim checks (keys cached)</div><div class="flow-arrow">→</div>
            <div class="flow-step">Authorise: scopes, roles, resource and tenant rules</div>
          </div></div>

          <div class="tip-box">✅ Interview line: "Neither calls Entra ID per request. The JWT is signed; APIM and App Service download the tenant's public keys from the OpenID metadata, cache them, and verify signature, issuer, audience and expiry locally — Entra is contacted only to refresh the keys. The cost of that design is that a valid token lives until expiry, so I keep lifetimes short and add checks for sensitive actions."</div>
          <p>Related: Q3 (token path) and Q9 (where the keys come from).</p>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q11</div>
      <div class="qa-body">
        <div class="qa-question">Device integration — have you worked on device-specific communication, where the device runs its own system locally?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — yes, on the Battery Swapping platform (devices into IoT Hub and Event Hub); the design for a device with a local system is an edge agent next to the device that speaks the device protocol locally, buffers data when offline, authenticates with its own identity, and talks to the cloud over a secure outbound channel using telemetry, commands and desired-state messages, with updates, retries and idempotency designed in</div>
          <div class="qa-answer">"On the Battery Swapping and Energy Platform, devices send telemetry through IoT Hub and Event Hub into Azure Functions and AKS services, and the platform sends commands back. [Say exactly what you built: protocols, device types, who wrote the firmware.] For a device that runs its own software locally, I put an edge component beside it — it talks to the device in its native protocol such as serial, Modbus, OPC UA, Bluetooth or a local HTTP API, normalises the data, stores it locally when the network is down, and forwards it to the cloud over an outbound, encrypted connection with MQTT or AMQP. Every device has its own identity, commands are acknowledged and idempotent, and firmware or configuration updates roll out in stages with rollback."</div></div>

          <div class="ans-block"><div class="ans-label">Architecture — device, edge, cloud</div>
          <div class="lyr-wrap">
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card hl">Device with its own local system: sensors, local software, local storage</div></div></div>
            <div class="lyr-down">Local protocol: serial, USB, Modbus, OPC UA, Bluetooth LE, local HTTP or file API</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card">Edge agent or gateway: protocol adapter · normalise data · local buffer (store and forward) · local rules · command executor · update agent</div></div></div>
            <div class="lyr-down">Outbound TLS: MQTT or AMQP or HTTPS, device identity (X.509 or token)</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card hl">Cloud ingestion: IoT Hub (device registry, twin, direct methods) → Event Hub or stream → processing</div></div></div>
            <div class="lyr-down">Events and commands</div>
            <div class="lyr-box"><div class="lyr-two"><div class="lyr-card">Services: storage, rules and alerts, APIs, dashboards; commands sent back to the device</div></div></div>
            <div class="lyr-cap">The device initiates the connection outward, so no inbound firewall ports open on the device network.</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Protocol choices</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div>Protocol</div><div>Strength</div><div>Typical use</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">MQTT</div><div>Lightweight publish and subscribe, good on unreliable links, quality-of-service levels, last-will message</div><div>Telemetry and commands from constrained devices</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">AMQP</div><div>Reliable messaging, richer features</div><div>Gateways and edge-to-cloud links</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">HTTPS / REST</div><div>Simple, firewall friendly</div><div>Occasional uploads, device-initiated calls</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">WebSocket / gRPC</div><div>Streaming, bidirectional</div><div>Richer, higher-bandwidth devices</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.7fr;"><div class="dt-name">OPC UA, Modbus, serial/USB, BLE</div><div>Local industrial and device buses</div><div>Between the device and the edge agent, not usually over the internet</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Message types between cloud and device</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.8fr 1.6fr;"><div>Type</div><div>Meaning</div><div>IoT Hub feature (Azure)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.6fr;"><div class="dt-name">Telemetry</div><div>Device to cloud, continuous readings and events</div><div>Device-to-cloud messages</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.6fr;"><div class="dt-name">Reported and desired state</div><div>Device reports its state; cloud sets the wanted configuration; the device converges</div><div>Device twin</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.6fr;"><div class="dt-name">Commands</div><div>Cloud asks the device to do something now and get a response</div><div>Direct methods (needs the device online); cloud-to-device messages for queued commands</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.6fr;"><div class="dt-name">Files</div><div>Large uploads such as logs or images</div><div>File upload through Blob storage</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.6fr;"><div class="dt-name">Updates</div><div>Firmware or software rollout</div><div>Device management jobs or an update service</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Edge agent: store and forward with idempotent delivery (C#)</div>
          <div class="code-box">public class EdgeForwarder(IDeviceReader device, ILocalQueue queue, IMqttPublisher cloud)
{
    // 1 read from the local system and persist first, so nothing is lost if the network is down
    public async Task CaptureAsync(CancellationToken ct)
    {
        await foreach (var reading in device.ReadAsync(ct))
        {
            await queue.EnqueueAsync(new Envelope
            {
                MessageId = Guid.NewGuid().ToString(),     // lets the cloud drop duplicates
                DeviceId  = reading.DeviceId,
                Sequence  = reading.Sequence,              // per-device counter for ordering and gap detection
                TimestampUtc = reading.TimestampUtc,       // device time; the cloud also records receive time
                Payload   = reading.Payload
            }, ct);
        }
    }

    // 2 forward when connected; remove only after the cloud acknowledges
    public async Task ForwardAsync(CancellationToken ct)
    {
        while (!ct.IsCancellationRequested)
        {
            var batch = await queue.PeekAsync(100, ct);
            if (batch.Count == 0 || !cloud.IsConnected) { await Task.Delay(TimeSpan.FromSeconds(2), ct); continue; }

            try
            {
                await cloud.PublishAsync(batch, qos: 1, ct);        // at-least-once
                await queue.RemoveAsync(batch, ct);                 // delete only after acknowledgement
            }
            catch (Exception) { await Task.Delay(Backoff.Next(), ct); }   // retry with backoff and jitter
        }
    }
}</div>
          <p>The cloud side deduplicates on message id and uses the sequence to spot gaps and reorder — the same ideas as the outbox and idempotent consumer in Q6.</p></div>

          <div class="ans-block"><div class="ans-label">Design concerns for a device with a local system</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Concern</div><div>Approach</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Identity and onboarding</div><div>A unique identity per device (X.509 certificate or TPM-backed key); a provisioning service such as the Device Provisioning Service so devices register themselves; never a shared credential across devices</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Security</div><div>Outbound-only TLS connections, certificate rotation, secure boot where available, least-privilege command set, signed firmware, no inbound ports</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Offline operation</div><div>Local buffer with a size and retention limit; the device keeps working with local rules when disconnected; backoff and jitter on reconnect to avoid a thundering herd</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Delivery guarantees</div><div>At-least-once with message ids, sequence numbers, acknowledgements and deduplication in the cloud</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Time</div><div>Device clocks drift; record device time and server receive time; synchronise clocks (NTP); order by sequence for the same device</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Commands</div><div>Make them idempotent, time-limited and acknowledged; track status (sent, received, done, failed); reject unsafe commands locally</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Updates</div><div>Staged rollout to a small ring first, health check, automatic rollback to the last good image, version reporting in the twin</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Versioning</div><div>Versioned message schemas so old devices keep working while the platform evolves</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Observability</div><div>Heartbeat, last-seen time, connectivity state, per-device error rates, fleet dashboards, and remote log upload</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Data privacy and regulation</div><div>Minimise and encrypt data, separate personal data; for regulated devices (for example medical) follow the applicable validation and audit rules and keep traceability of software versions</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">What you can truthfully claim (resume-backed)</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Platform</div><div>Battery Swapping and Energy Platform, Wissen Technology, December 2024 to present</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Device path</div><div>IoT Hub, then Event Hub, then Azure Functions and AKS microservices, with PostgreSQL, Redis and Blob storage</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Quality attributes</div><div>Multi-region and a 99.99% availability target</div></div>
          </div>
          <p>Device protocols, edge software, firmware, provisioning and offline handling are not on your resume. Describe only the parts you worked on; present the rest as the design you would use. If the interviewer's device is a specific type (for example medical or imaging equipment), ask what protocol it exposes locally and whether it may connect outward.</p></div>

          <div class="ans-block"><div class="ans-label">Questions to ask back</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Connectivity</div><div>Does the device run on a hospital or factory network, can it open outbound connections, and how often is it offline?</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Interface</div><div>What does the local system expose: a file drop, a database, a REST service, a vendor SDK, or a serial port?</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Data</div><div>What volume and sensitivity, and what are the retention and regulatory rules?</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Control</div><div>Does the cloud only read data, or also send commands and updates?</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "On the Battery Swapping platform, devices feed IoT Hub and Event Hub into our services. For a device with its own local system I use an edge agent next to it: local protocol adapter, store and forward, outbound TLS to the cloud with per-device identity, idempotent commands, staged updates and heartbeat monitoring. [Name exactly what you built.]"</div>
          <p>Related: Q6 (reliable events), Q2 (certificate identity) and Zarthi Round 1, Q5 (event envelope, outbox and inbox).</p>
        </div>
      </div>
    </div>

  </div>
`;
