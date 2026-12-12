import React, { useEffect } from "react";
import Skills from "./Skills";
import Projects from "./Projects";
import Experience from "./Experience";
import Blogs from "./Blogs";
import Contact from "./Contact";
import type { PortfolioData } from "../types";

interface BelowFoldProps {
  data: PortfolioData;
}

export default function BelowFold({
  data,
}: BelowFoldProps): React.JSX.Element {
  const { skills, projects, experience, blogs, contact, meta } = data;

  // The sections mount after the initial chunk, so restore deep links once
  // the browser has an element to scroll to.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Experience experience={experience} />
      <Blogs blogs={blogs} />
      <Contact contact={contact} tagline={meta.contact_tagline} />
    </>
  );
}
