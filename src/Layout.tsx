'use client';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-color pt-16">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}