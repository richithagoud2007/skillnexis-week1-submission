import React from "react";
export default function Button({ children, onClick, type = "button", variant = "" }) {
  return <button className={`btn ${variant}`} type={type} onClick={onClick}>{children}</button>;
}