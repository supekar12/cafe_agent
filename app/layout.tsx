import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BrewOps AI - Graduation Weekend Operational Intelligence',
  description: 'AI-powered coffee shop bottleneck analyzer, Python sandbox executor, and Google Sheets operational planner.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#FAF8F6] text-[#2D1810] min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
