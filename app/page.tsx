import type { CSSProperties } from 'react';
import { CopyEmail } from '@/components/CopyEmail';
import { InkMark } from '@/components/InkMark';
import { Motion } from '@/components/Motion';
import { NameSlot } from '@/components/NameSlot';
import { Nav } from '@/components/Nav';
import { Roll } from '@/components/Roll';
import { PortraitTile } from '@/components/PortraitTile';

const RESUME_URL = 'https://drive.google.com/file/d/1cHR0VBa89xqoUbnsBkWa3HLdmQr659AV/view';
const LEETCODE_URL = 'https://leetcode.com/u/priyankar_majumdar';
const EMAIL = 'priyankar.majumdar1206@gmail.com';

type Cover = { image: string; fit?: 'cover' | 'contain' } | { tone: 'ink' | 'cobalt' | 'accent' | 'cherub' };

const cases: {
  number: string;
  title: string;
  kind: string;
  outcome: string;
  stack: string[];
  github: string;
  live?: string;
  liveLabel?: string;
  jpTag: string;
  cover: Cover;
  tilt: number;
  drop: number;
}[] = [
  {
    number: '01',
    title: 'Agent Harness',
    kind: 'parallel coding agents, dec 2026',
    outcome:
      'Runs many autonomous coding agents at once, each in its own Docker or E2B sandbox; a patch ships only after the harness re-runs the tests itself. A warm pool hands out a sandbox in 2.1 s (p50) at 100 agents, against a 20.8 s cold boot.',
    stack: ['Python', 'FastAPI', 'asyncio', 'React', 'Docker', 'E2B', 'Gemini'],
    github: 'https://github.com/Sushitrashhhh/ai-coding-harness',
    jpTag: '並列エージェント // HARNESS',
    cover: { image: '/work/agent-harness.jpg' },
    tilt: -3,
    drop: 0,
  },
  {
    number: '02',
    title: 'mi',
    kind: 'desktop assistant in rust, nov 2026',
    outcome:
      'A system-level assistant that ships as one binary: push-to-talk voice with local whisper.cpp, screen understanding, a 21-tool agent loop that asks before anything risky, and persistent memory. 69 tests passing.',
    stack: ['Rust', 'egui', 'whisper.cpp', 'Kokoro TTS', 'Gemini'],
    github: 'https://github.com/Sushitrashhhh/mi',
    jpTag: '常駐アシスタント // RUST',
    cover: { image: '/work/mi-terminal.jpg' },
    tilt: 4,
    drop: 9,
  },
  {
    number: '03',
    title: 'IP-SAKTI Sahayak',
    kind: 'grounded legal rag, sep 2026',
    outcome:
      'A chat assistant for Indian IP and AYUSH regulation that cites the provision behind every answer and abstains when its corpus has no authority; a deterministic rule engine, not the model, decides every legal outcome.',
    stack: ['Python', 'FastAPI', 'PyMuPDF', 'rapidfuzz', 'RAG'],
    github: 'https://github.com/Sushitrashhhh/IP-SAKTI-Sahayak',
    jpTag: '根拠検索 // RAG',
    cover: { image: '/work/ip-sakti-compile.jpg' },
    tilt: -2,
    drop: 3,
  },
  {
    number: '04',
    title: 'Token-Efficient Agent',
    kind: 'team project, amd developer hackathon, jul 2026',
    outcome:
      'A routing agent that classifies each task locally at zero token cost, then answers in a single Fireworks AI call: 89.5% accuracy inside a strict 5,333-token cap, ranked #51 of 4,894 teams.',
    stack: ['Python', 'Fireworks AI', 'Docker'],
    github: 'https://github.com/Sushitrashhhh/amd-hackathon',
    jpTag: 'トークン効率 // AMD',
    cover: { image: '/work/amd-token-caps.jpg' },
    tilt: 5,
    drop: 12,
  },
  {
    number: '05',
    title: 'CompactPy',
    kind: 'context compression library, jun 2026',
    outcome:
      'Multi-evolutionary memory-compression framework killing RAG token bloat; custom lifecycle scoring (0.4I+0.3U+0.2R+0.1F) runs promotion and eviction at sub-50ms.',
    stack: ['Python', 'tiktoken', 'NetworkX', 'SentenceTransformers'],
    github: 'https://github.com/Sushitrashhhh/CompactPy',
    live: 'https://pypi.org/project/compactpy',
    liveLabel: 'pypi',
    jpTag: '圧縮アルゴリズム // RAG',
    cover: { image: '/work/compactpy-curve.png', fit: 'contain' },
    tilt: -4,
    drop: 5,
  },
  {
    number: '06',
    title: 'ZOD',
    kind: 'security research in c, may 2026',
    outcome:
      'A from-scratch study of the ZIP format: packed header structs, a hand-written CRC32 and deliberately extreme archive metadata, examined only inside an isolated, air-gapped VM.',
    stack: ['C', 'Make', 'ZIP specification'],
    github: 'https://github.com/Sushitrashhhh/ZOD',
    jpTag: '形式解析 // SECURITY',
    cover: { image: '/work/zod-header.jpg' },
    tilt: 2,
    drop: 10,
  },
];

const disciplines = [
  ['ai', 'agents'],
  ['rag', 'pipelines'],
  ['llm', 'inference'],
  ['computer', 'vision'],
  ['full-stack'],
  ['rust', 'systems'],
  ['mlops'],
];

const faqs: { q: string[]; a: string }[] = [
  {
    q: ['what do you', 'actually build?'],
    a: 'ML systems end to end: agents, RAG pipelines and inference APIs, plus the web apps around them.',
  },
  {
    q: ['where are you', 'right now?'],
    a: 'Final year of a B.Tech in CSE at Maharshi Dayanand University (2023 to 2027), based in Delhi-NCR.',
  },
  {
    q: ['where have', 'you worked?'],
    a: 'ML Intern at Sentix Security, Nov 2025 to May 2026: a Pinecone/Milvus pipeline that cut threat-detection retrieval latency 30%+, prompt-cached LLM inference on async FastAPI, and GCP CI/CD with retraining triggers. Before that, Technical Executive at Internware, IITM Janakpuri.',
  },
  {
    q: ['can you', 'prove it?'],
    a: '#51 of 4,894 teams at the AMD Developer Hackathon. 7th of 50 at the Smart India Hackathon North India regional, then nationals. Hundreds of LeetCode problems solved.',
  },
  {
    q: ['what is your', 'stack?'],
    a: 'Python, PyTorch and FastAPI for the models; Next.js and TypeScript for the interface; Rust when it has to be one binary; Docker and E2B when it has to be isolated.',
  },
  {
    q: ['how do you', 'like to work?'],
    a: 'Production-grade inference, minimal latency, clean system design.',
  },
];

const socials: [string, string][] = [
  ['linkedin', 'https://linkedin.com/in/priyankar-majumdar'],
  ['github', 'https://github.com/Sushitrashhhh'],
  ['leetcode', LEETCODE_URL],
  ['resume', RESUME_URL],
  ['mail', `mailto:${EMAIL}`],
];

const BYLINE = 'an ai/ml engineer who ships agents, rag and rust.';

function Cover({ cover, title }: { cover: Cover; title: string }) {
  if ('image' in cover) {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover.image} alt="" className={cover.fit === 'contain' ? 'is-contain' : ''} loading="lazy" />
        <span className="wtile-tag micro">{title}</span>
      </>
    );
  }
  return <span className="wtile-title">{title}</span>;
}

export default function Home() {
  return (
    <>
      <Nav />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="top">
            {/* HERO */}
            <section className="hero" aria-label="hello, meet priyankar">
              <div className="hero-row">
                <p className="display hero-word hero-word--hello" style={{ '--i': 0 } as CSSProperties}>
                  <span className="hero-word__txt">hello</span>
                </p>
                <div className="hero-word--stranger">
                  <NameSlot />
                </div>
              </div>

              <PortraitTile />

              <div className="hero-row hero-row--bottom">
                <p className="display hero-word hero-word--meet" style={{ '--i': 2 } as CSSProperties}>
                  <span className="hero-word__txt">meet</span>
                </p>
                <div className="hero-right">
                  <p className="hero-byline">
                    <span className="sr-only">{BYLINE}</span>
                    <span aria-hidden="true">
                      {Array.from(BYLINE).map((c, i) => (
                        <span className="hero-byline__c" key={i} style={{ '--t': i } as CSSProperties}>
                          {c}
                        </span>
                      ))}
                      <span className="hero-byline__caret" />
                    </span>
                  </p>
                  <h1 className="display hero-word hero-word--name" style={{ '--i': 3 } as CSSProperties}>
                    <span className="hero-word__txt">priyankar</span>
                  </h1>
                </div>
              </div>
            </section>

            {/* PROOF */}
            <section className="proof" aria-labelledby="proof-title">
              <p className="micro accent proof-kicker">amd developer hackathon, act ii</p>
              <h2 className="display proof-figure" id="proof-title">
                #51
              </h2>
              <p className="display proof-line proof-of">of 4,894 teams. top 1%.</p>
              <p className="proof-line proof-note">
                A token-efficient LLM routing agent, built with my team: 89.5% accuracy inside a strict 5,333-token cap.
              </p>
            </section>

            {/* SERVICES */}
            <section className="sfold" id="about" aria-labelledby="sfold-title">
              <div className="sfold-copy">
                <h2 className="display sfold-head" id="sfold-title">
                  i build ml systems that ship.
                </h2>
                <p className="sfold-body">
                  Builds at the intersection of applied ML and full-stack engineering: RAG pipelines, computer-vision
                  diagnostics, and real-time collaborative web apps. Most recently a Machine Learning Engineer Intern at
                  Sentix Security (Nov 2025 to May 2026), shipping vector-search infrastructure and LLM inference systems
                  for threat detection. Ranked top 1% globally at the AMD Developer Hackathon and top 7 nationally at
                  Smart India Hackathon.
                </p>
                <a className="sfold-btn micro" href="#work">
                  <span aria-hidden="true">[</span>
                  <Roll text="see the work" />
                  <span aria-hidden="true">]</span>
                </a>
              </div>
              <ul className="sfold-list">
                {disciplines.map((words) => (
                  <li className="sfold-item display" key={words.join(' ')}>
                    {words.map((w) => (
                      <span className="sfold-w" key={w}>
                        {w}
                      </span>
                    ))}
                  </li>
                ))}
              </ul>
            </section>

            {/* WORK PILE */}
            <section className="wstrip" id="work" aria-labelledby="wstrip-title">
              <h2 className="display wstrip-head" id="wstrip-title">
                work i&apos;m proud of<span className="accent">.</span>
              </h2>
              <ul className="wstrip-pile">
                {cases.map((c, i) => (
                  <li
                    className="wtile"
                    key={c.number}
                    style={{ '--i': i, '--tilt': `${c.tilt}deg`, '--drop': c.drop } as CSSProperties}
                  >
                    <a
                      className={`wtile-frame ${'tone' in c.cover ? `tone-${c.cover.tone}` : 'has-image'}`}
                      href={`#case-${c.number}`}
                      aria-label={`${c.title}: read the case file`}
                    >
                      <span className="wtile-kind micro">{c.number}</span>
                      <Cover cover={c.cover} title={c.title} />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {/* CASE FILES */}
            <section className="cases" aria-labelledby="cases-title">
              <h2 className="micro accent" id="cases-title">
                the case files
              </h2>
              <ol className="case-list">
                {cases.map((c) => (
                  <li className="case" id={`case-${c.number}`} key={c.number} data-reveal>
                    <p className="micro case-idx accent">{c.number}</p>
                    <div className="case-head">
                      <h3 className="display case-title">{c.title}</h3>
                      <p className="micro case-kind">{c.kind}</p>
                    </div>
                    <div className="case-body">
                      <p>{c.outcome}</p>
                      <p className="micro case-stack">{c.stack.join(' / ')}</p>
                      <p className="case-links micro">
                        <a href={c.github} target="_blank" rel="noreferrer">
                          <span aria-hidden="true">[</span>
                          <Roll text="source" />
                          <span aria-hidden="true">]</span>
                        </a>
                        {c.live && (
                          <a href={c.live} target="_blank" rel="noreferrer">
                            <span aria-hidden="true">[</span>
                            <Roll text={c.liveLabel ?? 'live'} />
                            <span aria-hidden="true">]</span>
                          </a>
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* FAQ */}
            <section className="faq" id="faqs" aria-labelledby="faq-title">
              <h2 className="display faq-head-title" id="faq-title" data-reveal>
                before you ask<span className="accent">...</span>
              </h2>
              <ol className="faq-grid">
                {faqs.map((f, i) => (
                  <li className="faq-card" key={f.q.join(' ')} data-reveal style={{ '--i': i } as CSSProperties}>
                    <p className="micro accent">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="display faq-q">
                      {f.q.map((line) => (
                        <span className="faq-q-line" key={line}>
                          {line}
                        </span>
                      ))}
                    </h3>
                    <p className="faq-a">{f.a}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* HIRE */}
            <section className="hli" id="hire" aria-labelledby="hli-title">
              <a className="hli-stage" href={`mailto:${EMAIL}`}>
                <span className="sr-only" id="hli-title">
                  Let&apos;s build something real: email Priyankar
                </span>
                <span className="display hli-line hli-line--1" aria-hidden="true">
                  let&apos;s build
                </span>
                <span className="display hli-line hli-line--2 accent" aria-hidden="true">
                  something
                </span>
                <span className="display hli-line hli-line--3" aria-hidden="true">
                  real<span className="accent">.</span>
                </span>
                <span className="micro hli-mail" aria-hidden="true">
                  {EMAIL}
                </span>
              </a>
            </section>
          </main>

          <footer className="site-footer">
            <a className="f-top micro" href="#top">
              <span aria-hidden="true">[</span>
              <Roll text="back to top" />
              <span aria-hidden="true">]</span>
            </a>
            <div className="f-grid">
              <div className="f-id">
                <p className="f-logo">
                  <InkMark text="fuck normal" />
                </p>
                <p className="f-convo">Open to ML engineering and full-stack roles. Say hello.</p>
              </div>
              <ul className="f-social">
                {socials.map(([label, href]) => (
                  <li key={label}>
                    <a
                      className="label"
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    >
                      <Roll text={label} />
                    </a>
                  </li>
                ))}
                <li>
                  <CopyEmail />
                </li>
              </ul>
            </div>
            <p className="f-legal micro">© 2026 priyankar majumdar, delhi-ncr</p>
          </footer>
        </div>
      </div>
      <Motion />
    </>
  );
}
