import './style.css';
const params = new URLSearchParams(window.location.search);
const currentSpace = params.get("space") || "it"; // default it
