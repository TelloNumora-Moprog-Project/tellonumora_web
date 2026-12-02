import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import StoreButtons from "./StoreButtons";
import { DOWNLOAD_URL } from "../lib/config";

export default function DownloadBanner() {
  return (
    <section className="dl" id="download"><div className="w"><div className="db">
      <div>
        <Image className="ic" src="/logo-square.png" alt="TelloNumora app icon" width={84} height={84} />
        <h2>Get TelloNumora on Your Phone Today</h2>
        <p>Free to download. Set up in under a minute.</p>
        <StoreButtons modal />
      </div>
      <div className="qr">
        <div id="qrbox"><QRCodeSVG value={DOWNLOAD_URL} size={176} fgColor="#052E16" bgColor="#ffffff" /></div>
        <small>Scan with your phone camera to download instantly.</small>
      </div>
    </div></div></section>
  );
}
