const S = [
  ["Download TelloNumora", "Get the app on Android or iOS."],
  ["Set it as your default", "Choose TelloNumora as your default Caller ID & Spam app."],
  ["Enjoy spam-free calls", "See instant caller verification on every incoming call."],
];
export default function HowItWorks() {
  return (
    <section className="s how" id="how"><div className="w">
      <div className="hd"><h2>Up and running in three steps</h2></div>
      <div className="row gy-4">
        {S.map(([t, d], i) => (
          <div key={t} className="col-md-4"><div className="st"><div className="nm">{i + 1}</div><h3>{t}</h3><p>{d}</p></div></div>
        ))}
      </div>
    </div></section>
  );
}
