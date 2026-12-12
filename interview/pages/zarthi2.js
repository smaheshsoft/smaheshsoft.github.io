window.Pages = window.Pages || {};
window.Pages['zarthi2'] = `
  <div class="page-header">
    <div class="breadcrumb">Home › Zarthi › <span>Round 2</span></div>
    <h1>🛒 Zarthi — Round 2: Retail Platform Design Review — Failure-First Thinking, Order Flow, Payments, Cost and Rollback</h1>
    <p>Problem statement · solution proposed · design the system by listing how it breaks · order placement when a service is down · confirm-first order flow · payment provider silence · cost reduction when orders fall 30% · first-store rollback to legacy · deck changes</p>
  </div>
  <div class="stats-bar" style="margin-bottom:20px;">
    <div class="stat-box"><div class="num">9</div><div class="label">Questions</div></div>
    <div class="stat-box"><div class="num">1</div><div class="label">Case Study (deck)</div></div>
  </div>
  <div class="alert" style="margin-bottom:16px;">
    <strong>🎯 The case and the panel's feedback</strong>
    <p><strong>Case:</strong> modernise a retail platform — 500 stores plus e-commerce, peak 2,000 orders per minute, reports within 5 minutes, incremental delivery with a first production rollout in 6 months, legacy that cannot be replaced at once. You presented a deck (problem understanding, architecture, decisions, failure scenarios, roadmap, cost). <strong>Feedback:</strong> (1) think of the ways the system can break, design from that, and show the mitigation steps clearly; (2) what if business drops 30% for non-software reasons — how to cut cost while legacy stays; (3) what if the first store deployment fails and you must switch back; (4) what happens when a service is unavailable at order placement; (5) your order flow returned 202 Accepted at step 2 — that should be the worst case; normally call the services and confirm immediately, so the 202 step moves to step 6; (6) what if the payment provider does not respond.</p>
  </div>
  <div class="warn-box" style="margin-bottom:16px;">⚠️ Figures marked "from your deck" are the proposals and assumptions in your presentation (to validate with the business). Anything labelled illustrative is an example for the method. Do not present either as measured facts.</div>
  <div class="qa-list">

    <div class="qa-card">
      <div class="qa-num">Q1</div>
      <div class="qa-body">
        <div class="qa-question">The problem statement given: "Build a reliable, scalable retail technology platform" — what was asked, and how did you read it?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">The scenario as given</div>
          <p>A retail company runs <strong>500 physical stores and an e-commerce platform</strong>. Its order management, payment processing, inventory and reporting systems have grown independently over several years. It wants to modernise the technology platform and improve operational visibility.</p></div>

          <div class="ans-block"><div class="ans-label">Current business problems</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:0.4fr 2.4fr 2fr;"><div>#</div><div>Problem</div><div>Likely root cause (from your deck)</div></div>
            <div class="dt-row" style="grid-template-columns:0.4fr 2.4fr 2fr;"><div class="dt-name">1</div><div>Orders occasionally fail or appear duplicated during peak sales</div><div>No single owner of order, payment and stock state; no idempotency</div></div>
            <div class="dt-row" style="grid-template-columns:0.4fr 2.4fr 2fr;"><div class="dt-name">2</div><div>Inventory figures differ between stores and the online platform</div><div>Point-to-point, batch integrations; several copies of stock</div></div>
            <div class="dt-row" style="grid-template-columns:0.4fr 2.4fr 2fr;"><div class="dt-name">3</div><div>Management reports are delayed by several hours</div><div>Batch loads from transactional systems</div></div>
            <div class="dt-row" style="grid-template-columns:0.4fr 2.4fr 2fr;"><div class="dt-name">4</div><div>Infrastructure costs rising, main cost drivers unclear</div><div>No cost tags or unit-cost measure</div></div>
            <div class="dt-row" style="grid-template-columns:0.4fr 2.4fr 2fr;"><div class="dt-name">5</div><div>Deployments sometimes cause production incidents</div><div>No canary, automated rollback or safe-release practice</div></div>
            <div class="dt-row" style="grid-template-columns:0.4fr 2.4fr 2fr;"><div class="dt-name">6</div><div>Limited visibility into failures across applications and data pipelines</div><div>No telemetry or correlation id</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Business requirements</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Channels and scale</div><div>Support 500 stores and the e-commerce channel; handle peak traffic of up to 2,000 orders per minute</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Availability</div><div>Keep order processing available during component failures</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Reporting</div><div>Operational and sales reporting available within five minutes</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Security and traceability</div><div>Protect customer and payment-related information; traceability for orders, payments, inventory changes and reporting</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Delivery</div><div>Modernise incrementally, with an initial production rollout in six months</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Cost and simplicity</div><div>Control cloud expenditure and avoid unnecessary architectural complexity</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Constraints</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Legacy</div><div>Existing applications and databases cannot all be replaced immediately; some have limited integration capabilities</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Team</div><div>Mixed experience with cloud-native technologies</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Undefined</div><div>Budget, availability targets, recovery objectives and data-retention requirements are not finalised</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">What the panel asked to see</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Format</div><div>8–12 slides or a Word document; about 20 minutes to present, then 15–20 minutes of technical discussion; diagrams expected, code not required; clearly separate assumptions, proposed decisions and items to validate</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Sections</div><div>Problem understanding · proposed architecture · key design decisions · failure scenarios · implementation roadmap · cost and operations</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">The question</div><div>"How would you translate the business problem into an end-to-end solution architecture and an executable transformation roadmap?" — covering business capabilities and measurable outcomes, application boundaries, order-payment-inventory interactions, API contracts and sync versus async, data ownership and consistency, security and non-functional requirements, transition states, dependencies, delivery phases and acceptance criteria</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">What they judge</div><div>Reasoning and decision-making, not just technology: why this approach, alternatives, what could fail, and how the design changes if constraints change</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">How you read it — symptoms to root causes to targets</div>
          <div class="code-box">Six symptoms -&gt; three root causes:
   1. No single owner of order, payment and stock state
   2. Point-to-point, batch integrations between systems
   3. No telemetry, cost tags or safe releases

So the approach is:  fix ordering first (nothing lost or duplicated), give each piece of data one owner,
let services talk through events, give reporting its own fast path, and make everything observable.

Open questions you raised (to confirm with the customer): budget ceiling, availability and recovery targets,
data retention, peak duration, oversell tolerance, data residency, and the legacy and hosting details.</div></div>

          <div class="tip-box">✅ Interview line: "The problem is not a technology gap; it is missing ownership, contracts and visibility between systems that grew independently. I turned six symptoms into three root causes, then into measurable targets and capabilities, and listed the unknowns — legacy, hosting, budget, availability — as assumptions to validate."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q2</div>
      <div class="qa-body">
        <div class="qa-question">What solution did you propose — the end-to-end architecture and the transformation roadmap you presented?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — fix the order, payment and stock spine first; give every piece of data one owner; connect services through events; give reporting its own five-minute path; coexist with legacy through an anti-corruption layer and move store waves behind flags; deliver in four gated phases and fund each phase when its gate is passed</div>
          <div class="qa-answer">"My recommendation was to approve discovery and foundation now and fund each next phase only when its exit gate is passed. The target is six to eight domain-aligned services — order, inventory, payment, fulfilment and store operations, reporting, integration — each owning its database and talking through APIs for the one synchronous step and events for the rest. Legacy stays behind an anti-corruption layer with change data capture, and a per-store flag decides which system is in charge, so cutover and rollback are both a flag flip. Security, observability and cost tagging start in month one."</div></div>

          <div class="ans-block"><div class="ans-label">Proposed targets (from your deck — proposals to agree with the business)</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.4fr 1fr;"><div>Measure</div><div>Proposed target</div></div>
            <div class="dt-row" style="grid-template-columns:1.4fr 1fr;"><div class="dt-name">Duplicate orders</div><div>under 0.01%</div></div>
            <div class="dt-row" style="grid-template-columns:1.4fr 1fr;"><div class="dt-name">Stock synchronisation</div><div>under 60 seconds</div></div>
            <div class="dt-row" style="grid-template-columns:1.4fr 1fr;"><div class="dt-name">Report freshness</div><div>5 minutes or less</div></div>
            <div class="dt-row" style="grid-template-columns:1.4fr 1fr;"><div class="dt-name">Rollback time</div><div>under 15 minutes</div></div>
            <div class="dt-row" style="grid-template-columns:1.4fr 1fr;"><div class="dt-name">Design burst</div><div>100 orders per second (3 times the stated peak of 2,000 per minute, about 33 per second)</div></div>
            <div class="dt-row" style="grid-template-columns:1.4fr 1fr;"><div class="dt-name">Order availability</div><div>99.95%</div></div>
            <div class="dt-row" style="grid-template-columns:1.4fr 1fr;"><div class="dt-name">Data loss and recovery</div><div>about zero data loss; about 15 minutes to recover (tiered)</div></div>
            <div class="dt-row" style="grid-template-columns:1.4fr 1fr;"><div class="dt-name">Order acceptance latency</div><div>under 500 ms at the 95th percentile</div></div>
          </div>
          <p>Budget, availability, recovery and retention were not finalised, so these are labelled assumptions to validate — say so.</p></div>

          <div class="ans-block"><div class="ans-label">Business capabilities, one owner each</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Order management</div><div>Orders and status</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Payments</div><div>Authorise, capture, refund</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Inventory</div><div>One stock ledger; available-to-promise</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Fulfilment and store operations</div><div>Ship, pick up</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Reporting</div><div>Five-minute views</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Customer and staff access</div><div>Profiles, store roles, single sign-on</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Target architecture</div>
          <div class="lyr-wrap">
            <div class="lyr-box"><div class="lyr-cap">Channels</div><div class="lyr-two"><div class="lyr-card">E-commerce web and app</div><div class="lyr-card">Store point-of-sale plus store connector</div><div class="lyr-card">Marketplaces</div></div></div>
            <div class="lyr-down">↓</div>
            <div class="lyr-box"><div class="lyr-cap">Edge</div><div class="lyr-two"><div class="lyr-card">Traffic manager (region failover)</div><div class="lyr-card">API gateway: firewall, token check, role-based access, rate limit</div></div></div>
            <div class="lyr-down">↓ sync only where an immediate answer is needed</div>
            <div class="lyr-box"><div class="lyr-cap">Core services (database each)</div><div class="lyr-two"><div class="lyr-card hl">Order</div><div class="lyr-card hl">Inventory (available-to-promise)</div><div class="lyr-card hl">Payment orchestrator</div><div class="lyr-card">Fulfilment and store ops</div></div></div>
            <div class="lyr-down">↓ events</div>
            <div class="lyr-box"><div class="lyr-cap">Events and integration</div><div class="lyr-two"><div class="lyr-card">Event streaming platform, schema registry, dead-letter queue</div><div class="lyr-card">Anti-corruption layer plus change data capture to legacy</div></div></div>
            <div class="lyr-down">↓</div>
            <div class="lyr-box"><div class="lyr-cap">Supporting and reporting</div><div class="lyr-two"><div class="lyr-card">Notifications, background jobs, user management</div><div class="lyr-card">Stream processing, analytics store, dashboards within 5 minutes</div></div></div>
            <div class="lyr-down">↓</div>
            <div class="lyr-box"><div class="lyr-cap">Cross-cutting</div><div class="lyr-two"><div class="lyr-card">Logging, metrics, tracing with one correlation id</div><div class="lyr-card">Secrets and keys, deployments with canary, cost tags, audit log</div><div class="lyr-card">Region 2 warm standby: replicated data, mirrored events, fail over in 15 minutes</div></div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Slide 4 as presented — target architecture</div>
          <a href="images/zarthi/slide4.png" data-lightbox><img src="images/zarthi/slide4.png" alt="Target architecture slide" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a>
          <p style="font-size:12px;color:var(--muted);margin-top:6px;">Click the image to enlarge; press Esc to close.</p></div>

          <div class="ans-block"><div class="ans-label">Order, payment and inventory interaction</div>
          <p>Contract: POST /orders with an Idempotency-Key. Normal path: save the order pending with its outbox row, reserve stock, authorise payment, mark confirmed and return the confirmed order; degraded path: 202 Accepted with an order id and a status link while the saga finishes. Events: OrderAccepted, StockReserved, PaymentAuthorised, OrderConfirmed or OrderCancelled. Failure: release stock and void the authorisation. The 202-first version in your original deck was revised after the panel's feedback — see Q5.</p></div>

          <div class="ans-block"><div class="ans-label">Data ownership and consistency</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Order, payment, stock</div><div>Each service owns its transactional database (strong consistency inside the service)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Reporting</div><div>Read models in an analytics store, built from events</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Legacy</div><div>Translated through the anti-corruption layer; not the master</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Failure-handling patterns</div><div>Idempotency key, outbox and inbox, saga compensation, atomic conditional stock reservation, replay and dead-letter queue, reconciliation</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Key decisions — chosen, rejected, price paid</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:0.9fr 1.5fr 1.4fr 1.2fr;"><div>Decision</div><div>Chosen</div><div>Rejected</div><div>Price</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.5fr 1.4fr 1.2fr;"><div class="dt-name">Style</div><div>Domain-aligned microservices (6–8)</div><div>30-plus fine-grained services; a monolith rewrite</div><div>More operations than a monolith</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.5fr 1.4fr 1.2fr;"><div class="dt-name">Messaging</div><div>Broker for commands, stream for analytics</div><div>Synchronous call chains; an enterprise service bus</div><div>Schema upkeep</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.5fr 1.4fr 1.2fr;"><div class="dt-name">Legacy</div><div>Strangler with change data capture</div><div>Replace all; leave as is</div><div>Dual running</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.5fr 1.4fr 1.2fr;"><div class="dt-name">Consistency</div><div>Saga plus idempotency</div><div>Two-phase commit; blind retries</div><div>Compensation code</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.5fr 1.4fr 1.2fr;"><div class="dt-name">Payments</div><div>Tokens only; never log card numbers</div><div>Own card vault; storing card numbers</div><div>Provider dependency</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.5fr 1.4fr 1.2fr;"><div class="dt-name">Data</div><div>Database per domain; cache if measured</div><div>Shared database; NoSQL for everything</div><div>More databases</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.5fr 1.4fr 1.2fr;"><div class="dt-name">Reporting</div><div>Stream to a warehouse</div><div>Faster batch loads; querying the live database</div><div>An extra pipeline</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.5fr 1.4fr 1.2fr;"><div class="dt-name">Compute</div><div>Managed containers first</div><div>Full orchestrator on day one; virtual machines</div><div>Less control</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.5fr 1.4fr 1.2fr;"><div class="dt-name">Cloud</div><div>Provider chosen in month 1; portable parts</div><div>Self-run streaming; multi-cloud now</div><div>Some lock-in</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Legacy and new, side by side — who decides</div>
          <div class="flow-box">
            <div class="flow-step">Step 1 Shadow (months 2–3): legacy decides; new platform gets a copy and results are compared</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Step 2 Parallel run (month 4, pilot stores): new decides and writes back to legacy</div><div class="flow-arrow">→</div>
            <div class="flow-step">Step 3 Cutover waves (months 5–6+): per-store flag; rollback is flipping it back; legacy read-only, then off after a clean month-end</div>
          </div>
          <p>Rule: only one system writes any business fact at a time. Data migration is staged: map and clean, bulk-load master and open data, change data capture with hourly reconciliation, final top-up at close, archive old history for the retention period.</p></div>

          <div class="ans-block"><div class="ans-label">Slide 5 as presented — legacy and new side by side (who decides at each step)</div>
          <a href="images/zarthi/slide5.png" data-lightbox><img src="images/zarthi/slide5.png" alt="Legacy and new side by side slide" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a>
          <p style="font-size:12px;color:var(--muted);margin-top:6px;">Click the image to enlarge; press Esc to close.</p></div>

          <div class="ans-block"><div class="ans-label">Slide 7 as presented — data ownership and failure-handling patterns</div>
          <a href="images/zarthi/slide7.png" data-lightbox><img src="images/zarthi/slide7.png" alt="Data ownership slide" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a>
          <p style="font-size:12px;color:var(--muted);margin-top:6px;">Click the image to enlarge; press Esc to close.</p></div>

          <div class="ans-block"><div class="ans-label">Failure handling, security and recovery</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Failure scenarios</div><div>Traffic surge, payment provider down, last unit across channels, event bus down, inventory down, store offline, bad release, legacy lag, poison message, region failure — each with containment and recovery (detailed in Q3 and Q4)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Security</div><div>Edge firewall and rate limits; single sign-on and role-based access; secrets in a vault; tokenised card data, encryption, no card numbers in logs; immutable audit log</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Disaster recovery (to validate)</div><div>Tier 1 (order, payment, stock): zone standby plus warm second region, recover in about 15 minutes. Tier 2 (fulfilment, operational read models): rebuild from events. Tier 3 (reporting): replay the event lake. Quarterly restore drill</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Six-month roadmap — four phases with exit gates</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.8fr 1.5fr;"><div>Phase</div><div>Deliver</div><div>Exit gate</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.5fr;"><div class="dt-name">Month 1 Discover and foundations</div><div>Legacy and hosting assessment, provider and design decisions, landing zone, pipelines, monitoring</div><div>Decisions signed off</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.5fr;"><div class="dt-name">Months 2–3 Build and shadow</div><div>Order, inventory and payment services, event platform, outbox and saga, data cleaning, bulk load and live sync; compare with legacy</div><div>Results match legacy, zero duplicates</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.5fr;"><div class="dt-name">Month 4 Parallel run</div><div>10–25 pilot stores, write-back to legacy, five-minute dashboards, rollback rehearsed</div><div>Pilot signed off</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.5fr;"><div class="dt-name">Months 5–6 Cutover waves</div><div>Store waves by region with hypercare, final data top-up per wave, load test and recovery drill</div><div>Legacy read-only; off after month-end</div></div>
          </div>
          <p>Priorities: P0 foundations, P1 make the order path safe, P2 reconciliation and reports, P3 scale and cost. Security, cost tags and observability from month 1. Mixed-skill team: experienced engineers pair for the first three months, managed services, training. Dependencies: a business owner per domain, legacy and payment provider access, test data, pilot stores, point-of-sale team capacity.</p></div>

          <div class="ans-block"><div class="ans-label">Cost and operations</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Cost drivers and controls</div><div>Compute autoscale and right-size; databases sized from measured load; managed event platform with retention by topic; hot 30 days then cold archive; monitoring sampling; warm standby kept scaled down; retire legacy wave by wave to shorten double running</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Unit measure</div><div>Cost per order reviewed weekly by domain and channel (deck target: down about 20% by month 9 — a proposal to validate)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Operations</div><div>On-call, runbooks, quarterly recovery drills, domain owners</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">If the constraints change (from your deck)</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Budget halves</div><div>Cold standby, fewer services</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">99.99% availability</div><div>Active-active regions, two payment providers</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Tighter recovery</div><div>Synchronous replication, more drills</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Strict stock accuracy</div><div>Central reservation</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Weak legacy interfaces</div><div>Files plus reconciliation</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Tighter regulation</div><div>Isolate payment and personal data</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">All 12 slides of the deck as presented (click to enlarge, Esc to close)</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;">
            <figure style="margin:0;"><a href="images/zarthi/slide1.png" data-lightbox><img src="images/zarthi/slide1.png" alt="Slide 1: Title and recommendation" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">1. Title and recommendation</figcaption></figure>
            <figure style="margin:0;"><a href="images/zarthi/slide2.png" data-lightbox><img src="images/zarthi/slide2.png" alt="Slide 2: Problem understanding" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">2. Problem understanding</figcaption></figure>
            <figure style="margin:0;"><a href="images/zarthi/slide3.png" data-lightbox><img src="images/zarthi/slide3.png" alt="Slide 3: Legacy and hosting assumptions" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">3. Legacy and hosting assumptions</figcaption></figure>
            <figure style="margin:0;"><a href="images/zarthi/slide4.png" data-lightbox><img src="images/zarthi/slide4.png" alt="Slide 4: Target architecture" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">4. Target architecture</figcaption></figure>
            <figure style="margin:0;"><a href="images/zarthi/slide5.png" data-lightbox><img src="images/zarthi/slide5.png" alt="Slide 5: Legacy and new side by side" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">5. Legacy and new side by side</figcaption></figure>
            <figure style="margin:0;"><a href="images/zarthi/slide6.png" data-lightbox><img src="images/zarthi/slide6.png" alt="Slide 6: Order flow (202-first)" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">6. Order flow (202-first)</figcaption></figure>
            <figure style="margin:0;"><a href="images/zarthi/slide7.png" data-lightbox><img src="images/zarthi/slide7.png" alt="Slide 7: Data ownership and failure patterns" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">7. Data ownership and failure patterns</figcaption></figure>
            <figure style="margin:0;"><a href="images/zarthi/slide8.png" data-lightbox><img src="images/zarthi/slide8.png" alt="Slide 8: Key design decisions" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">8. Key design decisions</figcaption></figure>
            <figure style="margin:0;"><a href="images/zarthi/slide9.png" data-lightbox><img src="images/zarthi/slide9.png" alt="Slide 9: Failure scenarios" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">9. Failure scenarios</figcaption></figure>
            <figure style="margin:0;"><a href="images/zarthi/slide10.png" data-lightbox><img src="images/zarthi/slide10.png" alt="Slide 10: Security, DR and observability" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">10. Security, DR and observability</figcaption></figure>
            <figure style="margin:0;"><a href="images/zarthi/slide11.png" data-lightbox><img src="images/zarthi/slide11.png" alt="Slide 11: Six-month roadmap" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">11. Six-month roadmap</figcaption></figure>
            <figure style="margin:0;"><a href="images/zarthi/slide12.png" data-lightbox><img src="images/zarthi/slide12.png" alt="Slide 12: Cost and operations" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a><figcaption style="font-size:11px;color:var(--muted);margin-top:4px;">12. Cost and operations</figcaption></figure>
          </div></div>

          <div class="tip-box">✅ Interview line: "Fix ordering first, give each piece of data one owner, connect services with events, give reporting its own fast path, and coexist with legacy through an anti-corruption layer with a per-store flag. Four gated phases over six months, security and observability from month one, and I would fund each phase only when its gate is passed."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q3</div>
      <div class="qa-body">
        <div class="qa-question">Feedback: "Think about the possible ways the system can break, design the system from that, and show clearly how you mitigate — step by step." How do you do failure-first design?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — list every dependency on the critical path, ask "what if it is slow, down, wrong, duplicated or late?", and give each failure a detection, an immediate containment, a customer-facing behaviour and a recovery step; the architecture is then the set of mechanisms those answers demand</div>
          <div class="qa-answer">"I treat failure as the starting point. For the order journey I walk each hop — gateway, order service, stock, payment, event bus, notifications, identity, legacy — and for each I ask five failure types: down, slow, wrong answer, duplicate, and late or out of order. For every cell I write what detects it, how it is contained, what the customer sees, and how the system recovers. The patterns in the design — idempotency, outbox, saga, circuit breaker, reconciliation — are then justified by the failure they answer, not added by habit."</div></div>

          <div class="ans-block"><div class="ans-label">The method — five steps</div>
          <div class="code-box">1  MAP       draw the critical path of the key journey (place an order), every hop and dependency
2  BREAK     for each hop: down, slow, wrong, duplicate, late/out-of-order
3  ANSWER    for each break: Detect, Contain, Customer experience, Recover
4  PATTERN   choose the mechanism that answers it (and drop mechanisms nothing needs)
5  PROVE     a test or drill for each (failure injection, replay, DR exercise) with an acceptance criterion</div></div>

          <div class="ans-block"><div class="ans-label">Failure-mode table for the order journey (the way to show it on one slide)</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.1fr 1.2fr 1.5fr 1.3fr 1.3fr;"><div>What breaks</div><div>Detect</div><div>Contain (step by step)</div><div>Customer sees</div><div>Recover</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.2fr 1.5fr 1.3fr 1.3fr;"><div class="dt-name">Order service or its database</div><div>Health probe, error rate</div><div>1 Gateway routes to healthy instances or zone. 2 Database fails over to the zone standby. 3 Clients retry with the same idempotency key.</div><div>Short delay, then success</div><div>Failover; no duplicate because of the key</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.2fr 1.5fr 1.3fr 1.3fr;"><div class="dt-name">Inventory unavailable</div><div>Timeout, circuit open</div><div>1 Stop calling it (breaker). 2 Apply the agreed policy: reject, or accept with a safety buffer. 3 Mark order pending stock.</div><div>"Checking availability" or a clear rejection</div><div>Reserve when it returns; reconcile oversells</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.2fr 1.5fr 1.3fr 1.3fr;"><div class="dt-name">Payment provider slow or silent</div><div>Timeout, no callback</div><div>1 Do not assume failure. 2 Query status by the payment reference. 3 Hold stock a little longer. 4 Open breaker if many fail.</div><div>"Confirming your payment"</div><div>Status query or webhook decides; void or capture; reconcile (Q6)</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.2fr 1.5fr 1.3fr 1.3fr;"><div class="dt-name">Event bus down</div><div>Publish failures, outbox backlog</div><div>1 Business data and outbox row already committed. 2 Relay keeps retrying.</div><div>Nothing — orders still accepted</div><div>Relay drains; consumers dedupe</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.2fr 1.5fr 1.3fr 1.3fr;"><div class="dt-name">Duplicate request or event</div><div>Same key or event id</div><div>1 Idempotency key returns the original result. 2 Inbox table ignores repeated event ids.</div><div>One order, one charge</div><div>None needed</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.2fr 1.5fr 1.3fr 1.3fr;"><div class="dt-name">Late or out-of-order event</div><div>Version gap</div><div>1 Version numbers on aggregates. 2 Ignore stale versions. 3 Partition by order id.</div><div>Nothing</div><div>Replay from the stream</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.2fr 1.5fr 1.3fr 1.3fr;"><div class="dt-name">Two channels, last unit</div><div>Conditional update fails</div><div>1 Atomic conditional reserve on the stock ledger. 2 Loser receives a clear rejection.</div><div>"Out of stock" for one buyer</div><div>Suggest another store or restock date</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.2fr 1.5fr 1.3fr 1.3fr;"><div class="dt-name">Store offline</div><div>Heartbeat lost</div><div>1 Store connector queues sales locally with sequence numbers. 2 Store keeps selling.</div><div>Normal in store</div><div>Replay on reconnect; reconcile stock</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.2fr 1.5fr 1.3fr 1.3fr;"><div class="dt-name">Bad release</div><div>Canary error rate</div><div>1 Canary at 5%. 2 Automatic rollback on thresholds.</div><div>Few affected</div><div>Rollback inside the target time (from your deck: under 15 minutes)</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.2fr 1.5fr 1.3fr 1.3fr;"><div class="dt-name">Legacy lag or outage</div><div>Capture offset lag</div><div>1 Alert on lag. 2 New platform keeps working on its own data. 3 Write-back queued.</div><div>Nothing for orders</div><div>Replay from the saved offset; reconcile</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Slide 9 as presented — failure scenarios (to be reworked into the detect, contain, recover table above)</div>
          <a href="images/zarthi/slide9.png" data-lightbox><img src="images/zarthi/slide9.png" alt="Failure scenarios slide" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a>
          <p style="font-size:12px;color:var(--muted);margin-top:6px;">Click the image to enlarge; press Esc to close.</p></div>

          <div class="ans-block"><div class="ans-label">How to present it — the order of words</div>
          <p>For every row say it in this order: <strong>what breaks → how I notice → the first thing the system does automatically → what the customer sees → how it heals → how I prove it with a drill</strong>. The panel asked for steps shown clearly; numbered steps inside the Contain column are exactly that.</p></div>

          <div class="tip-box">✅ Interview line: "I design from failure. For each hop on the order path I ask down, slow, wrong, duplicate, late — then write detect, contain, customer experience and recover. Every pattern in my design exists because a row in that table needs it, and every row has a drill as its acceptance test."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q4</div>
      <div class="qa-body">
        <div class="qa-question">On order placement, if any service fails or is not available, how is it handled?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — classify each dependency as critical (cannot confirm without it) or non-critical (can be done later); for critical ones use timeout, retry, circuit breaker and a defined fallback or clear rejection; for non-critical ones decouple through events so order taking never depends on them</div>
          <div class="qa-answer">"I decide per dependency what the business wants when it is down. Stock and payment are critical — an order cannot be confirmed without them — so I protect them with timeouts, bounded retries, a circuit breaker and a fallback: accept as pending when that is safe, or reject clearly. Notifications, reporting, fulfilment hand-off and analytics are non-critical; they listen to events, so if they are down the order is unaffected and they catch up later. Whatever happens, the customer is never charged twice and never left without a status, and any partial work is undone by compensation."</div></div>

          <div class="ans-block"><div class="ans-label">Behaviour per dependency</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div>Service</div><div>Class</div><div>Behaviour when unavailable</div><div>Customer sees</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div class="dt-name">API gateway or edge</div><div>Critical</div><div>Multiple instances and zones; traffic manager moves to region 2 on regional failure</div><div>Brief retry</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div class="dt-name">Identity provider</div><div>Critical for new sign-in</div><div>Valid tokens still accepted (signature checked locally); guest checkout if allowed; staff devices use cached roles for a short period</div><div>Existing sessions continue</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div class="dt-name">Order service and database</div><div>Critical</div><div>Zone failover; if the order cannot be saved, return an error and ask the client to retry with the same idempotency key — never a lost order</div><div>Retry message</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div class="dt-name">Inventory service</div><div>Critical</div><div>Cached availability used only to show, never to promise; reserve after recovery. Policy decision: reject, or accept with a safety buffer and reconcile oversell</div><div>Pending stock check, or rejection</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div class="dt-name">Payment orchestrator or provider</div><div>Critical</div><div>Query status before any retry; second provider only if the availability target justifies the cost; order stays pending (Q6)</div><div>Confirming payment</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div class="dt-name">Event bus</div><div>Supporting</div><div>Outbox keeps events in the order database; relay retries</div><div>Nothing</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div class="dt-name">Cache</div><div>Optional</div><div>Fall back to the database with a breaker to protect it; never the source of truth for stock reservation</div><div>Slower pages</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div class="dt-name">Fulfilment and store ops</div><div>Non-critical at order time</div><div>Consumes OrderConfirmed later; backlog is processed on recovery</div><div>Status updates delayed</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div class="dt-name">Notifications</div><div>Non-critical</div><div>Listens to events; retries; sent log; failure never blocks an order</div><div>Email or SMS late</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div class="dt-name">Reporting</div><div>Non-critical</div><div>Separate path; replay from the event lake</div><div>Dashboard delay</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 0.9fr 1.7fr 1.2fr;"><div class="dt-name">Legacy systems</div><div>Non-critical for new orders</div><div>Written through the anti-corruption layer; queued and replayed</div><div>Nothing</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Compensation when a step fails after earlier steps succeeded</div>
          <div class="flow-box">
            <div class="flow-step">Stock reserved</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Payment fails or times out for good</div><div class="flow-arrow">→</div>
            <div class="flow-step">Release the reservation</div><div class="flow-arrow">→</div>
            <div class="flow-step">Mark the order cancelled; tell the customer</div>
          </div>
          <div class="flow-box">
            <div class="flow-step">Payment authorised</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Stock reservation fails</div><div class="flow-arrow">→</div>
            <div class="flow-step">Void the authorisation (no capture yet)</div><div class="flow-arrow">→</div>
            <div class="flow-step">Cancel; tell the customer</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Resilience settings that make it work</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Timeouts everywhere</div><div>Every call has a deadline shorter than the caller's own; no unbounded waits</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Bounded retries</div><div>Exponential backoff with jitter, only for idempotent or keyed operations</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Circuit breaker</div><div>Stops hammering a failing dependency and gives it room to recover</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Bulkheads</div><div>Separate thread or connection pools per dependency so one slow service cannot exhaust the order service</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Load shedding</div><div>At extreme load reject low-priority work first and keep checkout alive</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">A visible order state</div><div>The order always has a status the customer can read, so "unknown" never shows</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "For each dependency I ask whether the order can be confirmed without it. Stock and payment are critical, so they get timeouts, breakers and a defined fallback or rejection; everything else is event-driven and cannot block an order. Partial work is compensated, retries are keyed so nothing is duplicated, and the customer always sees an order status."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q5</div>
      <div class="qa-body">
        <div class="qa-question">Feedback: you showed 202 Accepted at step 2, but that should be the worst case. Normally we call all the services and return a confirmed response immediately — the 202 step should be step 6. How do you redesign the order flow?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — confirm-first with a time budget: save the order as pending, run stock reservation and payment authorisation inside the request, and return the confirmed order if they finish within the budget; only if a dependency is slow or down, fall back to 202 Accepted and finish asynchronously</div>
          <div class="qa-answer">"The panel is right that in the normal case the customer wants an answer, not a promise. So I make the synchronous path the default: the order service saves the order and an outbox row in one transaction, then calls stock and payment within a strict time budget and returns 201 Created with the order confirmed. 202 Accepted becomes the degraded path — used when the budget is exceeded or a dependency is unavailable — and the work continues in the background through the same saga, so the order is never lost. It is one flow with one fallback, not two designs."</div></div>

          <div class="ans-block"><div class="ans-label">Original slide 6 as presented — 202-first order flow (before the panel feedback)</div>
          <a href="images/zarthi/slide6.png" data-lightbox><img src="images/zarthi/slide6.png" alt="Original order flow slide" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a>
          <p style="font-size:12px;color:var(--muted);margin-top:6px;">This is the version the panel challenged. The revised confirm-first flow is below.</p></div>

          <div class="ans-block"><div class="ans-label">Why change it — the trade-off the panel is pointing at</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.1fr 1.6fr 1.6fr;"><div>Aspect</div><div>202-first (your deck)</div><div>Confirm-first with 202 fallback</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.6fr 1.6fr;"><div class="dt-name">Customer experience</div><div>Always "we received it", then wait for status</div><div>Instant confirmation in the normal case</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.6fr 1.6fr;"><div class="dt-name">Availability</div><div>Highest: accepting needs only the order service</div><div>Same, because the fallback is the 202 path</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.6fr 1.6fr;"><div class="dt-name">Latency</div><div>Very low to accept</div><div>Bounded by the time budget (stock plus payment)</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.6fr 1.6fr;"><div class="dt-name">Complexity</div><div>One path</div><div>One path plus a deadline and a fallback decision</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 1.6fr 1.6fr;"><div class="dt-name">Coupling in the happy path</div><div>Low</div><div>Order depends on stock and payment latency within the budget</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">The redesigned flow — step numbers matter here</div>
          <div class="flow-box">
            <div class="flow-step">1 POST /orders + Idempotency-Key</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">2 Save order PENDING + outbox row (one transaction)</div><div class="flow-arrow">→</div>
            <div class="flow-step">3 Reserve stock (time-bound id)</div>
          </div>
          <div class="flow-box">
            <div class="flow-step">4 Authorise payment (token; query on timeout)</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">5 Mark CONFIRMED + publish OrderConfirmed</div><div class="flow-arrow">→</div>
            <div class="flow-step">6 Return 201 Created, status CONFIRMED + orderId</div>
          </div>
          <div class="flow-box">
            <div class="flow-step">Degraded path — if step 3 or 4 exceeds the budget or a dependency is down:</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">6' Return 202 Accepted + orderId + status link</div><div class="flow-arrow">→</div>
            <div class="flow-step">Saga continues in the background; push or poll the final status</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Responses the client can receive</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:0.8fr 1.3fr 2.2fr;"><div>Status</div><div>Meaning</div><div>Body</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 1.3fr 2.2fr;"><div class="dt-name">201 Created</div><div>Normal: confirmed</div><div>orderId, status CONFIRMED, payment reference, Location header</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 1.3fr 2.2fr;"><div class="dt-name">202 Accepted</div><div>Degraded: received, finishing</div><div>orderId, status PENDING, link to GET /orders/orderId, retry-after hint</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 1.3fr 2.2fr;"><div class="dt-name">409 Conflict</div><div>Out of stock or the last unit was taken</div><div>Reason and alternatives (another store, restock date)</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 1.3fr 2.2fr;"><div class="dt-name">402 or 422</div><div>Payment declined or invalid</div><div>Reason; stock already released</div></div>
            <div class="dt-row" style="grid-template-columns:0.8fr 1.3fr 2.2fr;"><div class="dt-name">200 on repeat</div><div>Same Idempotency-Key replayed</div><div>The original result, never a second order</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">The request handler — deadline then fallback</div>
          <div class="code-box">public async Task&lt;IResult&gt; PlaceOrder(PlaceOrderRequest req, string idempotencyKey, CancellationToken ct)
{
    var existing = await _orders.FindByKeyAsync(idempotencyKey, ct);
    if (existing is not null) return Results.Ok(existing.ToResponse());             // replay-safe

    var order = await _orders.CreatePendingWithOutboxAsync(req, idempotencyKey, ct); // step 2, one transaction

    using var budget = CancellationTokenSource.CreateLinkedTokenSource(ct);
    budget.CancelAfter(_options.SyncBudget);                                         // set from latency testing

    try
    {
        await _inventory.ReserveAsync(order, budget.Token);                          // step 3
        await _payments.AuthoriseAsync(order, budget.Token);                         // step 4
        await _orders.ConfirmAsync(order.Id, ct);                                    // step 5
        return Results.Created("/orders/" + order.Id, order.ToResponse());           // step 6
    }
    catch (OperationCanceledException) when (budget.IsCancellationRequested &amp;&amp; !ct.IsCancellationRequested)
    {
        // budget exceeded: do NOT fail the order; the saga finishes it
        return Results.Accepted("/orders/" + order.Id, order.ToPendingResponse());   // step 6'
    }
    catch (OutOfStockException)  { await _orders.CancelAsync(order.Id, ct); return Results.Conflict(); }
    catch (PaymentDeclinedException) { await _inventory.ReleaseAsync(order, ct); await _orders.CancelAsync(order.Id, ct); return Results.UnprocessableEntity(); }
}</div>
          <p>Reserve and authorise must be idempotent and keyed by the order id, because the background saga may repeat them after the timeout fired — the same call arriving twice must not reserve or charge twice.</p></div>

          <div class="ans-block"><div class="ans-label">Decisions to state</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">The time budget</div><div>Set from customer experience and measured dependency latency — not a guess. Keep it shorter than the gateway and client timeouts</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Stock first or payment first</div><div>Reserve stock first (cheap, reversible), then authorise payment (compensate by voiding) — avoids charging for an unavailable item</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Sequential or parallel</div><div>Parallel reduces latency but complicates compensation; sequential is simpler. Choose by the budget</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Authorise versus capture</div><div>Authorise at order time; capture on dispatch or confirmation, so a late cancel needs only a void</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Mixed orders from stores</div><div>Store point-of-sale sale is already complete; the connector sends it, so confirm-first applies to online and marketplace orders</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "I accept the feedback: confirm-first is the normal path — save pending with the outbox row, reserve stock, authorise payment inside a time budget, and return 201 with the order confirmed as step 6. If the budget is exceeded or a dependency is down, step 6 becomes 202 Accepted and the same saga finishes in the background. One flow, one fallback, and the order is never lost or charged twice."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q6</div>
      <div class="qa-body">
        <div class="qa-question">If the payment provider fails to respond, how does the system behave?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — a timeout is not a failure; it is an unknown outcome. Never retry blindly: check the status by the payment reference, hold the stock and keep the order pending while resolving it, and reconcile against the provider so the customer is never charged twice or left unpaid</div>
          <div class="qa-answer">"No response means I do not know whether the card was charged. If I treat it as failure and retry, I may charge twice; if I treat it as success, I may ship unpaid goods. So the order moves to a pending-payment state, stock stays reserved for a bounded time, and I resolve the unknown by querying the provider with the payment reference I sent, and by listening for its callback. Only once the outcome is known do I confirm or cancel. A circuit breaker stops us hammering a provider that is down, and scheduled reconciliation catches anything missed."</div></div>

          <div class="ans-block"><div class="ans-label">The payment state machine</div>
          <div class="flow-box">
            <div class="flow-step">INITIATED</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">AUTHORISING (request sent)</div><div class="flow-arrow">→</div>
            <div class="flow-step">AUTHORISED → CAPTURED</div>
          </div>
          <div class="flow-box">
            <div class="flow-step blue">AUTHORISING + timeout</div><div class="flow-arrow">→</div>
            <div class="flow-step">UNKNOWN (pending resolution)</div><div class="flow-arrow">→</div>
            <div class="flow-step">Status query / webhook / reconciliation</div><div class="flow-arrow">→</div>
            <div class="flow-step">AUTHORISED or FAILED</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">What happens, in order</div>
          <div class="code-box">1  Send the authorisation with a stable payment reference (the order id plus attempt) so the provider can deduplicate.
2  Timeout fires -&gt; mark payment UNKNOWN; do NOT retry the charge.
3  Query the provider by the payment reference (status check). Result:
     authorised  -&gt; continue to confirm the order
     failed      -&gt; release stock, cancel the order, tell the customer
     not found   -&gt; safe to retry the authorisation with the same reference
     still unknown / provider down -&gt; keep the order PENDING_PAYMENT
4  Extend the stock hold within a limit; after the limit, release stock and expire the order,
   then void any late authorisation that arrives.
5  Listen for the provider webhook as a second source of truth (verify its signature).
6  Scheduled reconciliation compares provider records with the payment ledger and fixes drift.
7  Alert on payments stuck in UNKNOWN beyond a threshold.</div></div>

          <div class="ans-block"><div class="ans-label">Status check by reference</div>
          <div class="code-box">public async Task&lt;PaymentOutcome&gt; ResolveAsync(Payment p, CancellationToken ct)
{
    var status = await _provider.GetStatusAsync(p.Reference, ct);   // query before any retry

    return status.State switch
    {
        ProviderState.Authorised =&gt; await MarkAuthorisedAsync(p, status, ct),
        ProviderState.Declined   =&gt; await MarkFailedAsync(p, status, ct),
        ProviderState.NotFound   =&gt; await RetryAuthorisationAsync(p, ct),   // same reference: provider dedupes
        _                        =&gt; PaymentOutcome.StillPending               // try later, bounded
    };
}</div></div>

          <div class="ans-block"><div class="ans-label">Design choices</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.1fr 2.7fr;"><div>Choice</div><div>Reasoning</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Idempotency at the provider</div><div>Send a unique reference or idempotency key with every request so a repeat does not double charge</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Authorise, then capture</div><div>A void is cheap and clean; refunds are slower and costlier</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Circuit breaker</div><div>After repeated failures stop calling the provider for a period; new orders go to pending or an alternate method</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Second provider</div><div>Improves availability but roughly doubles integration and operating effort; justify with the availability target (from your deck: a 99.99% target would need two providers)</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Pay on delivery or retry later</div><div>Business fallback for outages: let the customer choose another method or complete payment later</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Tokens only</div><div>Never store or log card numbers; the provider holds them and returns tokens</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Customer message</div><div>"We are confirming your payment; you will not be charged twice" with a visible order status</div></div>
          </div></div>

          <div class="warn-box">⚠️ The worst outcomes are a silent double charge and shipping without payment. Every rule above exists to prevent one of those two, and the reconciliation job exists because even careful systems drift.</div>
          <div class="tip-box">✅ Interview line: "A timeout means unknown. I hold the order pending, keep the stock reserved for a bounded time, query the provider by the payment reference and wait for its webhook before deciding. I never retry blindly, I authorise first and capture later, a breaker protects us from a provider outage, and reconciliation fixes anything missed."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q7</div>
      <div class="qa-body">
        <div class="qa-question">After moving to the new system, business is not going well — 30% fewer orders, not because of the software. How do you reduce cost so the company benefits, given a dependency on the legacy system that cannot be removed immediately?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — make cost follow volume (elastic compute, right-sized data tiers), attack the double-running cost by shrinking legacy to the smallest part still needed, and measure cost per order so savings are visible without touching reliability of the order path</div>
          <div class="qa-answer">"Lower volume means the platform should cost less automatically, so I first make sure it does: autoscaling that scales down, smaller database sizes, shorter retention of hot data. Then the big lever: during the migration we pay for two platforms. I cannot switch legacy off, so I reduce what it does — move reads, reporting and integrations to the new platform, make it read-only where possible, and retire its components in the order of their cost, renegotiating licences and infrastructure as each piece goes. I track cost per order weekly, because total cost falls with volume but unit cost is what shows efficiency. Reliability of order, payment and stock is protected, not cut."</div></div>

          <div class="ans-block"><div class="ans-label">Slide 12 as presented — cost over time and cost drivers</div>
          <a href="images/zarthi/slide12.png" data-lightbox><img src="images/zarthi/slide12.png" alt="Cost slide" loading="lazy" style="width:100%;height:auto;border:1px solid var(--border);border-radius:8px;display:block;"></a>
          <p style="font-size:12px;color:var(--muted);margin-top:6px;">Click the image to enlarge; press Esc to close.</p></div>

          <div class="ans-block"><div class="ans-label">First, re-size from the new volume (derived from your deck's assumptions)</div>
          <div class="code-box">From your deck (to validate):  peak 2,000 orders/min, about 9M orders/month

30% fewer orders, if the reduction is proportional:
   peak  ~ 2,000 x 0.7 = 1,400 orders/min
   month ~ 9M x 0.7   = 6.3M orders/month

Caveats:
   - Promotions and seasonal peaks may still hit the old peak, so do not size only to the average.
   - Many costs are fixed (standby region, licences, monitoring, support) and do not fall by 30%.
   - Keep the design burst margin for the peak days; reduce the idle baseline, not the peak safety.</div></div>

          <div class="ans-block"><div class="ans-label">Cost levers — ranked by safety</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.2fr 2fr 0.9fr 0.9fr;"><div>Lever</div><div>Action</div><div>Savings potential</div><div>Risk</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2fr 0.9fr 0.9fr;"><div class="dt-name">Elastic compute</div><div>Scale down off-peak and for the lower volume; schedule non-production environments off at night</div><div>Medium</div><div>Low</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2fr 0.9fr 0.9fr;"><div class="dt-name">Right-size databases and drop unused replicas</div><div>Size from measured load; keep the synchronous standby for order, payment, stock</div><div>Medium</div><div>Low–Medium</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2fr 0.9fr 0.9fr;"><div class="dt-name">Commitment pricing</div><div>Reserved capacity or savings plans only for the stable baseline after measuring</div><div>Medium</div><div>Low (but commits spend)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2fr 0.9fr 0.9fr;"><div class="dt-name">Storage tiering and retention</div><div>Hot 30 days, cool and archive after; shorten log and trace retention; sampling</div><div>Medium</div><div>Low (check retention rules)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2fr 0.9fr 0.9fr;"><div class="dt-name">Event platform</div><div>Right-size throughput units or partitions; topic retention by need</div><div>Small–Medium</div><div>Low</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2fr 0.9fr 0.9fr;"><div class="dt-name">Disaster recovery posture</div><div>Warm standby scaled down further, or cold standby, if the recovery target allows</div><div>Medium</div><div>Medium: recovery time grows; needs business sign-off</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2fr 0.9fr 0.9fr;"><div class="dt-name">Retire legacy in cost order</div><div>See below — the largest lever</div><div>High</div><div>Medium: migration risk, controlled by gates</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2fr 0.9fr 0.9fr;"><div class="dt-name">Payment and messaging fees</div><div>Review provider pricing tiers and per-transaction costs; batch notifications</div><div>Small</div><div>Low</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2fr 0.9fr 0.9fr;"><div class="dt-name">Complexity cuts</div><div>Defer optional services and features not needed at the new volume</div><div>Medium</div><div>Low–Medium</div></div>
          </div>
          <p>Savings potential is qualitative: size each lever with real cost data from the cost tags before promising a number.</p></div>

          <div class="ans-block"><div class="ans-label">The legacy dependency — shrink it without switching it off</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.2fr 2.6fr;"><div>Step</div><div>What and why</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">1 Inventory the legacy cost</div><div>Licences, hosting, support contracts, integrations and people per component, so you know what each piece costs to keep</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">2 Freeze new features in legacy</div><div>No new investment; changes go to the new platform</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">3 Move reads and reports off it</div><div>Reporting, search and lookups use the new read models; legacy keeps only what it must decide</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">4 Move the cheap-to-move, expensive-to-keep parts first</div><div>Rank components by cost to run divided by effort to move; retire the best ratio first</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">5 Reduce legacy capacity</div><div>Downsize servers and database as load moves; end per-user or per-store licences as stores migrate (check contract terms and notice periods)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">6 Write-back only where finance needs it</div><div>Legacy finance stays updated through the anti-corruption layer until it is migrated in a later phase</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">7 Archive old history</div><div>Read-only archive in cheap storage so the legacy database can shrink</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">8 Renegotiate</div><div>With fewer stores on legacy, renegotiate support, licences and hosting; use a defined end date</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Faster waves when orders are lower — and why it is also safer</div>
          <p>Lower volume reduces peak pressure, so migration waves can often go faster or in bigger batches, shortening the expensive double-running period. Keep the exit gates; speed up only if each gate is genuinely passed.</p></div>

          <div class="ans-block"><div class="ans-label">Governance — measure, then decide</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Unit cost</div><div>Cost per order, weekly, by domain and channel from cost tags (from your deck: a unit-cost target) — total cost falling with volume is not efficiency</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Budgets and alerts</div><div>Per-service budgets with anomaly alerts</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Protect these</div><div>Order, payment and stock correctness, security, and the recovery drills — cut elsewhere first</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Ask the business</div><div>Is the decline temporary or permanent? Which stores or channels are affected? That decides whether to cut deeply or only flex</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">One more option</div><div>If volume stays low, consolidate: fewer stores on dedicated infrastructure, merge small services where the split no longer pays for itself</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "I re-size from the new volume, make elasticity real, and treat the double-running cost as the main lever: freeze legacy, move its reads and reports out, retire components in cost-to-effort order, shrink capacity and renegotiate as stores move. I track cost per order, protect order, payment and stock reliability, and ask the business whether the decline is temporary before cutting deeply."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q8</div>
      <div class="qa-body">
        <div class="qa-question">The first store deployment had problems and we need to switch back to the legacy system. How do you handle that?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — design the cutover to be reversible from the start: a per-store routing flag, one system decides at any time, the other kept in sync (change data capture and write-back), pre-agreed rollback triggers, and a rehearsed runbook that also handles orders created on the new platform in the meantime</div>
          <div class="qa-answer">"Rollback is designed before cutover, not invented during an incident. Each store has a flag that decides which system handles it. The legacy system stays in sync during the pilot, so switching back is flipping the flag plus a short, rehearsed procedure. The tricky part is data: orders and stock changes that happened on the new platform while the store was cut over must reach legacy, so reverse synchronisation and reconciliation are part of the plan. I define the triggers beforehand — error rates, stuck orders, stock drift — so the decision is fast and calm."</div></div>

          <div class="ans-block"><div class="ans-label">What makes rollback possible</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.2fr 2.6fr;"><div>Enabler</div><div>Detail</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Per-store routing flag</div><div>The store connector (or gateway) sends traffic to legacy or new by store id; a flag change takes effect in minutes without a deployment</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">One decider at a time</div><div>Only one system writes any business fact for a store (your deck's rule); the other receives copies</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Continuous sync both ways</div><div>Change data capture from legacy to new; write-back from new to legacy during the parallel run, so legacy is never far behind</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Stable identifiers</div><div>Every record keeps its legacy id and carries a correlation id, so orders can be matched and deduplicated on either side</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Store connector queue</div><div>Sales are queued locally in the store, so the store keeps selling during the switch</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Pilot a small scope</div><div>One store or a few low-risk stores first, outside peak, with staff trained and support on site</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Rollback triggers — agreed in advance</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Hard triggers</div><div>Duplicate or lost orders, incorrect payments, stock drift beyond a threshold, sustained error rate or latency above the objective, a data-integrity defect</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Soft triggers</div><div>Staff cannot work, repeated minor incidents, reconciliation not closing</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Decision owner</div><div>A named person per phase; thresholds written into the cutover plan (set with the business, validate before the pilot)</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">The rollback runbook, step by step</div>
          <div class="code-box">1  DECIDE      trigger met -&gt; incident lead declares rollback for the affected store(s)
2  FREEZE      stop accepting new orders on the new platform for those stores (queue at the connector)
3  DRAIN       let in-flight orders reach a terminal state, or park them as PENDING with their ids
4  SYNC BACK   send everything the new platform decided since cutover to legacy (orders, payments, stock movements, refunds)
5  RECONCILE   compare counts, totals and checksums per store between new and legacy; resolve differences
6  FLIP        set the store flag to legacy; point-of-sale traffic now reaches legacy
7  REPLAY      release the queued sales to legacy in sequence-number order; dedupe by id
8  VERIFY      sample transactions end to end; stock and cash totals agree; store confirms trading normally
9  COMMUNICATE tell store staff, support and stakeholders; keep the new platform running in shadow mode
10 REVIEW      root cause, fix, add a test and a gate, then plan the retry</div></div>

          <div class="ans-block"><div class="ans-label">The data problems and how each is handled</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.2fr 2.6fr;"><div>Problem</div><div>Handling</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Orders created only on the new platform</div><div>Write-back to legacy with their ids; legacy must accept them idempotently (skip if already present)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Stock changed on the new platform</div><div>Send stock movements, or recompute from a verified count; reconcile before legacy decides again</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Payments in flight</div><div>Resolve each to authorised, captured or voided before the flip; never leave an unknown payment across systems</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Schema differences</div><div>The anti-corruption layer translates both ways; fields legacy lacks are kept in the new platform and mapped when possible</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Duplicates on replay</div><div>Idempotency keys and unique constraints on legacy ids</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Customer-visible state</div><div>Order numbers and statuses stay consistent; online customers are not moved unless the issue affects them</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Make it routine, not heroic</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Rehearse</div><div>Run the rollback in a test environment and once in a pilot before the real cutover, timing each step (from your deck: rollback rehearsed before the pilot exit gate)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Shadow mode first</div><div>Compare new against legacy before the new platform decides anything — most issues appear here with no customer impact</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Canary and waves</div><div>Small waves with an exit gate; a failed wave costs one store, not the company</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Keep legacy warm</div><div>Do not decommission until a clean month-end close on the new platform (from your deck)</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "Rollback is built in: a per-store flag, one system deciding at a time, continuous two-way sync, and triggers agreed in advance. The runbook freezes, drains, syncs back, reconciles, flips and replays in order with idempotency on every step. We rehearse it, and legacy stays warm until a clean month-end."</div>
          <p>Related: AM Tech Round 4 (reverse sync and rollback during SaaS migration) and EPAM Round 2 (initial data load).</p>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q9</div>
      <div class="qa-body">
        <div class="qa-question">Based on this feedback, what do you change in the deck before the next discussion?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — reorder the order-flow slide, add a failure-mode slide, a cost-downturn scenario, a rollback runbook and a payment-unknown state; keep the strengths (ownership, saga, legacy strangler, gated roadmap)</div>

          <div class="ans-block"><div class="ans-label">Deck changes</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:0.9fr 1.3fr 2.2fr;"><div>Slide</div><div>Change</div><div>Why (feedback)</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.3fr 2.2fr;"><div class="dt-name">6 Order flow</div><div>Make confirm-first the main flow; show 202 only as the fallback at step 6'</div><div>The panel said 202 is the worst case, not the normal case (Q5)</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.3fr 2.2fr;"><div class="dt-name">9 Failure scenarios</div><div>Convert to the detect, contain (numbered steps), customer sees, recover table; add the per-service behaviour matrix</div><div>Show how it breaks and the mitigation steps clearly (Q3, Q4)</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.3fr 2.2fr;"><div class="dt-name">New: payment unknown</div><div>One slide with the payment state machine and the status-query steps</div><div>Provider silence was asked directly (Q6)</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.3fr 2.2fr;"><div class="dt-name">5 Legacy side by side</div><div>Add a rollback panel: flag, triggers, ten-step runbook, reverse sync</div><div>First-store rollback (Q8)</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.3fr 2.2fr;"><div class="dt-name">12 Cost</div><div>Add a "what if volume drops 30%" scenario and the legacy-shrink sequence</div><div>Business downturn question (Q7)</div></div>
            <div class="dt-row" style="grid-template-columns:0.9fr 1.3fr 2.2fr;"><div class="dt-name">8 Decisions</div><div>Add rows: confirm-first with 202 fallback; authorise then capture; payment status query</div><div>Keeps decisions consistent with the changed flow</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Keep what worked</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Structure</div><div>Problem, architecture, decisions, failures, roadmap, cost — mirrors the assignment's request</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Honesty markers</div><div>Assumption and "to validate" labels, and the open legacy and hosting questions with a month-1 assessment</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Phases with exit gates</div><div>Shadow, parallel run, cutover; fund each phase when its gate is passed</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">"If constraints change" table</div><div>Budget halves, higher availability, weak legacy interfaces — the panel's cost and rollback questions are natural extensions</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Be ready for the next probes</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Time budget value</div><div>How long may checkout wait? Say it comes from experience goals and measured latency, and name how you would measure it</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Parallel versus sequential calls</div><div>Trade latency against compensation complexity</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Where inventory truth lives during migration</div><div>One ledger; legacy changes arrive through change data capture; reconcile hourly</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Second payment provider</div><div>Only if the availability target pays for it</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "The feedback sharpens three things: the normal order path is confirm-first, every failure is shown as detect-contain-recover with numbered steps, and reversibility — rollback and cost levers — is designed in. I would update the deck exactly that way."</div>
          </div>
        </div>
      </div>
    </div>

  </div>
`;
