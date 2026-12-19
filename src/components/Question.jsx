function Options({ q, value, onChange }) {
  const multi = q.type === 'multi';
  const cur = multi ? value || [] : value;
  const toggle = (o) => {
    if (multi) onChange(cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o]);
    else onChange(o);
  };
  const long = q.options.some((o) => o.length > 14);
  return (
    <div className={`options${long ? ' long' : ''}`} role={multi ? 'group' : 'radiogroup'}>
      {q.options.map((o) => {
        const on = multi ? cur.includes(o) : cur === o;
        return (
          <label className={`opt${on ? ' on' : ''}`} key={o}>
            <input type={multi ? 'checkbox' : 'radio'} name={q.id} checked={on} onChange={() => toggle(o)} />
            <span className={multi ? 'box' : 'dot'} />
            <span>{o}</span>
          </label>
        );
      })}
    </div>
  );
}

function Scale({ q, value, onChange }) {
  return (
    <div className="scale">
      <div className="scale-row" role="radiogroup">
        {[1, 2, 3, 4, 5].map((n) => (
          <label className={`pt${value === n ? ' on' : ''}`} key={n}>
            <input type="radio" name={q.id} checked={value === n} onChange={() => onChange(n)} />
            <span>{n}</span>
          </label>
        ))}
      </div>
      <div className="scale-labels">
        <span>{q.scaleLabels[0]}</span>
        <span>{q.scaleLabels[1]}</span>
      </div>
    </div>
  );
}

export default function Question({ q, value, onChange, error }) {
  return (
    <>
      {q.before && (
        <div className="before">
          {q.before.label && <div className="before-label">{q.before.label}</div>}
          {q.before.title && <div className="before-title">{q.before.title}</div>}
          {q.before.text && <p className="passage">{q.before.text}</p>}
          {q.before.image && <img className="figure" src={q.before.image} alt="" draggable="false" />}
        </div>
      )}
      <div className={`question${error ? ' error' : ''}`} data-qid={q.id}>
        {q.image && <img className="figure" src={q.image} alt="" draggable="false" />}
        <div className="q-text">
          {q.n ? `${q.n}. ` : ''}
          {q.q}
          <span className="req"> *</span>
        </div>
        {q.type === 'scale' ? (
          <Scale q={q} value={value} onChange={onChange} />
        ) : q.type === 'text' ? (
          <textarea
            rows={6}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            maxLength={5000}
            spellCheck={false}
            autoComplete="off"
            placeholder="พิมพ์คำตอบของคุณที่นี่"
          />
        ) : (
          <Options q={q} value={value} onChange={onChange} />
        )}
        {error && <div className="err-msg">This field is required.</div>}
      </div>
    </>
  );
}
