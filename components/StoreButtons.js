"use client";
import { openQr } from "../lib/config";

export default function StoreButtons({ modal = false, apk = false }) {
  const props = modal ? { href: "#download", onClick: openQr } : { href: "#download" };
  return (
    <div className="stores">
      <a className="store" {...props}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34D399" d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1z" /><path fill="#6EE7B7" d="m17.2 8.6-3.4 3.4L3.6 1.8c.3-.2.8-.2 1.3.1z" /><path fill="#10B981" d="m17.2 15.4-12.3 6.7c-.5.3-1 .3-1.3.1L13.8 12z" /><path fill="#fbbf24" d="m20.6 10.6-3.4-2-3.4 3.4 3.4 3.4 3.4-2c.9-.5.9-2.3 0-2.8z" /></svg>
        <span><small>GET IT ON</small><b>Google Play</b></span>
      </a>
      <a className="store" {...props}>
        <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.5 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9s-1.9-.9-3.2-.8c-1.6 0-3.2 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8 2.1-1.2 2.9-2.4c.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.4-.9-2.4-3.7zM14.1 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.5 2.8-1.4z" /></svg>
        <span><small>Download on the</small><b>App Store</b></span>
      </a>
      {apk && <a className="apk" href="#download" onClick={openQr}>Direct APK Download</a>}
    </div>
  );
}
