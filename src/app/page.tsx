'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Home = () => {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white flex flex-col items-center justify-center">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/pic.jpg"
          alt="Hero Background"
          layout="fill"
          objectFit="cover"
          className="opacity-30"
        />
      </div>
      <div><img src="pic.jpg" alt="Hassan" width={300} height={300} flex-col items-center justify-center/></div>
      <div className="text-center z-10">
        <h1 className="text-6xl font-extrabold mb-4 drop-shadow-lg">Welcome!</h1>
        <p className="text-xl mb-8 drop-shadow-sm">This is the redesigned home page.</p>
        <nav className="space-x-8 text-lg">
          <Link href="/about" className="hover:underline text-pink-300">About</Link>
          <Link href="/contact" className="hover:underline text-pink-300">Contact</Link>
        </nav>
      </div>
    </main>
  );
};

export default Home;
