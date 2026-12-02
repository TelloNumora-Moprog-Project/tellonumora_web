import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

export const metadata = {
  title: "TelloNumora — Know who's calling",
  description:
    "TelloNumora helps you identify unknown callers, organize contacts, and make more confident calls.",
  applicationName: "TelloNumora"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
