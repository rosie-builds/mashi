'use client';
import { useState } from 'react';
import { T } from '@/lib/dict';

export default function ContactForm({ lang }) {
  const d = T[lang];
  const [ok, setOk] = useState(false);
  const [f, setF] = useState({ name: '', email: '', msg: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  if (ok) return <p className="msg good" role="status" style={{ fontSize: 15 }}>{d.contact.ok}</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (f.name && f.email.includes('@') && f.msg) setOk(true); }} noValidate>
      <div className="fields">
        <div className="field"><label htmlFor="cn">{d.contact.name}</label><input id="cn" value={f.name} onChange={set('name')} required /></div>
        <div className="field"><label htmlFor="ce">{d.contact.email}</label><input id="ce" type="email" value={f.email} onChange={set('email')} dir="ltr" required /></div>
        <div className="field full"><label htmlFor="cm">{d.contact.msg}</label><textarea id="cm" rows="5" value={f.msg} onChange={set('msg')} required /></div>
        <div className="field full"><button className="btn" type="submit" style={{ justifySelf: 'start', padding: '13px 28px' }}>{d.contact.send}</button></div>
      </div>
    </form>
  );
}
