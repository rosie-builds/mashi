'use client';
import { useState } from 'react';
import { T } from '@/lib/dict';

export default function Newsletter({ lang }) {
  const d = T[lang];
  const [v, setV] = useState('');
  const [ok, setOk] = useState(false);
  return (
    <section className="news">
      <div>
        <h2 className="h2">{d.news.title}</h2>
        <p className="sub">{d.news.body}</p>
      </div>
      <div>
        <form className="news-form" onSubmit={(e) => { e.preventDefault(); if (v.includes('@')) setOk(true); }}>
          <label className="sr" htmlFor="nl">{d.news.placeholder}</label>
          <input id="nl" type="email" required value={v} onChange={(e) => setV(e.target.value)} placeholder={d.news.placeholder} dir="ltr" />
          <button type="submit">{d.news.cta}</button>
        </form>
        {ok && <p className="news-ok" role="status">{d.news.ok}</p>}
      </div>
    </section>
  );
}
