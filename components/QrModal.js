"use client";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { DOWNLOAD_URL } from "../lib/config";

export default function QrModal() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOpen(true);
    const key = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("tn-open-qr", on);
    document.addEventListener("keydown", key);
    return () => { window.removeEventListener("tn-open-qr", on); document.removeEventListener("keydown", key); };
  }, []);
  return (
    <div className={"mo" + (open ? " open" : "")} role="dialog" aria-modal="true" aria-label="Download QR code" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="qr">
        <button className="x" aria-label="Close" onClick={() => setOpen(false)}>×</button>
        <div id="qrbox2"><QRCodeSVG value={DOWNLOAD_URL} size={176} fgColor="#052E16" bgColor="#ffffff" /></div>
        <small>Scan with your phone camera to download instantly.</small>
      </div>
    </div>
  );
}
