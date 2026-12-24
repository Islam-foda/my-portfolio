import React, { useState, useEffect } from "react";

import Header from "./components/Header";
import Main from "./components/Main";
import Projects from "./components/Projects";
import Skills from "./components/Skills.jsx";
import Footer from "./components/Footer";

import "./Data.js";
import { projects } from "./Data.js";

function App() {
  //functiong Dark mode
  const [isDark, setIsDark] = useState(true);
  function toggleDark() {
    setIsDark(!isDark);
  }

  const myProjects = projects.map((project) => {
    return project;
  });
  return (
    <>
      <Header isDark={isDark} toggleDark={toggleDark} />

      <Main isDark={isDark} />
      <Projects projects={myProjects} isDark={isDark} />
      <Skills isDark={isDark} />
      <button>
        <a
          className="wa-float"
          href="https://wa.me/201000396818?text=Hi%20there%2C%20I%20have%20a%20question."
          target="_blank"
          rel="noopener"
          aria-label="Chat with me on WhatsApp"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M16 3C9.383 3 4 8.383 4 15c0 2.559.805 4.93 2.176 6.88L5 29l7.33-1.98A11.94 11.94 0 0 0 16 27c6.617 0 12-5.383 12-12S22.617 3 16 3zm0 21.6c-1.941 0-3.75-.555-5.285-1.516l-.38-.238-4.35 1.176 1.163-4.242-.25-.41A9.55 9.55 0 0 1 6.4 15C6.4 9.706 10.706 5.4 16 5.4S25.6 9.706 25.6 15 21.294 24.6 16 24.6z"></path>
            <path d="M21.2 18.7c-.2-.1-1.2-.6-1.4-.7-.2-.1-.4-.1-.6.1-.2.2-.7.7-.9.9-.2.2-.3.2-.5.1-.2-.1-1-.4-1.8-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5.1-.1.2-.3.3-.4.1-.1.1-.3.2-.4.1-.1 0-.3 0-.4 0-.1-.6-1.5-.8-2.1-.2-.6-.4-.5-.6-.5h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.9 2.3 1 2.5c.1.2 1.8 2.8 4.4 4 .6.3 1.1.5 1.5.6.6.2 1.1.2 1.5.1.5-.1 1.2-.5 1.3-1 .2-.5.2-1 .1-1.1 0-.1-.2-.2-.4-.3z"></path>
          </svg>
        </a>
      </button>
      <Footer />
    </>
  );
}

export default App;
