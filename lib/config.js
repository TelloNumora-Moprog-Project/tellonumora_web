export const DOWNLOAD_URL = "https://tellonumora.com/download"; // QR target – change me
export const openQr = (e) => { e?.preventDefault(); window.dispatchEvent(new Event("tn-open-qr")); };
