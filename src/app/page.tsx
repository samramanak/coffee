"use client";
import Image from "next/image";
import Link from "next/link";

export default function CoffeeCafe() {
  return (
    <main className="bg-gradient-to-b from-amber-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-amber-700 italic">☕ Cozy Coffee</h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-amber-700">Home</Link></li>
            <li><Link href="#about" className="hover:text-amber-700">About</Link></li>
            <li><Link href="#contact" className="hover:text-amber-700">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section (Home) */}
      <section id="home" className="relative h-[75vh] flex items-center justify-center text-center text-white">
        <Image
          src="/c-b.jpg"  
          alt="Coffee Banner"
          layout="fill"
          objectFit="cover"
          className="z-[-1] brightness-75"
        />
        <div className="bg-black/50 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold italic mb-6 text-amber-400">
            Start Your Day with Coffee
          </h2>
          <p className="text-xl italic">Freshly brewed happiness in every cup.</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-amber-700 mb-8">About Us</h2>
        <p className="text-lg italic text-gray-700 max-w-3xl mx-auto">
          Cozy Coffee is your neighborhood cafe with freshly roasted beans, 
          artisan pastries, and a warm atmosphere.  
          Whether it’s your morning boost or evening relaxation, we’ve got the perfect brew for you.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-amber-700 mb-8">Contact Us</h2>
        <p className="text-lg italic text-gray-700 max-w-2xl mx-auto mb-12">
          Want to book a table or order your favorite drink? Reach out to us today.
        </p>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-md"></textarea>
          <button className="bg-amber-700 text-white w-full py-3 rounded-full hover:bg-amber-800 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-700 py-6 text-center text-white">
        <p className="italic">© 2025 Cozy Coffee. Brewing Happiness Daily ☕</p>
      </footer>
    </main>
  );
}
