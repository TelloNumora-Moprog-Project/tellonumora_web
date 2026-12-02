const I = {
  call: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3",
  lock: "M6 11h12a2 2 0 0 1 2 2v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7a2 2 0 0 1 2-2zM8 11V7a4 4 0 0 1 8 0v4",
};
const F = [
  ["call", "Instant Caller ID", "See real names and community-verified tags for unknown numbers in real time."],
  ["shield", "AI Spam & Scam Shield", "Automatically detect and block fraudsters, debt collectors, and robocalls before your phone rings."],
  ["search", "Reverse Number Lookup", "Search any suspicious phone number to check its reputation and how others saved it."],
  ["lock", "Privacy-First Protection", "Your contact book stays encrypted and is never made public or sold to third parties."],
];
export default function Features() {
  return (
    <section className="s" id="features"><div className="w">
      <div className="hd"><h2>Everything you need to answer with confidence</h2><p>Four tools that work together to keep unwanted calls out and real ones in.</p></div>
      <div className="row g-3">
        {F.map(([i, t, d]) => (
          <div key={t} className="col-12 col-sm-6 col-lg-3">
            <div className="tn-card h-100">
              <div className="bd"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={I[i]} /></svg></div>
              <h3>{t}</h3><p>{d}</p>
            </div>
          </div>
        ))}
      </div>
    </div></section>
  );
}
