import React from "react";
import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import Preferences from "./components/Preferences";

/* Sample movie data - edit as you like */
const movies = [
  {
    title: "The Shawshank Redemption",
    genre: "Drama",
    why: "Powerful story about hope, friendship and resilience. The character arcs and Morgan Freeman's narration make it unforgettable."
  },
  {
    title: "Inception",
    genre: "Sci-Fi / Thriller",
    why: "A thrilling, mind-bending heist inside dreams — brilliant visuals, layered storytelling, and Hans Zimmer's score."
  },
  {
    title: "The Grand Budapest Hotel",
    genre: "Comedy / Drama",
    why: "Wes Anderson's style: whimsical, colorful, and perfectly paced. The ensemble cast and production design charm me every time."
  },
  {
    title: "The Dark Knight",
    genre: "Action / Crime",
    why: "Dark, intense, and anchored by Heath Ledger's iconic performance as the Joker—an ideal superhero film with depth."
  }
];

export default function App() {
  return (
    <div className="container">
      <Header />
      <section className="intro">
        <h2>Introduction</h2>
        <p>
          I’ve loved movies since childhood — they are a window into other lives and worlds.
          I enjoy films that combine strong storytelling with memorable characters and striking visuals.
          Whether it’s something thought-provoking or an all-out adventure, I’m always watching.
        </p>
      </section>

      <section className="movies-list">
        <h2>My Top Movies</h2>
        <div className="grid">
          {movies.map((m) => (
            <MovieCard key={m.title} movie={m} />
          ))}
        </div>
      </section>

      <Preferences />
      <footer className="footer">
        <p>Built with ❤️ using React + Vite</p>
      </footer>
    </div>
  );
}
