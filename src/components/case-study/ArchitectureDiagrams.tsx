interface ArchitectureDiagramProps {
  kind: 'nexusmind' | 'ai-safe';
}

export function ArchitectureDiagram({ kind }: ArchitectureDiagramProps) {
  if (kind === 'nexusmind') {
    return (
      <figure className="tactile-frame overflow-hidden bg-muted/60 p-4 sm:p-6">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 760 390"
            fill="none"
            role="img"
            aria-labelledby="nexusmind-arch-title nexusmind-arch-desc"
            className="mx-auto block h-auto w-full min-w-[600px]"
          >
            <title id="nexusmind-arch-title">
              NexusMind five-service backend architecture
            </title>
            <desc id="nexusmind-arch-desc">
              React 19 frontend communicates with the public Gateway service, which
              routes requests to four independent backend services: Auth, Chat,
              Payment, and Agent. External integrations and data stores sit in a
              separate dependency layer below.
            </desc>

            <defs>
              <marker
                id="nm-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--text-secondary)" />
              </marker>
              <marker
                id="nm-arrow-primary"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent-primary)" />
              </marker>
            </defs>

            {/* Layer label: Backend Services Boundary */}
            <rect
              x="24"
              y="100"
              width="712"
              height="160"
              rx="10"
              fill="var(--bg-canvas)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
              strokeDasharray="5 4"
            />
            <text
              x="40"
              y="120"
              fill="var(--text-tertiary)"
              fontSize="10.5"
              fontFamily="var(--font-mono)"
              letterSpacing="0.06em"
            >
              5 INDEPENDENT NODE.JS / EXPRESS BACKEND SERVICES
            </text>

            {/* Client */}
            <rect
              x="255"
              y="14"
              width="250"
              height="54"
              rx="8"
              fill="var(--bg-surface)"
              stroke="var(--text-primary)"
              strokeWidth="1.6"
            />
            <text
              x="380"
              y="38"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="14"
              fontWeight="700"
              fontFamily="var(--font-display)"
            >
              React 19 Frontend
            </text>
            <text
              x="380"
              y="56"
              textAnchor="middle"
              fill="var(--text-secondary)"
              fontSize="10.5"
              fontFamily="var(--font-mono)"
            >
              Redux Toolkit · Vite · Vercel
            </text>

            {/* Arrow Client -> Gateway */}
            <line
              x1="380"
              y1="68"
              x2="380"
              y2="132"
              stroke="var(--accent-primary)"
              strokeWidth="1.8"
              markerEnd="url(#nm-arrow-primary)"
            />
            <text
              x="392"
              y="91"
              fill="var(--accent-primary)"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
            >
              public HTTPS
            </text>

            {/* Gateway */}
            <rect
              x="255"
              y="134"
              width="250"
              height="48"
              rx="8"
              fill="var(--bg-surface)"
              stroke="var(--accent-primary)"
              strokeWidth="2"
            />
            <text
              x="380"
              y="156"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="13.5"
              fontWeight="700"
              fontFamily="var(--font-display)"
            >
              1. Gateway Service
            </text>
            <text
              x="380"
              y="172"
              textAnchor="middle"
              fill="var(--accent-primary)"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              Single public entry point
            </text>

            {/* Connectors Gateway -> 4 services */}
            <path
              d="M 380 182 V 196 H 116 V 202 M 380 196 H 292 V 202 M 380 196 H 468 V 202 M 380 196 H 644 V 202"
              stroke="var(--text-secondary)"
              strokeWidth="1.3"
            />
            <line x1="116" y1="196" x2="116" y2="201" stroke="var(--text-secondary)" strokeWidth="1.3" markerEnd="url(#nm-arrow)" />
            <line x1="292" y1="196" x2="292" y2="201" stroke="var(--text-secondary)" strokeWidth="1.3" markerEnd="url(#nm-arrow)" />
            <line x1="468" y1="196" x2="468" y2="201" stroke="var(--text-secondary)" strokeWidth="1.3" markerEnd="url(#nm-arrow)" />
            <line x1="644" y1="196" x2="644" y2="201" stroke="var(--text-secondary)" strokeWidth="1.3" markerEnd="url(#nm-arrow)" />

            {/* Auth */}
            <rect x="40" y="204" width="152" height="44" rx="7" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.4" />
            <text x="116" y="224" textAnchor="middle" fill="var(--text-primary)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-display)">2. Auth</text>
            <text x="116" y="239" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">Identity &amp; sessions</text>

            {/* Chat */}
            <rect x="216" y="204" width="152" height="44" rx="7" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.4" />
            <text x="292" y="224" textAnchor="middle" fill="var(--text-primary)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-display)">3. Chat</text>
            <text x="292" y="239" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">Conversations &amp; state</text>

            {/* Payment */}
            <rect x="392" y="204" width="152" height="44" rx="7" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.4" />
            <text x="468" y="224" textAnchor="middle" fill="var(--text-primary)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-display)">4. Payment</text>
            <text x="468" y="239" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">Billing workflows</text>

            {/* Agent */}
            <rect x="568" y="204" width="152" height="44" rx="7" fill="var(--bg-surface)" stroke="var(--accent-secondary)" strokeWidth="1.6" />
            <text x="644" y="224" textAnchor="middle" fill="var(--text-primary)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-display)">5. Agent</text>
            <text x="644" y="239" textAnchor="middle" fill="var(--accent-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">LangGraph orchestration</text>

            {/* Connectors to External Layer */}
            <line x1="116" y1="248" x2="116" y2="294" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#nm-arrow)" />
            <line x1="292" y1="248" x2="292" y2="294" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#nm-arrow)" />
            <line x1="468" y1="248" x2="468" y2="294" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#nm-arrow)" />
            <line x1="644" y1="248" x2="644" y2="294" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#nm-arrow)" />

            {/* External Integrations & Data Stores */}
            <text
              x="40"
              y="286"
              fill="var(--text-tertiary)"
              fontSize="10"
              fontFamily="var(--font-mono)"
              letterSpacing="0.06em"
            >
              EXTERNAL INTEGRATIONS &amp; DATA STORES (NOT SEPARATE BACKEND SERVICES)
            </text>

            <rect x="40" y="298" width="152" height="72" rx="7" fill="var(--bg-muted)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="116" y="320" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Firebase Auth</text>
            <text x="116" y="338" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Identity provider</text>
            <text x="116" y="355" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">+ MongoDB</text>

            <rect x="216" y="298" width="152" height="72" rx="7" fill="var(--bg-muted)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="292" y="320" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">MongoDB · Redis</text>
            <text x="292" y="338" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Upstash cache</text>
            <text x="292" y="355" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">+ Cloudinary media</text>

            <rect x="392" y="298" width="152" height="72" rx="7" fill="var(--bg-muted)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="468" y="320" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Razorpay</text>
            <text x="468" y="338" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Payments API</text>
            <text x="468" y="355" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">+ Dockerized runtime</text>

            <rect x="568" y="298" width="152" height="72" rx="7" fill="var(--bg-muted)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x="644" y="317" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)">Qdrant · Tavily</text>
            <text x="644" y="334" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">OpenRouter · Gemini</text>
            <text x="644" y="350" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">Cloudflare Workers AI</text>
            <text x="644" y="363" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9" fontFamily="var(--font-mono)">Private PDF RAG</text>
          </svg>
        </div>
        <figcaption className="mt-3 border-t border-border pt-2.5 font-mono text-[11px] text-ink-tertiary">
          Fig. 01 — NexusMind separates its 5 independent Express services from external model providers, storage, and SaaS integrations.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="tactile-frame overflow-hidden bg-muted/60 p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 760 250"
          fill="none"
          role="img"
          aria-labelledby="aisafe-arch-title aisafe-arch-desc"
          className="mx-auto block h-auto w-full min-w-[560px]"
        >
          <title id="aisafe-arch-title">AI Safe system architecture</title>
          <desc id="aisafe-arch-desc">
            The React 18 web frontend and Android AR client APK communicate with an
            independent Node.js and Express.js REST API using JWT and bcryptjs
            authentication, backed by MongoDB via Mongoose.
          </desc>

          <defs>
            <marker
              id="as-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--text-secondary)" />
            </marker>
            <marker
              id="as-arrow-teal"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent-secondary)" />
            </marker>
          </defs>

          {/* Web Frontend */}
          <rect x="28" y="34" width="210" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.6" />
          <text x="133" y="61" textAnchor="middle" fill="var(--text-primary)" fontSize="13.5" fontWeight="700" fontFamily="var(--font-display)">React 18 Web Client</text>
          <text x="133" y="79" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Vite · Tailwind CSS · Axios</text>
          <text x="133" y="95" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">React Router · QRCode · Vercel</text>

          {/* Android AR Client */}
          <rect x="28" y="140" width="210" height="76" rx="8" fill="var(--bg-surface)" stroke="var(--accent-sun)" strokeWidth="1.6" />
          <text x="133" y="167" textAnchor="middle" fill="var(--text-primary)" fontSize="13.5" fontWeight="700" fontFamily="var(--font-display)">Android AR Client</text>
          <text x="133" y="185" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Industrial safety AR prototype</text>
          <text x="133" y="201" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">APK via GitHub Releases</text>

          {/* Arrows to Backend */}
          <path d="M 238 72 H 294 V 114 H 308" stroke="var(--accent-secondary)" strokeWidth="1.6" markerEnd="url(#as-arrow-teal)" />
          <text x="272" y="64" textAnchor="middle" fill="var(--accent-secondary)" fontSize="9.5" fontFamily="var(--font-mono)">REST / JSON</text>

          <path d="M 238 178 H 294 V 136 H 308" stroke="var(--text-secondary)" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#as-arrow)" />
          <text x="272" y="196" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">Training flow</text>

          {/* Backend API */}
          <rect x="310" y="68" width="224" height="114" rx="8" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="2" />
          <text x="422" y="96" textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700" fontFamily="var(--font-display)">Node.js / Express API</text>
          <text x="422" y="114" textAnchor="middle" fill="var(--accent-primary)" fontSize="10" fontFamily="var(--font-mono)">Independent backend · Render</text>
          <line x1="336" y1="126" x2="508" y2="126" stroke="var(--border)" strokeWidth="1" />
          <text x="422" y="144" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">JWT + bcryptjs auth</text>
          <text x="422" y="160" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">QR cert verification</text>
          <text x="422" y="174" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.2" fontFamily="var(--font-mono)">GET /api/v1/health</text>

          {/* Arrow to MongoDB */}
          <line x1="534" y1="125" x2="584" y2="125" stroke="var(--text-secondary)" strokeWidth="1.6" markerEnd="url(#as-arrow)" />
          <text x="559" y="115" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">ODM</text>

          {/* MongoDB */}
          <rect x="586" y="84" width="146" height="82" rx="8" fill="var(--bg-muted)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="659" y="114" textAnchor="middle" fill="var(--text-primary)" fontSize="13.5" fontWeight="700" fontFamily="var(--font-display)">MongoDB</text>
          <text x="659" y="133" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Mongoose schemas</text>
          <text x="659" y="150" textAnchor="middle" fill="var(--text-tertiary)" fontSize="9.5" fontFamily="var(--font-mono)">Users &amp; certificates</text>
        </svg>
      </div>
      <figcaption className="mt-3 border-t border-border pt-2.5 font-mono text-[11px] text-ink-tertiary">
        Fig. 02 — AI Safe separates the React 18 web client, Android AR APK, Express REST API, and MongoDB database.
      </figcaption>
    </figure>
  );
}