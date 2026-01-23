import { Geist } from 'next/font/google'
import "./globals.css";

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist'
})

export const metadata = {
  title: "Junior Software Developer (Front-end) | UX Background",
  description: "Junior software developer with a UX background, focused on building maintainable, user-centered web applications",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}