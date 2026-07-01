import React from "react";
import { MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "./ThemeContext";

export default function Home() {
  const { isDark } = useTheme();

  return (
    <section
      className={`min-h-screen px-6 md:px-20 py-10 transition-colors duration-300 ${
        isDark ? "bg-gray-950 text-white" : "bg-white text-black"
      }`}
    >
      <main className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>
          <p
            className={`mb-3 text-lg ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Hello, I'm
          </p>

          <h1 className="font-mic text-6xl mb-3">
            Gaurav Kumar
          </h1>

          <h2
            className={`font-mic text-3xl mb-8 ${
              isDark ? "text-gray-300" : "text-gray-700"
            }`}
          >
            Full Stack Developer
          </h2>

          <p
            className={`leading-8 text-lg max-w-xl ${
              isDark ? "text-gray-400" : "text-gray-700"
            }`}
          >
            I build responsive web applications using React,
            Tailwind CSS, Django REST Framework and MySQL.
            I enjoy creating clean user interfaces, scalable
            backend systems and writing maintainable code.
          </p>

          <div className="flex gap-5 mt-10">
            <Link
              to="/project"
              className={`px-6 py-3 rounded-lg transition duration-300 ${
                isDark
                  ? "bg-white text-black hover:bg-gray-300"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              View Projects
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 border-b-2 border-transparent hover:border-current transition duration-200"
            >
              About Me
              <MoveRight size={18} />
            </Link>
          </div>
        </div>

        {/* Right Side */}
        <div className="space-y-8">

          {/* About */}
          <div
            className={`p-6 rounded-xl border transition-all duration-300 ${
              isDark
                ? "border-gray-800 bg-gray-900"
                : "border-gray-300 bg-gray-50"
            }`}
          >
            <h2 className="font-mic text-2xl mb-4">
              About Me
            </h2>

            <p
              className={`leading-7 ${
                isDark ? "text-gray-400" : "text-gray-700"
              }`}
            >
              Passionate about building full-stack web
              applications with modern technologies. I enjoy
              solving real-world problems through clean,
              efficient and scalable solutions.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 mt-4 border-b-2 border-transparent hover:border-current transition"
            >
              Learn More
              <MoveRight size={18} />
            </Link>
          </div>

          {/* Projects */}
          <div
            className={`p-6 rounded-xl border transition-all duration-300 ${
              isDark
                ? "border-gray-800 bg-gray-900"
                : "border-gray-300 bg-gray-50"
            }`}
          >
            <h2 className="font-mic text-2xl mb-4">
              Projects
            </h2>

            <p
              className={`leading-7 ${
                isDark ? "text-gray-400" : "text-gray-700"
              }`}
            >
              I'm currently building production-quality
              projects including a social platform,
              e-commerce application, Kanban board,
              job portal and more.
            </p>

            <Link
              to="/project"
              className="inline-flex items-center gap-2 mt-4 border-b-2 border-transparent hover:border-current transition"
            >
              Explore Projects
              <MoveRight size={18} />
            </Link>
          </div>

          {/* Social */}
          <div
            className={`p-6 rounded-xl border ${
              isDark
                ? "border-gray-800 bg-gray-900"
                : "border-gray-300 bg-gray-50"
            }`}
          >
            <h2 className="font-mic text-2xl mb-4">
              Connect With Me
            </h2>

            <div className="flex gap-4">
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noreferrer"
                className={`p-3 rounded-lg transition ${
                  isDark
                    ? "bg-gray-800 hover:bg-gray-700"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {/* <Github size={22} /> */}
              </a>

              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noreferrer"
                className={`p-3 rounded-lg transition ${
                  isDark
                    ? "bg-gray-800 hover:bg-gray-700"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {/* <Linkedin size={22} /> */}
              </a>
            </div>
          </div>

        </div>
      </main>
    </section>
  );
}