import { useCallback, useMemo, useState } from 'react';
import { DURATION_MS } from '../data';
import Question from './Question';
import Timer from './Timer';

const isAnswered = (v) => (Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && String(v).trim() !== '');

function Section({ section, answers, onChange, showErr }) {
  const [open, setOpen] = useState(true);
  return (
    <section className="section">
      {section.title && (
        <button type="button" className="part-head" onClick={() => setOpen(!open)} aria-expanded={open}>
          <span>{section.title}</span>
          <span className={`chev${open ? ' open' : ''}`} aria-hidden="true" />
        </button>
      )}
      {open &&
        section.items.map((q) => (
          <Question
            key={q.id}
            q={q}
            value={answers[q.id]}
            onChange={(v) => onChange(q.id, v)}
            error={showErr && !isAnswered(answers[q.id])}
          />
        ))}
    </section>
  );
}

export default function Phase({ phase, index, total, answers, endAt, onStart, onChange, onFinish }) {
  const [confirm, setConfirm] = useState(false);
  const [showErr, setShowErr] = useState(false);

  const items = useMemo(() => phase.sections.flatMap((s) => s.items), [phase]);
  const missing = items.filter((q) => !isAnswered(answers[q.id]));
  const expire = useCallback(() => onFinish(), [onFinish]);

  if (!endAt) {
    return (
      <div className="card center">
        <div className="step">Phase {index + 1} / {total}</div>
        <h1 className="title">{phase.title}</h1>
        <ul className="rules">
          <li>จำนวน {items.length} ข้อ</li>
          <li>เวลาทำ {DURATION_MS / 60000} นาที เริ่มนับถอยหลังทันทีเมื่อกดเริ่ม</li>
          <li>เมื่อหมดเวลา ระบบจะส่งคำตอบอัตโนมัติและไปส่วนถัดไป</li>
          <li>เมื่อส่งแล้ว ไม่สามารถกลับมาแก้ไขส่วนนี้ได้</li>
          <li>ห้ามคัดลอกข้อความ เปิดเครื่องมือนักพัฒนา หรือใช้ระบบแปลภาษาระหว่างทำแบบทดสอบ</li>
        </ul>
        <button type="button" className="btn primary" onClick={onStart}>เริ่มทำแบบทดสอบ</button>
      </div>
    );
  }

  const trySubmit = () => {
    if (phase.required && missing.length) {
      setShowErr(true);
      const el = document.querySelector(`[data-qid="${missing[0].id}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setConfirm(true);
  };

  return (
    <>
      <div className="timer-bar">
        <Timer endAt={endAt} onExpire={expire} />
      </div>
      <div className="card">
        <h1 className="title">{phase.title}</h1>
        <hr />
        {phase.intro && Array.isArray(phase.intro) && (
          <div className="intro">
            {phase.intro.map((l, i) => (
              <p key={i} className={i === 0 ? 'strong' : ''}>{l}</p>
            ))}
          </div>
        )}
        {phase.intro && !Array.isArray(phase.intro) && <p className="intro directions">{phase.intro}</p>}

        {showErr && missing.length > 0 && (
          <div className="banner">There are {missing.length} errors on this page. Please correct them before moving on.</div>
        )}

        {phase.sections.map((s, i) => (
          <Section key={i} section={s} answers={answers} onChange={onChange} showErr={showErr} />
        ))}

        <div className="actions">
          <button type="button" className="btn primary" onClick={trySubmit}>
            {index === total - 1 ? 'Submit' : 'Submit & Next'}
          </button>
        </div>
      </div>

      {confirm && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal-box">
            <h2>ยืนยันการส่งคำตอบ</h2>
            <p>
              {missing.length > 0
                ? `ยังมี ${missing.length} ข้อที่ยังไม่ได้ตอบ ต้องการส่งเลยหรือไม่?`
                : 'ตอบครบทุกข้อแล้ว ต้องการส่งเลยหรือไม่?'}
            </p>
            <p className="muted">เมื่อส่งแล้วจะไม่สามารถกลับมาแก้ไขได้</p>
            <div className="actions">
              <button type="button" className="btn" onClick={() => setConfirm(false)}>กลับไปตรวจสอบ</button>
              <button type="button" className="btn primary" onClick={onFinish}>ยืนยันส่ง</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
