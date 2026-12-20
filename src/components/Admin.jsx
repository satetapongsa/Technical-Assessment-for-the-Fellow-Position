import { Fragment, useState } from 'react';

const base = import.meta.env.VITE_SUBMIT_URL || '';
const RESULTS_URL = base.replace(/\/submit\/?$/, '/results');

const pct = (s) => (s && s.total ? `${s.correct}/${s.total}` : '-');
const total = (r) => (r.score ? r.score.english.correct + r.score.logic.correct : 0);
const totalMax = (r) => (r.score ? r.score.english.total + r.score.logic.total : 0);

const csvCell = (v) => {
  let t = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`; // block spreadsheet formula injection
  return `"${t.replace(/"/g, '""')}"`;
};

function downloadCsv(rows) {
  const head = ['name', 'email', 'submittedAt', 'english', 'logic', 'total', 'wrong'];
  const lines = rows.map((r) => {
    const wrong = Object.entries(r.graded || {}).filter(([, ok]) => !ok).map(([id]) => id).join(' ');
    return [r.name, r.email, r.submittedAt, pct(r.score?.english), pct(r.score?.logic), `${total(r)}/${totalMax(r)}`, wrong];
  });
  const csv = [head, ...lines].map((l) => l.map(csvCell).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'results.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function Detail({ r }) {
  const wrong = Object.entries(r.graded || {}).filter(([, ok]) => !ok).map(([id]) => id);
  const answers = r.answers || {};
  const ai = Object.keys(answers).filter((k) => /^ai-(1[6-9]|20)$/.test(k)).sort();
  return (
    <div className="admin-detail">
      <p>
        <strong>ข้อที่ตอบผิด/ไม่ตอบ ({wrong.length}):</strong> {wrong.join(', ') || 'ไม่มี'}
      </p>
      {ai.map((k) => (
        <p key={k}>
          <strong>{k}:</strong> {String(answers[k])}
        </p>
      ))}
    </div>
  );
}

export default function Admin() {
  const [token, setToken] = useState('');
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(null);

  const load = async () => {
    setBusy(true);
    setError('');
    try {
      const res = await fetch(RESULTS_URL, { headers: { Authorization: `Bearer ${token}` } });
      if (res.status === 401) throw new Error('รหัสไม่ถูกต้อง');
      if (!res.ok) throw new Error('โหลดไม่สำเร็จ');
      setRows((await res.json()).items);
    } catch (e) {
      setRows(null);
      setError(e.message || 'โหลดไม่สำเร็จ');
    } finally {
      setBusy(false);
    }
  };

  if (!rows) {
    return (
      <div className="app">
        <div className="card center">
          <h1 className="title">ผลการสอบ</h1>
          <div className="form">
            <input type="password" placeholder="รหัสผู้ดูแล" value={token} onChange={(e) => setToken(e.target.value)} autoComplete="off" />
          </div>
          {error && <p className="error">{error}</p>}
          <button type="button" className="btn primary" disabled={busy || token.length < 12} onClick={load}>
            {busy ? 'กำลังโหลด…' : 'เข้าสู่ระบบ'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app admin">
      <div className="card">
        <div className="admin-bar">
          <h1 className="title">ผลการสอบ ({rows.length} คน)</h1>
          <div>
            <button type="button" className="btn" onClick={load} disabled={busy}>รีเฟรช</button>{' '}
            <button type="button" className="btn" onClick={() => downloadCsv(rows)}>ดาวน์โหลด CSV</button>
          </div>
        </div>
        <table className="admin-table">
          <thead>
            <tr><th>ชื่อ</th><th>อีเมล</th><th>ส่งเมื่อ</th><th>English</th><th>Logic</th><th>รวม</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <Fragment key={r.email}>
                <tr onClick={() => setOpen(open === r.email ? null : r.email)} className="clickable">
                  <td>{r.name}</td>
                  <td>{r.email}</td>
                  <td>{new Date(r.submittedAt).toLocaleString('th-TH')}</td>
                  <td>{pct(r.score?.english)}</td>
                  <td>{pct(r.score?.logic)}</td>
                  <td><strong>{total(r)}/{totalMax(r)}</strong></td>
                </tr>
                {open === r.email && (
                  <tr><td colSpan={6}><Detail r={r} /></td></tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
        <p className="muted">Personality และ AI Self-Efficacy ไม่มีคะแนน ข้อเขียน (ai-16 ถึง ai-20) ดูในรายละเอียดของแต่ละคน</p>
      </div>
    </div>
  );
}
