const items = [["500M+", "Numbers Identified"], ["99.2%", "Spam Block Rate"], ["4.8★", "App Store & Play Store Rating"], ["Zero", "Data Selling"]];
export default function Stats() {
  return (
    <div className="stats"><div className="w"><div className="row text-center gy-3">
      {items.map(([b, s]) => <div key={b} className="col-6 col-md-3 stat"><b>{b}</b><span>{s}</span></div>)}
    </div></div></div>
  );
}
