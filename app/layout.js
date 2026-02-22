import localFont from "next/font/local";
import "./globals.css";

const canela = localFont({
  src: "../public/fonts/canela/CanelaTextTrial-Bold.woff2",
  variable: "--font-canela",
  weight: "400", // ['400', '500', '700']
  display: "swap",
});
const helvetica = localFont({
  src: "../public/fonts/helvetica/HelveticaNeueLight.woff2",
  variable: "--font-helvetica",
  weight: "300",
  display: "swap",
});
const regular = localFont({
  src: "../public/fonts/helvetica/HelveticaNeueRoman.woff2",
  variable: "--font-helvetica",
  weight: "400",
  display: "swap",
});
const ultralight = localFont({
  src: "../public/fonts/helvetica/HelveticaNeueUltraLight.woff2",
  variable: "--font-ultralight",
  weight: "200",
  display: "swap",
});

export const metadata = {
  title: "RIVERGOD",
  description:
    "An aspirational luxury lifestyle brand creating sculptural bags & accessories for dreamers and game changers, blending taste, function and a raw, rebellious, community-focused mindset.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="rivergod">
      <body
        className={`${canela.variable} ${helvetica.variable} ${regular.variable} ${ultralight.variable} h-full w-full overflow-hidden antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
