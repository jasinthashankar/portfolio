import {
  Activity,
  CheckCircle2,
  Cpu,
  Database,
  FileLock2,
  GitBranch,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
  UtensilsCrossed,
} from 'lucide-react';

export function LoopMockup() {
  return (
    <div className="relative overflow-hidden border border-[#695CFF]/30 bg-[#080B16] p-4 shadow-2xl">
      <div className="mb-3.5 flex items-center justify-between border-b border-[#B9A9FF]/12 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 bg-[#695CFF]" />
          <span className="font-mono-tech text-[10px] text-[#B9A9FF]">
            loop.workspace // tenant-alpha
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono-tech text-[9px]">
          <span className="border border-[#695CFF]/45 bg-[#695CFF]/20 px-2 py-0.5 font-semibold text-[#F4F3FF]">
            ADMIN
          </span>
          <span className="border border-[#B9A9FF]/15 bg-[#101629] px-2 py-0.5 text-[#8E9BB8]">
            ANALYST
          </span>
          <span className="border border-[#B9A9FF]/15 bg-[#101629] px-2 py-0.5 text-[#8E9BB8]">
            VIEWER
          </span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-12 border border-[#B9A9FF]/12 bg-[#101629]/85 p-3 sm:col-span-7">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8E9BB8]">
              Sentiment &amp; Theme Classification
            </span>
            <Activity className="h-3.5 w-3.5 text-[#B9A9FF]" />
          </div>
          <div className="space-y-2.5">
            <div>
              <div className="mb-1 flex justify-between text-[11px]">
                <span className="text-[#F4F3FF]">Onboarding UX</span>
                <span className="font-mono-tech text-[#42D9FF]">Positive</span>
              </div>
              <div className="h-1.5 w-full bg-[#080B16]">
                <div className="h-full w-[78%] bg-gradient-to-r from-[#695CFF] to-[#42D9FF]" />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[11px]">
                <span className="text-[#F4F3FF]">API Latency Reports</span>
                <span className="font-mono-tech text-[#B9A9FF]">Mixed</span>
              </div>
              <div className="h-1.5 w-full bg-[#080B16]">
                <div className="h-full w-[48%] bg-[#B9A9FF]/80" />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[11px]">
                <span className="text-[#F4F3FF]">CSV Export Requests</span>
                <span className="font-mono-tech text-[#8E9BB8]">Neutral</span>
              </div>
              <div className="h-1.5 w-full bg-[#080B16]">
                <div className="h-full w-[62%] bg-[#8E9BB8]/60" />
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 flex flex-col justify-between border border-[#B9A9FF]/12 bg-[#101629]/85 p-3 sm:col-span-5">
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8E9BB8]">
            Model Routing
          </span>
          <div className="my-2 space-y-1.5 font-mono-tech text-[10px]">
            <div className="flex items-center justify-between border border-[#695CFF]/45 bg-[#695CFF]/20 px-2 py-1 text-[#F4F3FF]">
              <span>1. Claude</span>
              <span className="text-[#B9A9FF]">PRIMARY</span>
            </div>
            <div className="flex items-center justify-between border border-[#B9A9FF]/12 bg-[#080B16] px-2 py-1 text-[#A7B3CE]">
              <span>2. Gemini</span>
              <span>FALLBACK</span>
            </div>
            <div className="flex items-center justify-between border border-[#B9A9FF]/12 bg-[#080B16] px-2 py-1 text-[#8E9BB8]">
              <span>3. Local LLM</span>
              <span>OFFLINE</span>
            </div>
          </div>
          <span className="font-mono-tech text-[9px] text-[#8E9BB8]">
            384-d Embeddings + TF-IDF
          </span>
        </div>
      </div>

      <div className="mt-3 border border-[#695CFF]/35 bg-gradient-to-r from-[#695CFF]/15 to-[#101629] p-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#B9A9FF]">
            <Sparkles className="h-3 w-3 text-[#695CFF]" />
            Hybrid RAG Query
          </span>
          <span className="inline-flex items-center gap-1 border border-[#42D9FF]/30 bg-[#080B16] px-2 py-0.5 font-mono-tech text-[9px] text-[#42D9FF]">
            <ShieldCheck className="h-2.5 w-2.5" />
            Refusal Guardrail
          </span>
        </div>
        <p className="mt-2 text-xs font-medium text-[#F4F3FF]">
          &ldquo;What top billing issues appeared in Q3 CSV imports?&rdquo;
        </p>
        <p className="mt-1 text-[11px] leading-relaxed text-[#A7B3CE]">
          Retrieved 12 grounded feedback chunks across tenant-alpha; top cluster highlights invoice webhook delays and seat proration clarity.
        </p>
      </div>
    </div>
  );
}

export function DevFinderMockup() {
  return (
    <div className="relative overflow-hidden border border-[#42D9FF]/30 bg-[#080B16] p-4 shadow-2xl">
      <div className="mb-3.5 flex items-center justify-between border-b border-[#42D9FF]/15 pb-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-[#42D9FF]" />
          <span className="font-mono-tech text-[10px] text-[#F4F3FF]">
            devfinder.app // discovery feed
          </span>
        </div>
        <span className="inline-flex items-center gap-1 border border-[#42D9FF]/35 bg-[#42D9FF]/12 px-2 py-0.5 font-mono-tech text-[9px] text-[#42D9FF]">
          <Lock className="h-2.5 w-2.5" />
          GitHub OAuth + RLS
        </span>
      </div>

      <div className="space-y-2.5">
        <div className="border border-[#42D9FF]/30 bg-gradient-to-br from-[#0F1B33] to-[#101629] p-3.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#42D9FF]">
              <Sparkles className="h-3 w-3" />
              Groq AI Recommendation
            </span>
            <span className="font-mono-tech text-[9px] text-[#8E9BB8]">
              FastAPI + APScheduler
            </span>
          </div>
          <p className="mt-1.5 font-display text-xs font-bold text-[#F4F3FF]">
            Full-Stack AI Internships &amp; Trending Python Repositories
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {['Remote Jobs', 'GitHub Trending', 'Resend Alerts'].map((tag) => (
              <span
                key={tag}
                className="border border-[#42D9FF]/20 bg-[#080B16] px-2 py-0.5 font-mono-tech text-[9px] text-[#B9A9FF]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="border border-[#B9A9FF]/15 bg-[#101629] p-3">
            <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#8E9BB8]">
              <GitBranch className="h-3 w-3 text-[#42D9FF]" />
              <span>Trending Repo</span>
            </div>
            <p className="mt-1.5 text-xs font-semibold text-[#F4F3FF]">
              fastapi / pydantic-ai
            </p>
            <p className="mt-0.5 font-mono-tech text-[10px] text-[#8E9BB8]">
              Python · Live Sync
            </p>
          </div>

          <div className="border border-[#B9A9FF]/15 bg-[#101629] p-3">
            <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#8E9BB8]">
              <Database className="h-3 w-3 text-[#695CFF]" />
              <span>API Protection</span>
            </div>
            <p className="mt-1.5 text-xs font-semibold text-[#F4F3FF]">
              SlowAPI Rate Limit
            </p>
            <p className="mt-0.5 font-mono-tech text-[10px] text-[#8E9BB8]">
              Supabase PostgreSQL
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DclcMockup() {
  return (
    <div className="relative overflow-hidden border border-[#B9A9FF]/30 bg-[#080B16] p-4 shadow-2xl">
      <div className="mb-3.5 flex items-center justify-between border-b border-[#B9A9FF]/15 pb-2.5">
        <span className="font-mono-tech text-[10px] text-[#B9A9FF]">
          dclc.pipeline // neural delta deduplication
        </span>
        <span className="inline-flex items-center gap-1 border border-[#42D9FF]/35 bg-[#42D9FF]/12 px-2 py-0.5 font-mono-tech text-[9px] font-semibold text-[#42D9FF]">
          <CheckCircle2 className="h-2.5 w-2.5" />
          269/269 Pytests
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          { step: '01', name: 'FastCDC', desc: 'Chunking' },
          { step: '02', name: 'Transformer', desc: 'Contrastive' },
          { step: '03', name: 'BallTree', desc: 'Retrieval' },
        ].map((stage) => (
          <div
            key={stage.step}
            className="border border-[#B9A9FF]/15 bg-[#101629] p-2.5"
          >
            <span className="font-mono-tech text-[9px] text-[#42D9FF]">
              {stage.step}
            </span>
            <p className="mt-0.5 font-display text-xs font-bold text-[#F4F3FF]">
              {stage.name}
            </p>
            <p className="font-mono-tech text-[9px] text-[#8E9BB8]">
              {stage.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 border border-[#B9A9FF]/15 bg-[#101629] p-3.5">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#B9A9FF]">
            <Cpu className="h-3 w-3 text-[#695CFF]" />
            Reported Storage Savings
          </span>
          <span className="font-mono-tech text-[10px] font-semibold text-[#42D9FF]">
            8.19x Compression
          </span>
        </div>

        <div className="space-y-2.5">
          <div>
            <div className="mb-1 flex justify-between text-[11px]">
              <span className="font-medium text-[#F4F3FF]">DCLC (Neural Delta)</span>
              <span className="font-mono-tech font-semibold text-[#42D9FF]">
                87.8%
              </span>
            </div>
            <div className="h-2 w-full bg-[#080B16]">
              <div className="h-full w-[87.8%] bg-gradient-to-r from-[#695CFF] via-[#B9A9FF] to-[#42D9FF]" />
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-[11px]">
              <span className="text-[#8E9BB8]">Exact Deduplication</span>
              <span className="font-mono-tech text-[#A7B3CE]">84.5%</span>
            </div>
            <div className="h-2 w-full bg-[#080B16]">
              <div className="h-full w-[84.5%] bg-[#8E9BB8]/40" />
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-[#B9A9FF]/10 pt-2 font-mono-tech text-[10px] text-[#8E9BB8]">
          <span>Restoration Integrity</span>
          <span className="text-[#42D9FF]">100% Bit-Exact</span>
        </div>
      </div>
    </div>
  );
}

export function VaultShareMockup() {
  return (
    <div className="relative overflow-hidden border border-[#2EE6C5]/30 bg-[#080B16] p-4 shadow-2xl">
      <div className="mb-3.5 flex items-center justify-between border-b border-[#2EE6C5]/15 pb-2.5">
        <div className="flex items-center gap-2">
          <FileLock2 className="h-3.5 w-3.5 text-[#2EE6C5]" />
          <span className="font-mono-tech text-[10px] text-[#F4F3FF]">
            vaultshare // controlled file sharing
          </span>
        </div>
        <span className="border border-[#2EE6C5]/35 bg-[#2EE6C5]/12 px-2 py-0.5 font-mono-tech text-[9px] text-[#2EE6C5]">
          Helmet + bcrypt + JWT
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="border border-[#B9A9FF]/15 bg-[#101629] p-3">
          <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#8E9BB8]">
            Persistence Layer
          </span>
          <p className="mt-1 font-display text-sm font-bold text-[#F4F3FF]">
            Supabase Storage
          </p>
          <p className="mt-0.5 font-mono-tech text-[10px] text-[#2EE6C5]">
            PostgreSQL Migrated
          </p>
        </div>

        <div className="border border-[#B9A9FF]/15 bg-[#101629] p-3">
          <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[#8E9BB8]">
            Upload Hardening
          </span>
          <p className="mt-1 font-display text-sm font-bold text-[#F4F3FF]">
            Multer Pipeline
          </p>
          <p className="mt-0.5 font-mono-tech text-[10px] text-[#B9A9FF]">
            Audit Logged
          </p>
        </div>
      </div>

      {/* Audit Analytics Bars */}
      <div className="mt-3 border border-[#2EE6C5]/20 bg-[#101629] p-3">
        <div className="mb-2 flex items-center justify-between font-mono-tech text-[10px]">
          <span className="text-[#8E9BB8]">Chart.js Access Telemetry</span>
          <span className="text-[#2EE6C5]">Render Production</span>
        </div>
        <div className="flex h-14 items-end gap-1.5 pt-2">
          {[38, 62, 48, 84, 70, 92, 65, 78].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 bg-gradient-to-t from-[#695CFF]/60 to-[#2EE6C5]/90"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TableFlowMockup() {
  return (
    <div className="relative overflow-hidden border border-[#8B7EFF]/30 bg-[#080B16] p-4 shadow-2xl">
      <div className="mb-3.5 flex items-center justify-between border-b border-[#8B7EFF]/15 pb-2.5">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="h-3.5 w-3.5 text-[#8B7EFF]" />
          <span className="font-mono-tech text-[10px] text-[#F4F3FF]">
            tableflow // ops console
          </span>
        </div>
        <span className="border border-[#8B7EFF]/40 bg-[#8B7EFF]/15 px-2 py-0.5 font-mono-tech text-[9px] text-[#B9A9FF]">
          HTTP-Only JWT + Zod
        </span>
      </div>

      {/* Floor Table Grid */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { table: 'T-01', state: 'Occupied', color: 'border-[#695CFF]/50 text-[#B9A9FF]' },
          { table: 'T-02', state: 'Reserved', color: 'border-[#42D9FF]/50 text-[#42D9FF]' },
          { table: 'T-03', state: 'Available', color: 'border-[#2EE6C5]/40 text-[#2EE6C5]' },
        ].map((item) => (
          <div
            key={item.table}
            className={`border bg-[#101629] p-2.5 ${item.color}`}
          >
            <p className="font-display text-xs font-bold text-[#F4F3FF]">
              {item.table}
            </p>
            <p className="mt-0.5 font-mono-tech text-[9px]">{item.state}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="border border-[#B9A9FF]/12 bg-[#101629] p-3">
          <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#8E9BB8]">
            <Users className="h-3 w-3 text-[#42D9FF]" />
            <span>Waitlist Queue</span>
          </div>
          <p className="mt-1 text-xs font-semibold text-[#F4F3FF]">
            Live Party Dispatch
          </p>
        </div>

        <div className="border border-[#B9A9FF]/12 bg-[#101629] p-3">
          <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#8E9BB8]">
            <ShieldCheck className="h-3 w-3 text-[#695CFF]" />
            <span>Service Tickets</span>
          </div>
          <p className="mt-1 text-xs font-semibold text-[#F4F3FF]">
            Server-Side RBAC
          </p>
        </div>
      </div>
    </div>
  );
}
