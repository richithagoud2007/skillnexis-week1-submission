import React, { useMemo, useState } from "react";
import initialPosts from "./data/posts.json";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Card from "./components/Card.jsx";
import Button from "./components/Button.jsx";
import Form from "./components/Form.jsx";

export default function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(posts.map((post) => post.category))];

  const visiblePosts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesSearch = post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query);
      const matchesCategory = category === "All" || post.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [posts, search, category]);

  function addPost(newPost) {
    setPosts((currentPosts) => [newPost, ...currentPosts]);
    setCategory("All");
    setSearch("");
  }

  return (
    <div id="home">
      <Header siteName="The Learning Journal" tagline="Notes from a student developer" />
      <main className="container">
        <section className="hero">
          <p className="eyebrow">LEARN · BUILD · SHARE</p>
          <h1>Ideas for your next <span>build.</span></h1>
          <p>Short articles about web development, coding fundamentals and the journey of learning technology.</p>
        </section>

        <section className="controls" id="articles" aria-label="Search and filter articles">
          <div>
            <label htmlFor="search">Search articles</label>
            <input id="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try React or CSS..." />
          </div>
          <div>
            <label htmlFor="category">Filter by category</label>
            <select id="category" value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
          <Button variant="light" onClick={() => { setSearch(""); setCategory("All"); }}>Clear filters</Button>
        </section>

        <section className="posts-section">
          <div className="section-heading"><h2>Latest articles</h2><span>{visiblePosts.length} posts</span></div>
          {visiblePosts.length > 0 ? (
            <div className="post-grid">{visiblePosts.map((post) => <Card key={post.id} post={post} />)}</div>
          ) : (
            <p className="empty">No articles match your search. Try another keyword or category.</p>
          )}
        </section>

        <section className="about-box" id="about">
          <h2>About this blog</h2>
          <p>This sample blog UI is a Week 1 internship exercise. It demonstrates reusable React components, props, state, JSON data, search and category filtering.</p>
        </section>

        <Form onAddPost={addPost} />
      </main>
      <Footer author="Richitha" year={new Date().getFullYear()} />
    </div>
  );
}