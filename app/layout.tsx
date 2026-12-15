import type { Metadata } from 'next'
import {Geist, Geist_Mono, Fredoka} from 'next/font/google'
import "./globals.css";

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

const fredoka = Fredoka({ subsets: ['latin'], variable: '--font-fredoka' ,weight: ['400', '500', '600', '700'] });

export const metadata: Metadata = {
  title: {
    default: "Spare Time | Bowling & Entertainment",
    template: "%s | Spare Time",
  },
  description: "Your night. Your lanes. Your rules. Book your next bowling experience at Spare Time.",
};

export default function RootLayout({
  children,}: LayoutProps <"/">){
    return(
      <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${fredoka.variable}dark`}>
        <body className= "min-h-screen flex flex-col antialiased">
          {children}
                  
        </body>
      </html>
    )
  };


