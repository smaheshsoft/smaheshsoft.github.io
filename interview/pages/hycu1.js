window.Pages = window.Pages || {};
window.Pages['hycu1'] = `
  <div class="page-header">
    <div class="breadcrumb">Home › <span>HYCU – Round 1</span></div>
    <h1>☁️ HYCU — Round 1: Agent-to-Agent Handover, RAG Pipeline, Frameworks, Agentic AI Experience and Domain</h1>
    <p>Agent-to-agent communication and handover · how a RAG pipeline is built · frameworks for agentic and RAG systems · experience in agentic AI design and development · project and domain experience · about HYCU</p>
  </div>
  <div class="stats-bar" style="margin-bottom:20px;">
    <div class="stat-box"><div class="num">6</div><div class="label">Questions</div></div>
    <div class="stat-box"><div class="num">4</div><div class="label">Agentic AI / RAG</div></div>
  </div>
  <div class="alert" style="margin-bottom:16px;">
    <strong>🎯 What this round tests</strong>
    <p>A focused screen on hands-on Agentic AI and RAG: have you built agent-to-agent handover, how you build a retrieval pipeline end to end, which frameworks you used and why, how long you have done it, and what projects and domain you bring. The team is small (about 30 people in HSR Layout, Bengaluru, planning to move to a new office soon), so expect depth and ownership questions, not only breadth.</p>
  </div>
  <div class="warn-box" style="margin-bottom:16px;">⚠️ Answer only from what you have actually built. Your resume backs: the Battery Swapping and Energy Platform (December 2024 to present) with GenAI and RAG on Azure AI Search and MCP-based tool integration. Agent-to-agent handover and specific frameworks are <strong>not</strong> listed there — if you have not built them, say what you built and describe your design as "I would". The panel in another interview noted lighter hands-on framework experience; a small working sample before this round turns that into a strength.</div>
  <div class="qa-list">

    <div class="qa-card">
      <div class="qa-num">Q1</div>
      <div class="qa-body">
        <div class="qa-question">Have you worked on agent-to-agent communication and handover from one agent to another agent?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — state honestly what you have built, then show you understand the design: a handover passes the goal, a summary, structured state, constraints and the caller's identity to a specialist agent, with a return path, hop limits and an audit trail</div>
          <div class="qa-answer">"On the Battery Swapping platform I built [say exactly what: for example GenAI with RAG and MCP-exposed tools]. For agent-to-agent handover, [if built: here is what I built; if not: I have designed it and would build it like this]. There are two common patterns: agent-as-tool, where a supervisor calls a specialist and keeps control, and handoff, where control moves to the specialist, which then owns the conversation. In both, the handover carries a structured payload — the goal, a short summary instead of the full transcript, the state collected so far, constraints, and the user's identity — and the system enforces hop limits, timeouts and a way back to a human."</div></div>

          <div class="ans-block"><div class="ans-label">Agent-to-tool versus agent-to-agent</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div>Protocol or pattern</div><div>Connects</div><div>Typical use</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">MCP (Model Context Protocol)</div><div>An agent to tools and data sources</div><div>Expose APIs, files and databases as discoverable, typed tools (resume-backed: MCP-based tool integration)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">A2A (Agent2Agent protocol)</div><div>One agent to another agent, possibly from a different vendor or framework</div><div>Discover a peer agent, send it a task, stream progress, receive artifacts</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.8fr;"><div class="dt-name">In-process handoff</div><div>Agents inside one framework or graph</div><div>Route to a specialist and share state in memory</div></div>
          </div>
          <p>A2A is an open protocol for cross-agent communication: agents publish a capability description (an agent card), clients create tasks, and agents exchange messages and artifacts over HTTP with streaming updates. Details and versions move quickly, so confirm the current specification before quoting specifics.</p></div>

          <div class="ans-block"><div class="ans-label">Handover patterns</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.7fr 1.6fr;"><div>Pattern</div><div>How it works</div><div>Use when</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.6fr;"><div class="dt-name">Supervisor (agent as tool)</div><div>A coordinating agent calls specialists, gets results, keeps control and composes the answer</div><div>You need one voice, central policy and easy tracing</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.6fr;"><div class="dt-name">Handoff (transfer of control)</div><div>The current agent passes the conversation and context to a specialist, which continues with the user</div><div>A topic is clearly outside the first agent's skill (for example billing to a billing agent)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.6fr;"><div class="dt-name">Sequential pipeline</div><div>Agent A's output is Agent B's input, in a fixed order</div><div>Stable workflows: extract, validate, summarise</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.6fr;"><div class="dt-name">Shared state (blackboard)</div><div>Agents read and write a shared structured state; a router picks the next agent</div><div>Graph-style orchestration with explicit state</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.7fr 1.6fr;"><div class="dt-name">Human-in-the-loop handover</div><div>Agent escalates to a person with the full case summary</div><div>Low confidence, high risk, or approval needed</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">What a handover must carry</div>
          <div class="code-box">{
  "handoffId": "h-20481",
  "correlationId": "c-88f1a2",
  "from": "triage-agent",
  "to": "billing-agent",
  "goal": "Explain why the customer was charged twice and propose a fix",
  "summary": "Customer reports duplicate charge on invoice INV-1029 after a retry.",
  "state": { "customerId": "C-77", "invoiceId": "INV-1029", "toolsAlreadyCalled": ["get_invoice"] },
  "constraints": { "mayRefund": false, "maxToolCalls": 6, "deadlineSeconds": 60 },
  "identity": { "userId": "u-1", "tenantId": "t-9", "scopes": ["billing.read"] },
  "hop": 2,
  "returnTo": "triage-agent"
}</div>
          <p>Pass a summary and structured state rather than the whole transcript — it saves tokens, avoids carrying instructions hidden in old content, and keeps the specialist focused. The user's identity and permissions travel with the handover so the specialist never has more access than the user.</p></div>

          <div class="ans-block"><div class="ans-label">A supervisor graph with explicit hand-offs (LangGraph style, Python)</div>
          <div class="code-box">from typing import TypedDict
from langgraph.graph import StateGraph, END

class State(TypedDict):
    question: str
    route: str
    notes: dict
    answer: str
    hops: int

def triage(state: State) -&gt; State:
    # the model classifies the request and picks a specialist (structured output)
    state["route"] = classify(state["question"])        # "billing" or "technical" or "human"
    state["hops"] += 1
    return state

def billing(state: State) -&gt; State:
    state["answer"] = billing_agent(state["question"], state["notes"])   # tools run with the user's rights
    return state

def technical(state: State) -&gt; State:
    state["answer"] = technical_agent(state["question"], state["notes"])
    return state

def escalate(state: State) -&gt; State:
    state["answer"] = hand_to_human(state)
    return state

def pick(state: State) -&gt; str:
    if state["hops"] &gt; 4: return "human"                # hop limit stops ping-pong between agents
    return state["route"]

g = StateGraph(State)
g.add_node("triage", triage); g.add_node("billing", billing)
g.add_node("technical", technical); g.add_node("human", escalate)
g.set_entry_point("triage")
g.add_conditional_edges("triage", pick, {"billing": "billing", "technical": "technical", "human": "human"})
for n in ("billing", "technical", "human"): g.add_edge(n, END)
app = g.compile()</div>
          <p>Frameworks also provide their own handoff primitives; check the documentation for the version you use, because these APIs change often.</p></div>

          <div class="ans-block"><div class="ans-label">Failure and safety points to mention</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Loops and ping-pong</div><div>Hop limit, a visited-agents list, and escalation to a human when exceeded</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Lost or stale context</div><div>Versioned state; the receiving agent validates required fields and asks back if something is missing</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Timeouts and failures</div><div>Per-call deadlines, retries for idempotent steps, a fallback agent or an honest "I could not complete this"</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Duplicate work</div><div>Idempotency keys on tool calls and a handoff id so a retried handover does not repeat actions</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Security</div><div>Authenticate agents to each other, pass the user's scoped identity, treat the other agent's output as untrusted data, and log every hop (see prompt-injection defences in Solera Attempt 2)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Observability</div><div>One correlation id across agents, a trace span per hop, and recorded inputs and outputs for evaluation</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Cost and latency</div><div>Each hop adds model calls; keep the number of agents small and justify each by a distinct skill or permission set</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "I separate tools from agents: MCP connects an agent to tools, and handovers connect agents — either a supervisor calling specialists or a transfer of control. A handover carries the goal, a summary, structured state, constraints and the user's identity, with hop limits, timeouts, idempotency and a correlation id, and a human as the final fallback. [Add exactly what you built.]"</div>
          <p>Related: LangChain &amp; LangGraph, Agentic RAG and AI Agent Project Structure pages; Solera Attempt 2, Q12–Q13.</p>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q2</div>
      <div class="qa-body">
        <div class="qa-question">How is a RAG pipeline built?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — two pipelines: an offline ingestion pipeline (parse, clean, chunk, enrich, embed, index) and an online query pipeline (rewrite, hybrid retrieve with access filters, re-rank, assemble context within a token budget, generate with citations, validate) — plus evaluation, security and operations around both</div>
          <div class="qa-answer">"I build it as ingestion and query. Ingestion turns documents into searchable chunks: parse with layout awareness, clean, split into content-aware chunks with some overlap, attach metadata such as source, date and access rights, embed them, and index them. On a query I rewrite the question if needed, run a hybrid search — vector plus keyword — with security filters applied inside the query, re-rank the results, fit the best chunks into a token budget, and ask the model to answer only from that context with citations. Then I check the answer is grounded, and I measure retrieval and answer quality continuously. On the Battery Swapping platform I used Azure AI Search for this."</div></div>

          <div class="ans-block"><div class="ans-label">The pipeline end to end</div>
          <div class="flow-box">
            <div class="flow-step">Sources: documents, tickets, wikis, databases</div><div class="flow-arrow">→</div>
            <div class="flow-step">Parse and clean</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Chunk + metadata</div><div class="flow-arrow">→</div>
            <div class="flow-step">Embed</div><div class="flow-arrow">→</div>
            <div class="flow-step">Index (vector + keyword + filters)</div>
          </div>
          <div class="flow-box">
            <div class="flow-step">User question</div><div class="flow-arrow">→</div>
            <div class="flow-step">Rewrite or expand</div><div class="flow-arrow">→</div>
            <div class="flow-step blue">Hybrid retrieve + access filter</div><div class="flow-arrow">→</div>
            <div class="flow-step">Re-rank</div><div class="flow-arrow">→</div>
            <div class="flow-step">Context within budget → LLM → cited answer → validate</div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Stage by stage</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Stage</div><div>What to do and why</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Ingest and parse</div><div>Layout-aware extraction for PDFs, tables and slides (OCR where needed); keep structure such as headings and table rows; deduplicate and detect language</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Chunking</div><div>Split along meaning (sections, paragraphs, table rows), not fixed length only; modest overlap so context is not cut; keep the heading path with each chunk; chunk size trades precision against context</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Metadata</div><div>Source, document id, section, date, version, language, tenant and access groups; enables filtering, freshness and permission trimming</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Embedding</div><div>One embedding model for index and query; record its name and version; re-embed everything when the model changes</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Index</div><div>Vector field plus keyword fields and filters; approximate nearest-neighbour index (such as HNSW); Azure AI Search, pgvector or another vector store</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Query rewrite</div><div>Resolve follow-up questions using the conversation, expand abbreviations, optionally split a multi-part question</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Retrieval</div><div>Hybrid search (vector plus keyword), top-k candidates, filters applied inside the search so users only see permitted content</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Re-ranking</div><div>A cross-encoder or semantic ranker reorders the candidates for relevance and cuts the list to a few</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Context assembly</div><div>Fit chunks into a token budget, order them sensibly, include source labels for citations</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Generation</div><div>Instruct the model to answer only from the context, cite sources and say when the context is insufficient</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Validation</div><div>Check groundedness (claims supported by the context), format, and sensitive-data leakage; fall back to "I do not know" or a human</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">A compact pipeline in code (Python, structure only)</div>
          <div class="code-box"># ingestion (offline, incremental)
def ingest(doc):
    parsed = parse(doc)                               # layout-aware text, tables, headings
    chunks = chunk_by_structure(parsed, max_tokens=400, overlap=60)
    for c in chunks:
        c.metadata = {"source": doc.id, "section": c.heading_path, "updated": doc.updated,
                      "acl": doc.access_groups}
    vectors = embed_model.embed([c.text for c in chunks])
    index.upsert(chunks, vectors)                     # vector + keyword + filterable fields

# query (online)
def answer(question, user):
    q = rewrite(question, history)
    hits = index.search(text=q, vector=embed_model.embed([q])[0], top_k=30,
                        filter="acl in (" + ",".join(user.groups) + ")")   # permission trimming inside the search
    top = reranker.rank(q, hits)[:6]
    context = build_context(top, token_budget=3000)
    reply = llm.generate(system=GROUNDED_PROMPT, context=context, question=q)
    return validate(reply, context)                   # groundedness, citations, no leaked secrets</div></div>

          <div class="ans-block"><div class="ans-label">Evaluation — how you know it works</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.8fr 1.5fr;"><div>Level</div><div>Measure</div><div>Example</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.5fr;"><div class="dt-name">Retrieval</div><div>Did the right chunk appear in the top k?</div><div>Recall at k, mean reciprocal rank</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.5fr;"><div class="dt-name">Generation</div><div>Is the answer supported by the context, relevant and complete?</div><div>Groundedness (faithfulness), answer relevance</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.5fr;"><div class="dt-name">End to end</div><div>A fixed set of real questions with expected answers, run on every change</div><div>A golden question set in the pipeline</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.8fr 1.5fr;"><div class="dt-name">Production</div><div>Feedback, unanswered-question rate, latency, cost per query</div><div>Dashboards and review of failures</div></div>
          </div>
          <p>Evaluation tools exist for this (for example open-source RAG evaluation libraries and the evaluation features of cloud AI platforms); name the ones you have used, not a list you have not.</p></div>

          <div class="ans-block"><div class="ans-label">Improving a weak RAG — where to look</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Wrong chunks retrieved</div><div>Better chunking, hybrid search, re-ranking, metadata filters, query rewriting</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Right chunks, wrong answer</div><div>Tighter prompt, fewer and better-ordered chunks, citation requirement, a stronger model</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Stale answers</div><div>Incremental re-indexing on change, freshness metadata, delete removed documents</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Too slow or costly</div><div>Smaller top-k, caching of frequent queries, a smaller model for simple questions, token budget (see the RAG cost model in EPAM Round 1)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Security</div><div>Permission trimming in the index query, treat retrieved text as untrusted (prompt injection), audit queries</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "Offline I parse, chunk by structure with overlap, attach metadata and access rights, embed and index. Online I rewrite, run hybrid retrieval with security filters, re-rank, build a budgeted context and generate a cited answer, then validate groundedness. I evaluate retrieval and answers on a golden set and in production, and I used Azure AI Search for this on the Battery Swapping platform."</div>
          <p>Related: Agentic RAG, Python RAG Implementation, Solera Attempt 2 (embeddings, pgvector) and EPAM Round 1 (RAG cost).</p>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q3</div>
      <div class="qa-body">
        <div class="qa-question">Which framework did you use to build the agentic and RAG pipelines — and why?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — name what you actually used, explain the selection criteria (control, language, team, observability, vendor fit), and show you know the alternatives and when you would pick each</div>
          <div class="qa-answer">"On the platform I used [your actual stack — for example Azure AI Search for retrieval and the framework you used for orchestration]. I choose a framework by how much control I need over the flow, the language and platform of the team, tracing and evaluation support, and how stable the framework is. For explicit, resumable workflows I prefer a graph-based approach such as LangGraph; in a .NET and Azure estate Semantic Kernel fits naturally; LangChain or LlamaIndex give many integrations for retrieval; multi-agent frameworks like AutoGen or CrewAI suit role-based collaboration. And for simple cases I use the model SDK directly, because a framework is a dependency you must maintain."</div></div>

          <div class="ans-block"><div class="ans-label">Frameworks compared</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 1.6fr 1.6fr;"><div>Framework</div><div>Strength</div><div>Consider when</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.6fr;"><div class="dt-name">LangChain</div><div>Large library of integrations: models, tools, retrievers, loaders</div><div>Quick assembly of RAG and tool-using chains (Python, JavaScript)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.6fr;"><div class="dt-name">LangGraph</div><div>State graphs with loops, branches, checkpoints and human-in-the-loop</div><div>Controllable agents and multi-step workflows that must be resumable</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.6fr;"><div class="dt-name">LlamaIndex</div><div>Data-centric: connectors, indexing and query engines for retrieval</div><div>Retrieval-heavy applications over many data sources</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.6fr;"><div class="dt-name">Semantic Kernel</div><div>Plugins, function calling and planning in .NET, Python and Java</div><div>.NET and Azure teams; enterprise integration</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.6fr;"><div class="dt-name">AutoGen</div><div>Conversations between multiple role-based agents</div><div>Research-style multi-agent collaboration</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.6fr;"><div class="dt-name">CrewAI</div><div>Role, task and crew abstractions for agent teams</div><div>Quickly composing role-based agent teams</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.6fr;"><div class="dt-name">Managed agent services</div><div>Hosted agent runtime, tools and tracing from the cloud platform (for example Azure AI Foundry agents)</div><div>You want less infrastructure and tighter platform integration</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 1.6fr 1.6fr;"><div class="dt-name">Direct SDK</div><div>No abstraction layer; full control</div><div>Simple flows; fewer dependencies</div></div>
          </div>
          <p>Framework names, successors and merged projects change quickly (for example Microsoft has been consolidating its agent tooling) — confirm the current state before the interview and say which version you used.</p></div>

          <div class="ans-block"><div class="ans-label">Selection criteria — say these out loud</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Control and determinism</div><div>Explicit graphs and state beat free-form agent loops when you need predictability, retries and audit</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Language and team</div><div>.NET shops lean to Semantic Kernel; Python data teams lean to LangChain, LangGraph or LlamaIndex</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Observability and evaluation</div><div>Tracing of each step, prompt versioning, evaluation hooks</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Model and vendor portability</div><div>Avoid lock-in to one model provider in the orchestration layer</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Maturity and maintenance</div><div>Release stability, breaking changes, community and documentation</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Interoperability</div><div>MCP for tools and A2A for agents keep you from being tied to one framework</div></div>
            <div class="dt-row" style="grid-template-columns:1.1fr 2.7fr;"><div class="dt-name">Security and governance</div><div>Tool permission controls, human approval, data handling, private networking</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">How to answer honestly if your hands-on framework experience is limited</div>
          <div class="code-box">1  Say what you used in production (for example Azure AI Search for retrieval, MCP-exposed tools).
2  Say what you prototyped and what you learned, with one concrete detail.
3  For the rest: "I have evaluated X and Y; for this problem I would choose X because ..."
4  Offer a short demo or design if they want to see how you think.</div>
          <p>A small, working sample — a LangGraph or Semantic Kernel agent with two real tools and a retrieval step — is the most convincing preparation you can do before this round.</p></div>

          <div class="tip-box">✅ Interview line: "I choose by control, team language, observability, portability and maturity. I used [your actual stack]. For explicit, resumable agent flows I would pick LangGraph; in a .NET and Azure estate Semantic Kernel; and I keep tools behind MCP so the framework can change without rewriting them."</div>
          <p>Related: LangChain &amp; LangGraph, Agentic RAG, AI Agent Project Structure and Model Comparison pages; Truevaluelabs Q4 (legacy application to MCP tools).</p>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q4</div>
      <div class="qa-body">
        <div class="qa-question">How much experience do you have in agentic AI design and development?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — give an honest duration tied to dated, specific work, split into what you designed, what you built yourself and what you led, with one outcome; do not stretch the number</div>
          <div class="qa-answer">"I have worked with generative AI, RAG and tool integration since December 2024 on the Battery Swapping and Energy Platform — [about two years, confirm against your dates]. In that time I designed [what: RAG on Azure AI Search, MCP-based tool integration], built [what you personally coded], and led [what you guided]. Before that I spent many years in .NET, Azure and distributed-systems architecture, which is what makes the agent work production-minded: security, cost, reliability and observability. For [framework or multi-agent work not yet done] I have [prototyped or designed it] and would describe it as design-level experience."</div></div>

          <div class="ans-block"><div class="ans-label">Facts your resume supports (use as your own)</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1.2fr 2.6fr;"><div>Area</div><div>Resume-backed statement</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Since when</div><div>Battery Swapping and Energy Platform at Wissen Technology, December 2024 to present</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">GenAI and RAG</div><div>GenAI and RAG on Azure AI Search</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Tools and agents</div><div>MCP-based tool integration</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Platform context</div><div>IoT Hub, Event Hub, Azure Functions, AKS microservices, PostgreSQL, Redis and Blob; multi-region; 99.99% availability; multi-currency billing</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">AI-assisted development</div><div>Hands-on use of GitHub Copilot and Claude Code for documentation, impact analysis and productivity (noted by another panel)</div></div>
          </div>
          <p>Do not claim multi-agent systems, specific framework versions or numbers that are not on your resume. If asked for years of "agentic AI" specifically, give the dated range above rather than rounding up.</p></div>

          <div class="ans-block"><div class="ans-label">Structure for the answer — design, build, lead, outcome</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Part</div><div>Say</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Design</div><div>The architecture decisions you owned: retrieval design, tool boundaries, security, cost control, evaluation</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Build</div><div>What you coded or reviewed in detail, with the stack</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Lead</div><div>Standards, reviews and mentoring for the team</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Outcome</div><div>What it enabled for users or the business; use only figures you can defend</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Growth</div><div>What you are learning now and how (for example a hands-on LangGraph sample)</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Follow-ups to be ready for</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">What went wrong?</div><div>A real failure — hallucination, poor retrieval, cost spike — and how you detected and fixed it</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">How do you evaluate?</div><div>Golden question set, retrieval and groundedness metrics, production feedback (Q2)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">How do you control cost?</div><div>Token budget per query, caching, model tiering, smaller top-k</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">How do you keep it safe?</div><div>Permission trimming, prompt-injection defences, tool permissions and approvals</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "Since December 2024 I have worked on RAG and MCP-based tool integration on a production platform — I designed the retrieval and tool boundaries, built [your part], and set the standards for cost and security. That sits on top of many years of Azure and distributed-systems work. For multi-agent and framework-specific depth I am [honest status] and I am closing it with a hands-on build."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q5</div>
      <div class="qa-body">
        <div class="qa-question">Tell us about your projects and domain experience.</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">Short answer — walk one flagship project end to end (context, architecture, your role, hard problems, outcome), then summarise the domains you have covered and how they transfer to the interviewer's product</div>
          <div class="qa-answer">"My current project is the Battery Swapping and Energy Platform at Wissen Technology: telemetry from swap stations and batteries flows through IoT Hub and Event Hub into Azure Functions and AKS microservices, with PostgreSQL, Redis and Blob storage; it runs multi-region at a 99.99% availability target with multi-currency billing, and recently GenAI with RAG on Azure AI Search and MCP-based tool integration. I own the architecture and the engineering standards. Earlier I led DevOps and agile transformation work that shortened release cycles and standardised CI/CD. The domains — energy and mobility IoT, event-driven platforms, cloud and DevOps, and now applied AI — all share the same needs: reliability, security, cost control and observability."</div></div>

          <div class="ans-block"><div class="ans-label">Project walkthrough — a five-minute structure</div>
          <div class="decision-table">
            <div class="dt-row dt-header" style="grid-template-columns:1fr 2.8fr;"><div>Step</div><div>Content (all resume-backed)</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Context</div><div>Battery Swapping and Energy Platform, Wissen Technology, December 2024 to present: swap stations, batteries, energy and billing</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Architecture</div><div>IoT Hub to Event Hub to Azure Functions to AKS microservices; PostgreSQL, Redis, Blob; multi-region</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Quality attributes</div><div>99.99% availability target; multi-currency billing; security and cost control</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">AI work</div><div>GenAI and RAG on Azure AI Search; MCP-based tool integration</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Your role</div><div>Architecture, standards, reviews, and hands-on where it mattered — say exactly which parts</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Outcome</div><div>About 20% infrastructure cost savings (around ₹80 lakh a year) per your resume</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">A hard problem</div><div>One real challenge with the options considered and the decision you made</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Earlier work to mention briefly</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">CI/CD and DevOps</div><div>CI/CD standards and DevOps automation that sped up delivery by about 50% across teams (Azure DevOps, GitHub, Docker, Kubernetes, Terraform)</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Agile and DevOps transformation</div><div>Release cycles cut from six weeks to two in an earlier role with a 20-member organisation</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Core skills</div><div>C#, .NET, Microsoft Azure, microservices, cloud architecture</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Domain experience — connect it to the interviewer's world</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Energy and mobility IoT</div><div>High-volume telemetry, device connectivity, real-time state, billing — reliability and data integrity under constant load</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Event-driven platforms</div><div>Ingestion, stream processing, idempotency, replay</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Cloud and DevOps</div><div>Multi-region design, CI/CD, infrastructure as code, cost optimisation</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Applied AI</div><div>Retrieval, tool integration, secure and cost-aware AI features</div></div>
          </div>
          <p>For HYCU, relate it to their product space (Q6): data protection and backup platforms deal with large volumes of customer data, multi-tenant SaaS, security, reliability and cost — areas where your platform experience transfers directly.</p></div>

          <div class="ans-block"><div class="ans-label">Do and avoid</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Do</div><div>Lead with the project most relevant to the role; quantify only with resume-backed figures; separate "I designed", "I built" and "the team did"</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Avoid</div><div>Listing every technology; claiming customer or company names or numbers that are not on your resume; vague "we" for everything</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "My flagship work is the Battery Swapping and Energy Platform: IoT telemetry into event-driven Azure services on AKS, multi-region, a 99.99% availability target, multi-currency billing, and recently RAG and MCP-based AI features. Before that I led DevOps and CI/CD standardisation. What carries across domains is reliable, secure, cost-aware platform design."</div>
        </div>
      </div>
    </div>

    <div class="qa-card">
      <div class="qa-num">Q6</div>
      <div class="qa-body">
        <div class="qa-question">About HYCU — what to know, and what to ask them?</div>
        <div class="qa-answer">
          <div class="ans-block"><div class="ans-label">What you were told</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Team size</div><div>About 30 people in the Bengaluru team</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Location</div><div>HSR Layout, Bengaluru</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Office</div><div>Planning to move to a new office soon — ask where, and what it means for your commute and working model</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">What to research before the next round (verify on their website and recent news)</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">What the company does</div><div>HYCU is generally known for data protection and backup and recovery software delivered as a service — confirm the current products, platforms they protect (cloud, SaaS, on-premises) and where AI features appear in them</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Why AI there</div><div>Likely areas to check: natural-language operations, policy or recovery assistants, support automation, intelligent analysis of backup data — read their announcements rather than guessing</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">What the Bengaluru team owns</div><div>Which products or services are built there, and where the agentic AI work sits</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Technology stack</div><div>Languages, cloud, orchestration, and the AI stack in use</div></div>
          </div>
          <p>Facts beyond what you were told must come from their own sources; do not quote anything you have not verified.</p></div>

          <div class="ans-block"><div class="ans-label">Why your background fits a data-protection product (talking points)</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Reliability and recovery</div><div>Your platform work on multi-region availability, failover and recovery maps to a product whose whole value is recovery</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Security and tenancy</div><div>Isolation, key management and access control for customer data</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Scale and cost</div><div>High-volume ingestion, tiered storage and cost control</div></div>
            <div class="dt-row" style="grid-template-columns:1.2fr 2.6fr;"><div class="dt-name">Applied AI with guardrails</div><div>RAG and tools over sensitive operational data need permission trimming and approvals — critical for a backup product</div></div>
          </div></div>

          <div class="ans-block"><div class="ans-label">Questions you can ask them</div>
          <div class="decision-table">
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Role</div><div>What does success look like in the first six months? Is this role hands-on, architectural, or both?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">AI roadmap</div><div>Which agentic features are planned, and what is already in production? How do you evaluate and govern them?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Team</div><div>How is the Bengaluru team organised, and how does it work with the global teams?</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Engineering practice</div><div>Release process, testing of AI features, on-call expectations</div></div>
            <div class="dt-row" style="grid-template-columns:1fr 2.8fr;"><div class="dt-name">Logistics</div><div>New office location and timing, working model, and the hiring process and timeline</div></div>
          </div></div>

          <div class="tip-box">✅ Interview line: "I read that HYCU is in data protection and recovery, and I see my reliability, security and cost work, plus applied AI with strict guardrails, as a strong fit. I would like to understand where the Bengaluru team sits in the product and what the agentic roadmap looks like."</div>
        </div>
      </div>
    </div>

  </div>
`;
