"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="font-sans">
      {/* Navbar */}
      <header className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Image
              src="/image/logo.png"
              alt="logo"
              width={40}
              height={40}
            />
            <span className="text-2xl font-bold">ShakePower</span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8 font-medium">
            <a href="#" className="hover:text-red-500">Pricing</a>
            <a href="#" className="hover:text-red-500">Product</a>
            <a href="#" className="hover:text-red-500">About Us</a>
            <a href="#" className="hover:text-red-500">Careers</a>
            <a href="#" className="hover:text-red-500">Community</a>
          </nav>

          {/* CTA Desktop */}
          <a
            href="#"
            className="hidden md:inline-block bg-red-500 px-5 py-2 rounded-full hover:bg-red-600 transition"
          >
            Create Account
          </a>

          {/* Mobile Button (Hamburger) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl"
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-gray-800 px-6 py-4 space-y-4 font-medium">
            <a href="#" className="block hover:text-red-500">Pricing</a>
            <a href="#" className="block hover:text-red-500">Product</a>
            <a href="#" className="block hover:text-red-500">About Us</a>
            <a href="#" className="block hover:text-red-500">Careers</a>
            <a href="#" className="block hover:text-red-500">Community</a>
            <a
              href="#"
              className="block text-center bg-red-500 px-5 py-2 rounded-full hover:bg-red-600 transition"
            >
              Create Account
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-30 py-20">
        {/* Left Text */}
        <div className="max-w-lg">
          <p className="text-white font-semibold">Order Now!</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-2 leading-tight">
            Make Design Graphic <br /> For You
          </h1>
          <p className="text-white mt-5">
            If you want to design poster, flyer, or any other graphic design, you can use our new feature to generate fresh ideas and inspiration.
          </p>
          <a
            href="#"
            className="mt-6 inline-block bg-red-500 text-white px-6 py-3 rounded-full hover:bg-red-600 transition"
          >
            Create Account
          </a>
        </div>

        {/* Right Image */}
        <div className="mt-10 md:mt-0 md:w-1/2 flex justify-center">
          <Image
            src="/image/ilus.png"
            alt="ilus"
            width={600}
            height={400}
            className="w-[400px]"
          />
        </div>
      </section>

      {/*Partner*/}
      <section>
        <div className="container mx-auto flex justify-around items-center max-w-5xl">
          <img className="w-32" src="" alt="" />
        </div>
      </section>
    </div>
    
  );
}
