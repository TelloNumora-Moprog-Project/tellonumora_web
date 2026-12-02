"use client";
import { useState } from "react";
import Image from "next/image";
import StoreButtons from "./StoreButtons";

const PROFILES = [
  { bad: false, n: "Verified Business", s: 94, t: [["Verified Business"], ["Customer Service"], ["Bank / Finance"]] },
  { bad: false, n: "Delivery Courier", s: 88, t: [["Delivery Courier"], ["Logistics"], ["Safe"]] },
  { bad: true, n: "High Spam Risk – Telemarketer", s: 12, t: [["⚠️ High Spam Risk – Telemarketer", "r"], ["Insurance Promo", "a"], ["Reported 2,481×", "r"]] },
  { bad: true, n: "Likely Scam – Fake Prize", s: 7, t: [["⚠️ Scam Suspected", "r"], ["Fake Prize Call", "a"], ["Reported 913×", "r"]] },
  { bad: false, n: "Personal / Mobile", s: 81, t: [["Personal Number"], ["Ride-hailing Driver"], ["Safe"]] },
];

export default function Hero() {
  const [cc, setCc] = useState("+62");
  const [num, setNum] = useState("");
  const [res, setRes] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const d = num.replace(/\D/g, "");
    if (d.length < 6 || d.length > 13) return setRes({ error: true });
    let h = 0;
    for (const c of d) h = (h * 31 + +c) % 997;
    setRes({ p: PROFILES[h % PROFILES.length], full: `${cc} ${d.replace(/^0/, "")}` });
  };

  return (
    <header className="hero" id="top">
      <div className="w">
        <div className="row align-items-center gy-5">
          <div className="col-lg-7">
            <span className="pill">🛡️ Trusted by 1M+ Users Worldwide</span>
            <h1>Know Who’s Calling Before You Answer.</h1>
            <p className="sub">TelloNumora instantly identifies unknown callers, blocks robocalls and spam, and lets you search phone numbers safely.</p>
            <form className="lk" onSubmit={submit} autoComplete="off">
              <select value={cc} onChange={(e) => setCc(e.target.value)} aria-label="Country code">
                {["+62", "+1", "+44", "+61", "+65", "+60", "+91"].map((c) => <option key={c}>{c}</option>)}
              </select>
              <input id="pn" type="tel" inputMode="tel" value={num} onChange={(e) => setNum(e.target.value)} placeholder="Enter phone number" aria-label="Phone number" />
              <button className="tn-btn" type="submit">Search Number</button>
            </form>
            <div className={"res" + (res ? " show" : "") + (res && (res.error || res.p.bad) ? " bad" : "")} role="status" aria-live="polite">
              {res?.error && (<><div className="num">Check the number</div><div className="meta">Enter 6–13 digits, without the country code.</div></>)}
              {res?.p && (<>
                <div className="num">{res.full}</div>
                <div className="meta">Demo result · {res.p.n} · Trust score {res.p.s}/100</div>
                <div className="tags">{res.p.t.map(([t, c]) => <span key={t} className={"tn-tag " + (c || "")}>{t}</span>)}</div>
                <div className="cta">This is a simulated preview. <a href="#download">Download TelloNumora</a> to see full caller tags &amp; trust score.</div>
              </>)}
            </div>
            <StoreButtons apk />
          </div>
          <div className="col-lg-5">
            <div className="ph" aria-hidden="true">
              <div className="phone"><div className="scr">
                <Image className="ic" src="/logo-square.png" alt="" width={76} height={76} />
                <div className="in">Incoming call · TelloNumora</div>
                <div className="n">+62 812-3456-7890</div>
                <div className="vb">🛡️ Verified Caller</div>
                <div className="tg"><span>Bank Mandiri CS</span><span>Business</span><span>Safe</span></div>
                <div className="sc">Trust score 96/100 · 1,284 community votes</div>
                <div className="acts"><i className="dec">✕</i><i className="acc">✆</i></div>
              </div></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
