import React from "react";
export default function Header({ siteName, tagline }) {
  return (
    <header className="topbar">
      <a className="brand" href="#home">{siteName}</a>
      <span className="tagline">{tagline}</span>
      <nav aria-label="Main navigation"><a href="#articles">Articles</a><a href="#about">About</a></nav>
    </header>
  );
}