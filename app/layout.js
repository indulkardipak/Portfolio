import "./globals.css";

export const metadata = { title: "Dipak Indulkar, Frontend Developer" };

// page disnyapurvi theme lavto
const setTheme = `var t;try{t=localStorage.getItem("theme")}catch(e){}
document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: setTheme }} />
        {children}
      </body>
    </html>
  );
}
