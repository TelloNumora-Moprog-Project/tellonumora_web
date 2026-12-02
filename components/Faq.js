"use client";
import { useState } from "react";

const Q = [
  ["Is TelloNumora free?", "Yes. Caller ID, spam blocking and number lookup are free to use. Optional premium plans add extras like detailed trust reports and an ad-free experience."],
  ["How does caller tag identification work?", "Tags come from the TelloNumora community. When enough people label a number, such as “Courier” or “Telemarketer”, our AI checks the pattern and shows the tag and a trust score before you answer."],
  ["Is my personal contact list safe?", "Yes. Your contact book is encrypted, never made public, and never sold to third parties. You can turn off contact syncing or delete your data at any time."],
  ["Which Android and iOS versions are supported?", "TelloNumora runs on Android 8.0 and above, and on iOS 15 and above."],
];

export default function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <section className="s" id="faq"><div className="w">
      <div className="hd"><h2>Questions, answered</h2></div>
      <div className="faq">
        {Q.map(([q, a], i) => (
          <div key={q} className={"fi" + (open === i ? " open" : "")}>
            <button className="fq" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span>{q}</span><i>+</i></button>
            <div className="fa" style={{ maxHeight: open === i ? 300 : 0 }}><p>{a}</p></div>
          </div>
        ))}
      </div>
    </div></section>
  );
}
