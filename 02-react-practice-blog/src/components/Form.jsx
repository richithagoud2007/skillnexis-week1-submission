import React from "react";
import { useState } from "react";
import Button from "./Button.jsx";

export default function Form({ onAddPost }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Web Development");

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    onAddPost({
      id: Date.now(),
      title: title.trim(),
      category,
      date: new Date().toISOString().slice(0, 10),
      excerpt: "A new practice post added using the React form component.",
      readTime: "3 min read"
    });
    setTitle("");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label htmlFor="post-title">Add a practice post</label>
      <div className="form-row">
        <input id="post-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Enter a post title" required />
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option>Web Development</option><option>CSS</option><option>JavaScript</option><option>React</option><option>Tools</option>
        </select>
        <Button type="submit">Add post</Button>
      </div>
    </form>
  );
}