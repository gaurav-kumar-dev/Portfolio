import React from "react";
import { useTheme } from "./ThemeContext";

export default function About() {
  const { isDark } = useTheme();

  const skills = [
    "React",
    "Tailwind CSS",
    "Django",
    "Django REST Framework",
    "REST APIs",
    "JWT Authentication",
    "MySQL",
    "Git",
    "GitHub",
  ];

  return (
    <section
      className={`min-h-[85vh] px-6 md:px-20 py-12 transition-colors duration-300 ${
        isDark ? "bg-gray-950 text-white" : "bg-white text-gray-900"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <h1 className="font-mic text-5xl mb-4">About Me</h1>

        <div
          className={`w-24 h-1 mb-8 ${
            isDark ? "bg-white" : "bg-black"
          }`}
        ></div>

        <p
          className={`text-lg leading-8 ${
            isDark ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Hi, I'm <span className="font-semibold">Gaurav Kumar</span>, a
          Full Stack Developer who enjoys building modern, responsive, and
          scalable web applications. I like turning ideas into clean,
          functional, and user-friendly products while continuously learning
          new technologies and improving my development skills.
        </p>

        <div className="mt-12">
          <h2 className="font-mic text-3xl mb-6">Tech Stack</h2>

          <div className="flex flex-wrap gap-4">
            {skills.map((skill) => (
              <span
                key={skill}
                className={`px-5 py-2 rounded-lg border transition-all duration-300 cursor-default ${
                  isDark
                    ? "bg-gray-900 border-gray-700 hover:bg-gray-800"
                    : "bg-gray-100 border-gray-300 hover:bg-gray-200"
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div
          className={`mt-14 p-6 rounded-xl border ${
            isDark
              ? "bg-gray-900 border-gray-800"
              : "bg-gray-50 border-gray-300"
          }`}
        >
          <h2 className="font-mic text-3xl mb-4">What I Do</h2>

          <ul
            className={`space-y-3 ${
              isDark ? "text-gray-300" : "text-gray-700"
            }`}
          >
            <li>• Develop responsive user interfaces with React & Tailwind CSS.</li>
            <li>• Build secure REST APIs using Django REST Framework.</li>
            <li>• Implement JWT Authentication for secure user access.</li>
            <li>• Design and manage MySQL databases.</li>
            <li>• Use Git & GitHub for version control and collaboration.</li>
            <li>• Focus on writing clean, maintainable, and reusable code.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}