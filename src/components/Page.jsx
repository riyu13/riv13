import { useEffect } from "react";
import { ui } from "../data/ui";
import { resume } from "../data/resume";
import Nav from "./Nav";
import Hero from "./Hero";
import Marquee from "./Marquee";
import About from "./About";
import Journey from "./Journey";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";

const Page = ({ lang, section, dark, onTheme }) => {
  const t = ui[lang];
  const cv = resume[lang];

  useEffect(() => {
    document.documentElement.lang = t.lang;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [t.lang, dark]);

  useEffect(() => {
    if (section) document.getElementById(section)?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [section]);

  return (
    <>
      <Nav t={t} dark={dark} onTheme={onTheme} />
      <main>
        <Hero t={t} />
        <Marquee items={cv.skillGroups[0].skills.map(([name]) => name)} />
        <About t={t} paragraphs={cv.about} />
        <Journey t={t} items={cv.experiences} />
        <Education t={t} items={cv.education} />
        <Skills t={t} groups={cv.skillGroups} />
        <Projects t={t} />
        <Contact t={t} />
      </main>
    </>
  );
};

export default Page;
