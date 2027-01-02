import { useState } from "react";

function Counter({ label }) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <span>{label}: {count} </span>
      <button onClick={() => setCount(c => c - 1)}>-</button>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

function LikeButton({ label }) {
  const [liked, setLiked] = useState(false);

  return (
    <button aria-pressed={liked} onClick={() => setLiked(l => !l)}>
      {liked ? "❤️ Liked" : "🤍 Like"} {label}
    </button>
  );
}

export default function App() {
  return (
    <main>
      <h2>Counters</h2>
      <Counter label="Apples" />
      <Counter label="Bananas" />
      <Counter label="Cherries" />

      <h2>Likes</h2>
      <LikeButton label="Post 1" />
      <LikeButton label="Post 2" />
      <LikeButton label="Post 3" />
    </main>
  );
}
