"use client";
import { useState } from "react";
import Image from "next/image";

const links = [["Features", "#features"], ["How It Works", "#how"], ["Live Lookup Demo", "#top"], ["FAQ", "#faq"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const click = (label) => () => {
    setOpen(false);
    if (label === "Live Lookup Demo") setTimeout(() => document.getElementById("pn")?.focus({ preventScroll: true }), 400);
  };
  return (
    <nav>
      <div className="w nb">
        <a href="#top" className="logo" aria-label="TelloNumora home">
          <Image src="/logo-wide.png" alt="TelloNumora – Verify. Identify. Connect." width={138} height={40} priority />
        </a>
        <div className="links">{links.map(([l, h]) => <a key={l} href={h} onClick={click(l)}>{l}</a>)}</div>
        <a className="tn-btn d" href="#download">Download App</a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      </div>
      <div className={"mm" + (open ? " open" : "")}>
        {links.map(([l, h]) => <a key={l} href={h} onClick={click(l)}>{l}</a>)}
        <a className="tn-btn" href="#download" onClick={click("")} style={{ justifyContent: "center", marginTop: 8 }}>Download App</a>
      </div>
    </nav>
  );
}
