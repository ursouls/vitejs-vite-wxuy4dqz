import { useState, useEffect } from "react";
import "./App.css";

const chapters = [
  { id: 1, verses: 20 },
  { id: 2, verses: 29 },
  { id: 3, verses: 22 },
  { id: 4, verses: 11 },
  { id: 5, verses: 14 },
  { id: 6, verses: 17 },
  { id: 7, verses: 17 },
  { id: 8, verses: 13 },
  { id: 9, verses: 21 },
  { id: 10, verses: 11 },
  { id: 11, verses: 19 },
  { id: 12, verses: 17 },
  { id: 13, verses: 18 },
  { id: 14, verses: 20 },
  { id: 15, verses: 8 },
  { id: 16, verses: 21 },
  { id: 17, verses: 18 },
  { id: 18, verses: 24 },
  { id: 19, verses: 21 },
  { id: 20, verses: 15 },
  { id: 21, verses: 27 },
  { id: 22, verses: 21 },
];

type Screen = "study" | "themes" | "overall" | "settings";

export default function App() {
  const [screen, setScreen] = useState<Screen>("study");
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const [openChapter, setOpenChapter] = useState<number | null>(null);
  const [doneVerses, setDoneVerses] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem("progress");
    if (saved) setDoneVerses(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("progress", JSON.stringify(doneVerses));
  }, [doneVerses]);

  const toggleVerse = (chapter: number, verse: number) => {
    const key = `${chapter}-${verse}`;
    setDoneVerses((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getProgress = (chapterId: number, total: number) => {
    let done = 0;
    for (let i = 1; i <= total; i++) {
      if (doneVerses[`${chapterId}-${i}`]) done++;
    }
    return Math.round((done / total) * 100);
  };

  return (
    <div className="app" data-theme={darkMode ? "dark" : "light"}>

      {/* HEADER */}
      <div className="header">
        <h1 className="title">REVELATIONS</h1>

        <div className="hamburger" onClick={() => setMenuOpen(true)}>
          ☰
        </div>
      </div>

      {/* OVERLAY */}
      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)} />
      )}

      {/* SIDE MENU */}
      <div className={`sideMenu ${menuOpen ? "open" : ""}`}>

        <div className="menuHeader">
          <span>Menu</span>
          <span onClick={() => setMenuOpen(false)}>✕</span>
        </div>

        <div className="menuItem" onClick={() => { setScreen("study"); setMenuOpen(false); }}>
          📖 Study
        </div>

        <div className="menuItem" onClick={() => { setScreen("themes"); setMenuOpen(false); }}>
          🌙 Themes
        </div>

        <div className="menuItem" onClick={() => { setScreen("overall"); setMenuOpen(false); }}>
          📊 Overall
        </div>

        <div className="menuItem" onClick={() => { setScreen("settings"); setMenuOpen(false); }}>
          ⚙ Settings
        </div>

      </div>

      {/* STUDY */}
      {screen === "study" &&
        chapters.map((ch) => {

          const progress = getProgress(ch.id, ch.verses);

          return (
            <div key={ch.id}>

              {/* CHAPTER CARD */}
              <div
                className="chapterCard"
                onClick={() =>
                  setOpenChapter(openChapter === ch.id ? null : ch.id)
                }
              >

                <div className="chapterTop">
                  <span>Chapter {ch.id}</span>
                  <span className="percent">{progress}%</span>
                </div>

                <div className="progressBar">
                  <div
                    className="progressFill"
                    style={{ width: `${progress}%` }}
                  />
                </div>

              </div>

              {/* DROPDOWN */}
              {openChapter === ch.id && (
                <div className="dropdown">

                  <div className="verseGrid">
                    {Array.from({ length: ch.verses }).map((_, v) => {
                      const key = `${ch.id}-${v + 1}`;
                      const isDone = doneVerses[key];

                      return (
                        <div
                          key={v}
                          className={`verseBox ${isDone ? "done" : ""}`}
                          onClick={() => toggleVerse(ch.id, v + 1)}
                        >
                          {v + 1}
                        </div>
                      );
                    })}
                  </div>

                </div>
              )}

            </div>
          );
        })}

      {/* THEMES */}
      {screen === "themes" && (
        <div className="cardScreen">

          <div className="menuItem" onClick={() => setDarkMode(false)}>
            ☀️ Light Mode
          </div>

          <div className="menuItem" onClick={() => setDarkMode(true)}>
            🌙 Dark Mode
          </div>

        </div>
      )}

      {screen === "overall" && (
        <div className="cardScreen">
          <div className="menuItem">📊 Coming soon</div>
        </div>
      )}

      {screen === "settings" && (
        <div className="cardScreen">
          <div className="menuItem">⚙ Settings</div>
        </div>
      )}

    </div>
  );
}