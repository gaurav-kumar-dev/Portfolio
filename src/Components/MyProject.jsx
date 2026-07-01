import React from "react";
import { ExternalLink } from "lucide-react";
import { useTheme } from "./ThemeContext";

export default function Project() {
  const { isDark } = useTheme();

  const projects = [
    {
      title: "DevConnect",
      description:
        "A full-stack social media platform with user authentication, posts, comments, likes, profiles and image uploads.",
      stack: ["React", "Tailwind", "Django", "DRF", "JWT", "MySQL"],
    },
    {
      title: "TaskFlow",
      description:
        "A Kanban-style project management application with drag & drop boards, tasks, deadlines and team collaboration.",
      stack: ["React", "Tailwind", "Django", "DRF", "JWT"],
    },
    {
      title: "HireHub",
      description:
        "A modern job portal where recruiters can post jobs and candidates can apply with resumes and profiles.",
      stack: ["React", "Tailwind", "Django", "MySQL"],
    },
    {
      title: "ShopSphere",
      description:
        "A complete e-commerce platform featuring authentication, cart, wishlist, orders and admin dashboard.",
      stack: ["React", "Tailwind", "Django", "DRF", "JWT"],
    },
    {
      title: "Expense Tracker Pro",
      description:
        "Track income, expenses and monthly budgets with interactive analytics and financial reports.",
      stack: ["React", "Tailwind", "Chart.js", "Django"],
    },
    {
      title: "CodeShare",
      description:
        "A platform where developers can share, search and bookmark reusable code snippets.",
      stack: ["React", "Tailwind", "DRF", "JWT"],
    },
    {
      title: "EventEase",
      description:
        "Event booking system with registrations, QR ticket generation and organizer dashboard.",
      stack: ["React", "Tailwind", "Django", "MySQL"],
    },
    {
      title: "BlogCMS",
      description:
        "A blogging platform with markdown editor, categories, comments and an admin content management system.",
      stack: ["React", "Tailwind", "DRF", "JWT"],
    },
  ];

  return (
    <section
      className={`min-h-screen px-6 md:px-20 py-12 transition-colors duration-300 ${
        isDark ? "bg-gray-950 text-white" : "bg-white text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <h1 className="font-mic text-5xl mb-4">Projects</h1>

        <div
          className={`w-24 h-1 mb-10 ${
            isDark ? "bg-white" : "bg-black"
          }`}
        ></div>

        <p
          className={`mb-10 text-lg ${
            isDark ? "text-gray-300" : "text-gray-700"
          }`}
        >
          These are the projects I'm planning to build to strengthen my
          full-stack development skills. Each one focuses on solving
          real-world problems while showcasing scalable backend architecture,
          clean frontend design and secure authentication.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`rounded-xl border p-6 transition-all duration-300 hover:-translate-y-2 ${
                isDark
                  ? "bg-gray-900 border-gray-800"
                  : "bg-gray-50 border-gray-300"
              }`}
            >
              <h2 className="font-mic text-3xl mb-4">
                {project.title}
              </h2>

              <p
                className={`mb-6 ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}
              >
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3 py-1 rounded-md text-sm ${
                      isDark
                        ? "bg-gray-800"
                        : "bg-gray-200"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    isDark
                      ? "bg-gray-800 hover:bg-gray-700"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {/* <Github size={18} /> */}
                  GitHub
                </button>

                <button
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    isDark
                      ? "bg-gray-800 hover:bg-gray-700"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  <ExternalLink size={18} />
                  Live Demo
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}