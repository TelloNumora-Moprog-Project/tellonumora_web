import Image from "next/image";

const L = [["Features", "#features"], ["How It Works", "#how"], ["FAQ", "#faq"], ["Download", "#download"], ["Privacy Policy", "#top"], ["Terms of Service", "#top"], ["Contact Support", "mailto:support@tellonumora.com"]];
export default function Footer() {
  return (
    <footer><div className="w">
      <div className="fb">
        <div className="lg"><Image src="/logo-wide.png" alt="TelloNumora" width={131} height={38} /></div>
        <div className="fl">{L.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</div>
      </div>
      <p className="cp">© 2026 TelloNumora. All rights reserved.</p>
    </div></footer>
  );
}
