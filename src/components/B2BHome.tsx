import { useEffect, useMemo, useRef, useState } from 'react';
import { ND_URL } from '../lib/data';
import { mountShatter } from '../lib/shatter';

/* B2B home: the first screen a bank, broker or insurer buyer sees.
   Pitch -> live NeuroCall signal -> proof -> their own loss numbers -> modules -> one next step. */

type Sector = 'bank' | 'broker' | 'insurer';

const SECTORS: Record<Sector, { label: string; eyebrow: string; sub: string; loss: number }> = {
  bank: {
    label: 'Bank',
    eyebrow: 'For bank contact centres in India',
    sub: "A customer's voice can be copied from a 30-second reel. Your agents can't hear the difference. NeuroCall can, live, before the money moves.",
    loss: 1850000,
  },
  broker: {
    label: 'Broker',
    eyebrow: 'For broker dealing desks in India',
    sub: 'Your dealers place trades on a voice instruction. That voice can now be cloned. NeuroCall flags it mid-call, before the order or the payout goes through.',
    loss: 4200000,
  },
  insurer: {
    label: 'Insurer',
    eyebrow: 'For insurance claims and servicing lines in India',
    sub: "Payout accounts get changed over the phone. A policyholder's voice can be cloned. NeuroCall flags it before the claim is paid to the wrong account.",
    loss: 1460000,
  },
};

const MODULES = [
  { href: '#/banking', chip: 'Agent drill', title: 'Call Simulator', desc: 'Take a cloned "customer" call, see what the mistake costs, then replay it with NeuroCall\'s signal on.', big: true },
  { href: '#/arena', chip: '6 patterns', title: 'Fraud Scenarios', desc: 'CEO fraud, account takeover, fake support and more, plus a genuine call to test false alarms.' },
  { href: '#/voice', chip: 'Blind A/B', title: 'Voice Test', desc: 'Real human or AI? See whether your team can hear the difference.' },
  { href: '#/forensics', chip: 'NeuroDetect', title: 'Forensics', desc: 'Investigate manipulated claims evidence and documents.' },
  { href: '#/visual', chip: 'NeuroVerify', title: 'Visual KYC', desc: 'Spot deepfake faces before they open an account.' },
];

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const BENCH_ACCURACY = 0.9993; // Podonos benchmark, used as a rough catch rate

function readSector(): Sector {
  try {
    const s = localStorage.getItem('nd_sector');
    if (s === 'bank' || s === 'broker' || s === 'insurer') return s;
  } catch { /* storage unavailable */ }
  return 'bank';
}

export function B2BHome() {
  const [sector, setSector] = useState<Sector>(readSector);
  const S = SECTORS[sector];

  // shattering voice wave
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => (canvasRef.current ? mountShatter(canvasRef.current) : undefined), []);

  // calculator
  const [calls, setCalls] = useState(20000);
  const [attempts, setAttempts] = useState(2);
  const [loss, setLoss] = useState(S.loss);
  const [catchRate, setCatchRate] = useState(30);
  useEffect(() => {
    setLoss(SECTORS[sector].loss);
    try { localStorage.setItem('nd_sector', sector); } catch { /* ignore */ }
  }, [sector]);
  const { yearlyLoss, avoidable } = useMemo(() => {
    const yearlyAttempts = calls * 12 * (attempts / 10000);
    const succeed = yearlyAttempts * (1 - catchRate / 100);
    return { yearlyLoss: succeed * loss, avoidable: Math.max(0, succeed - yearlyAttempts * (1 - BENCH_ACCURACY)) * loss };
  }, [calls, attempts, loss, catchRate]);

  return (
    <section className="ndh">
      <div className="ndh-hero">
        <div>
          <div className="ndh-eyebrow"><span className="ndh-dot" />{S.eyebrow}</div>
          <h1 className="ndh-h1">Your next high-value call<br />could be a <em>clone.</em></h1>
          <p className="ndh-sub">{S.sub}</p>
          <div className="ndh-seg" role="tablist" aria-label="Choose your sector">
            {(Object.keys(SECTORS) as Sector[]).map((k) => (
              <button key={k} role="tab" aria-selected={k === sector} className={k === sector ? 'on' : ''} onClick={() => setSector(k)}>{SECTORS[k].label}</button>
            ))}
          </div>
          <div className="ndh-cta">
            <a className="btn btn-primary" href="#/banking">▶ Run the agent drill</a>
            <a className="btn btn-ghost" href="#/arena">Browse fraud scenarios</a>
          </div>
        </div>

        <div className="ndh-shatter">
          <canvas ref={canvasRef} aria-label="A sound wave made of particles that breaks apart under the cursor" />
          <div className="ndh-sh-cap">
            <b>A cloned voice looks whole.</b>
            <span>Move your cursor through it, or tap it. NeuroCall finds the cracks while the call is still live.</span>
          </div>
        </div>
      </div>

      <div className="ndh-grid2">
        <div className="ndh-card">
          <div className="label">What one cloned call costs you</div>
          <div className="ndh-calc">
            <label>High-risk calls / month <output>{calls.toLocaleString('en-IN')}</output>
              <input type="range" min={1000} max={500000} step={1000} value={calls} onChange={(e) => setCalls(+e.target.value)} /></label>
            <label>Clone attempts per 10,000 <output>{attempts}</output>
              <input type="range" min={1} max={50} value={attempts} onChange={(e) => setAttempts(+e.target.value)} /></label>
            <label>Avg. loss per successful call <output>{inr(loss)}</output>
              <input type="range" min={50000} max={5000000} step={50000} value={loss} onChange={(e) => setLoss(+e.target.value)} /></label>
            <label>Share your agents catch by ear <output>{catchRate}%</output>
              <input type="range" min={0} max={90} step={5} value={catchRate} onChange={(e) => setCatchRate(+e.target.value)} /></label>
          </div>
          <div className="ndh-out">
            <div><small>Yearly loss today</small><b className="red">{inr(yearlyLoss)}</b></div>
            <div><small>Avoidable with NeuroCall*</small><b className="green">{inr(avoidable)}</b></div>
          </div>
          <small className="ndh-fine">Defaults are placeholders: use your fraud team's numbers. *Uses the 99.93% benchmark accuracy as a rough catch rate and assumes agents act on the signal.</small>
        </div>
        <div className="ndh-card">
          <div className="label">Where it fits in your call flow</div>
          <ol className="ndh-steps">
            <li><b>Customer calls</b><span>Contact centre, dealing desk or claims line, as today.</span></li>
            <li><b>NeuroCall listens</b><span>Your telephony sends a copy of the audio. The caller notices nothing.</span></li>
            <li><b>Live check</b><span>The voice is scored during the call, not in tomorrow's report.</span></li>
            <li><b>Agent decides</b><span>Carry on, step up to OTP or callback, or route to fraud.</span></li>
          </ol>
          <div className="ndh-now">
            <span><b>+149%</b> synthetic voice attacks on banks</span>
            <span><b>+475%</b> on insurers</span>
            <span><b>1,300%</b> rise in deepfake fraud, 2024</span>
          </div>
          <small className="ndh-fine">Source: Pindrop 2025 Voice Intelligence &amp; Security Report.</small>
        </div>
      </div>

      <div className="ndh-head"><h2>Train your team. Test the tech.</h2><span className="label">Every module is a simulation · fictional data</span></div>
      <div className="ndh-mods">
        {MODULES.map((m) => (
          <a key={m.href} href={m.href} className={`ndh-mod ${m.big ? 'big' : ''}`}>
            <span className="chip">{m.chip}</span>
            <h3>{m.title}</h3>
            <p>{m.desc}</p>
            {m.big && <span className="ndh-go">Start drill →</span>}
          </a>
        ))}
      </div>

      <div className="ndh-final">
        <div>
          <h2>Run it on <em>your</em> calls.</h2>
          <p>A 15-minute call, then a pilot on your own recorded calls. Live within 24 hours, on Neural Defend's cloud or yours.</p>
        </div>
        <a className="btn btn-primary" href={ND_URL} target="_blank" rel="noreferrer">Book a 15-minute demo →</a>
      </div>
    </section>
  );
}
