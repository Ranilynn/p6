"use client";

import { useRef } from "react";
import Image from "next/image";

export default function Home() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);
  const hobbiesRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref?: any) => {
    if (!ref) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      ref.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="scroll-smooth font-[Poppins] text-white">
      {/* NAV BUTTONS */}
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 flex gap-4 bg-[#800000]/90 p-3 rounded-full shadow-lg backdrop-blur-md">
        {["Home", "About", "Education", "Hobbies", "Contact"].map((label, index) => {
          const refMap = [undefined, aboutRef, educationRef, hobbiesRef, contactRef];
          return (
            <button
              key={label}
              onClick={() => scrollToSection(refMap[index])}
              className="px-4 py-2 rounded-full bg-white text-[#800000] hover:bg-gray-200 transition"
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* HOME */}
      <section className="relative min-h-screen w-full bg-[#800000] flex flex-col items-center justify-center px-6 py-20">
        {/* Profile Picture */}
        <div className="absolute top-20 md:top-28 flex justify-center w-full">
          <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-8 border-white shadow-xl">
            <Image
              src="/images/profile.jpg"   // ✅ FIXED PATH
              alt="Ranilyn Pamplona"
              width={288}
              height={288}
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>

        {/* Text below the picture */}
        <div className="mt-80 text-center">
          <h1 className="text-6xl font-extrabold drop-shadow-lg mb-4 text-white">Ranilyn Pamplona</h1>
          <p className="text-xl mb-2 text-white/90">Welcome to my personal website ✨</p>
          <p className="text-md max-w-xl mx-auto text-white/80">
            Explore my sections below to know more about me.
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section
        ref={aboutRef}
        className="min-h-screen w-full bg-[#b30000] flex justify-center items-center px-8 py-20"
      >
        <div className="max-w-3xl w-full text-center">
          <h1 className="text-5xl font-extrabold mb-8 text-white">About Me</h1>
          <p className="text-lg leading-relaxed bg-[#800000] p-8 rounded-2xl shadow-xl">
            Hi! I'm <span className="font-semibold">Ranilyn Pamplona</span>,
            a 20-year-old BSIT student from Naga College Foundation. I was born and raised in
            <span className="font-semibold"> Camarines Sur</span>.
            <br /><br />
            We are a family of four, and I'm the <span className="font-semibold">bunso</span>,
            which means I'm the youngest in the family.
            <br /><br />
            I enjoy playing online games, cooking, and relaxing. In my free time, I like wasting time
            scrolling on my phone and watching cooking tutorials. I also love learning new things
            through short videos, random tips, and fun content online.
            <br /><br />
            I'm a simple person who enjoys peaceful moments, good food, and anything that makes my day feel lighter.
          </p>
        </div>
      </section>

      {/* EDUCATION */}
      <section
        ref={educationRef}
        className="min-h-screen w-full bg-[#800000] flex justify-center items-center px-8 py-20"
      >
        <div className="max-w-4xl w-full text-center">
          <h1 className="text-5xl font-extrabold mb-10 text-white">Education</h1>
          <div className="bg-[#b30000] p-10 rounded-2xl shadow-xl">
            <h2 className="text-3xl font-bold mb-4 text-white">Naga College Foundation</h2>
            <p className="text-xl mb-4 text-white">Bachelor of Science in Information Technology - 2nd Year</p>
            <p className="text-lg leading-relaxed text-white/90">
              I am currently a 2nd-year BSIT student. I enjoy learning programming, web development,
              and exploring technology. I’m also interested in hands-on learning and watching tutorials that help
              me improve my skills, whether in cooking, designing, or studying IT concepts.
            </p>
          </div>
        </div>
      </section>

      {/* HOBBIES */}
      <section
        ref={hobbiesRef}
        className="min-h-screen w-full bg-[#b30000] flex justify-center items-center px-8 py-20"
      >
        <div className="max-w-4xl w-full text-center">
          <h1 className="text-5xl font-extrabold mb-10 text-white">My Hobbies</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-[#800000] p-6 rounded-2xl shadow-lg hover:bg-[#a00000] transition">
              🎮
              <h2 className="text-2xl font-bold mt-2 text-white">Online Gaming</h2>
              <p className="mt-2 text-white/90">I enjoy competitive and casual games to relax and have fun.</p>
            </div>
            <div className="bg-[#800000] p-6 rounded-2xl shadow-lg hover:bg-[#a00000] transition">
              🎥
              <h2 className="text-2xl font-bold mt-2 text-white">Watching Videos</h2>
              <p className="mt-2 text-white/90">
                I like watching random videos, cooking tutorials, and anything interesting.
              </p>
            </div>
            <div className="bg-[#800000] p-6 rounded-2xl shadow-lg hover:bg-[#a00000] transition">
              🍳
              <h2 className="text-2xl font-bold mt-2 text-white">Cooking</h2>
              <p className="mt-2 text-white/90">Trying new recipes and enjoying delicious meals.</p>
            </div>
            <div className="bg-[#800000] p-6 rounded-2xl shadow-lg hover:bg-[#a00000] transition">
              😴
              <h2 className="text-2xl font-bold mt-2 text-white">Sleeping</h2>
              <p className="mt-2 text-white/90">My favorite hobby — nothing beats a good rest!</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        ref={contactRef}
        className="min-h-screen w-full bg-[#800000] flex justify-center items-center px-8 py-20"
      >
        <div className="max-w-3xl w-full text-center">
          <h1 className="text-5xl font-extrabold mb-8 text-white">Contact</h1>
          <div className="bg-[#b30000] p-10 rounded-2xl shadow-xl">
            <p className="text-xl mb-4 text-white"><b>Email:</b> rpamplona@gbox.ncf.edu.ph</p>
            <p className="text-xl mb-4 text-white"><b>Phone:</b> 09109051313</p>
            <p className="text-xl mb-2 text-white">
              <b>Instagram:</b> <a className="underline" href="https://www.instagram.com/ran_lvn">@ran_lvn</a>
            </p>
            <p className="text-xl text-white">
              <b>Facebook:</b> <a className="underline" href="https://www.facebook.com/Ranlvnyy">Ranlvnyy</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
