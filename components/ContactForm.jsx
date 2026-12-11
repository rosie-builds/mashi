'use client';
import { useState } from 'react';
import { T } from '@/lib/dict';

export default function ContactForm({ lang }) {
  const d = T[lang]; const [ok, setOk] = useState(false); const [f, setF] = useState({ name: '', email: '', msg: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="form-sec" style={{ marginBottom: 0 }}>
      {ok ? <p className="msg good" style={{ padding: 20 }} role="status">{d.contact.ok}</p> : (
        <form onSubmit={(e) => { e.preventDefault(); if (f.name && f.email.includes('@') && f.msg) setOk(true); }} noValidate>
          <div className="fields">
            <div className="field"><label htmlFor="cn">{d.contact.name} *</label><input id="cn" value={f.name} onChange={set('name')} required /></div>
            <div className="field"><label htmlFor="ce">{d.contact.email} *</label><input id="ce" type="email" value={f.email} onChange={set('email')} dir="ltr" required /></div>
            <div className="field full"><label htmlFor="cm">{d.contact.msg} *</label><textarea id="cm" rows="5" value={f.msg} onChange={set('msg')} required /></div>
            <div className="field full"><button className="btn lime" type="submit">{d.contact.send}</button></div>
          </div>
        </form>
      )}
    </div>
  );
}
