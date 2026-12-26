import React from "react";
export default function Card({ post }) {
  return (
    <article className="post-card">
      <div className="card-meta"><span>{post.category}</span><span>{post.readTime}</span></div>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <time dateTime={post.date}>{new Date(post.date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time>
    </article>
  );
}