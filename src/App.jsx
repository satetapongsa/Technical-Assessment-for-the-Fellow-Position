import { useCallback, useEffect, useRef, useState } from 'react';
import { DURATION_MS, PHASES, POSITION } from './data';
import Phase from './components/Phase';
import { useProtection } from './protect';
import Admin from './components/Admin';

const KEY = 'ist-state-v1';
const initial = { stage: 'welcome', phase: 0, endAt: {}, answers: {}, finished: false, candidate: { name: '', email: '' } };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const load = () => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    return s && typeof s === 'object' ? { ...initial, ...s } : initial;
  } catch {
    return initial;
  }
};

async function submitResult(candidate, answers) {
  const url = import.meta.env.VITE_SUBMIT_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ submittedAt: new Date().toISOString(), position: POSITION, candidate, answers }),
    });
  } catch {
    /* result stays in local storage */
  }
}

function Exam() {
  const [state, setState] = useState(load);
  const { locked, devtools } = useProtection();
  const sent = useRef(false);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  const { stage, phase, endAt, answers } = state;
  const current = PHASES[phase];
  const { name, email } = state.candidate;
  const canStart = name.trim().length > 1 && EMAIL_RE.test(email.trim());
  const setCandidate = (k, v) => setState((s) => ({ ...s, candidate: { ...s.candidate, [k]: v } }));

  const setAnswer = useCallback((id, v) => {
    setState((s) => ({ ...s, answers: { ...s.answers, [id]: v } }));
  }, []);

  const start = () => setState((s) => ({ ...s, endAt: { ...s.endAt, [PHASES[s.phase].id]: Date.now() + DURATION_MS } }));

  const finishPhase = useCallback(() => {
    setState((s) => {
      const next = s.phase + 1;
      return next >= PHASES.length ? { ...s, stage: 'done', finished: true } : { ...s, phase: next };
    });
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (stage === 'done' && !sent.current) {
      sent.current = true;
      submitResult(state.candidate, answers);
    }
  }, [stage, answers, state.candidate]);

  let body;
  if (stage === 'welcome') {
    body = (
      <div className="card center">
        <h1 className="title">แบบทดสอบความสามารถ</h1>
        <p className="position">
          เพื่อคัดเลือกเข้ารับการทำงานในตำแหน่ง <strong>{POSITION}</strong>
        </p>
        <ol className="steps">
          {PHASES.map((p) => (
            <li key={p.id}>{p.title}</li>
          ))}
        </ol>
        <p className="muted">ทำทีละส่วนตามลำดับ แต่ละส่วนมีเวลา {DURATION_MS / 60000} นาที ไม่สามารถย้อนกลับได้</p>
        <div className="form">
          <input type="text" placeholder="ชื่อ-นามสกุล" maxLength={100} value={name} onChange={(e) => setCandidate('name', e.target.value)} />
          <input type="email" placeholder="อีเมล" maxLength={120} value={email} onChange={(e) => setCandidate('email', e.target.value)} />
        </div>
        <button type="button" className="btn primary" disabled={!canStart} onClick={() => setState((s) => ({ ...s, stage: 'phase' }))}>
          เริ่ม
        </button>
      </div>
    );
  } else if (stage === 'done') {
    body = (
      <div className="card center">
        <h1 className="title">ส่งแบบทดสอบเรียบร้อย</h1>
        <p>ขอบคุณที่ทำแบบทดสอบครบทั้ง {PHASES.length} ส่วน สามารถปิดหน้านี้ได้</p>
      </div>
    );
  } else {
    body = (
      <Phase
        key={current.id}
        phase={current}
        index={phase}
        total={PHASES.length}
        answers={answers}
        endAt={endAt[current.id]}
        onStart={start}
        onChange={setAnswer}
        onFinish={finishPhase}
      />
    );
  }

  return (
    <div className="app notranslate" translate="no">
      <div className={locked ? 'blurred' : ''}>{body}</div>
      {locked && (
        <div className="lock" role="alert">
          <div className="lock-box">
            <h2>{devtools ? 'ตรวจพบเครื่องมือนักพัฒนา' : 'ตรวจพบการแปลภาษา'}</h2>
            <p>
              {devtools
                ? 'กรุณาปิดเครื่องมือนักพัฒนา (DevTools) เพื่อทำแบบทดสอบต่อ เวลายังคงเดินอยู่'
                : 'ไม่อนุญาตให้ใช้ระบบแปลภาษาในหน้านี้ กรุณาปิดการแปลแล้วรีเฟรชหน้า เวลายังคงเดินอยู่'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return window.location.hash === '#admin' ? <Admin /> : <Exam />;
}
