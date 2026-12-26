import React from "react";
export default function Footer({ author, year }) {
  return <footer className="footer">© {year} {author} · Built for Week 1 React practice.</footer>;
}