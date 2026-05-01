import type { Metadata } from "next";
import { League_Spartan, Playfair_Display } from 'next/font/google'; // Import fonts
import './globals.css';

// Configure League Spartan
const spartan = League_Spartan({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'], // Include weights for regular and semi-bold
  variable: '--font-spartan', // This creates the CSS variable
});

// Configure Playfair for your "Design Experiences" text
const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['italic'],
  variable: '--font-serif',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Add both variables to the body className */}
      <body className={`${spartan.variable} ${playfair.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}