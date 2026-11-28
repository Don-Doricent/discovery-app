import "./App.css";

function App() {
  const movies = [
    {
      title: "interstellar",
      genre: "science-fiction",
      year: 2011,
      description: "in a world where space is cool",
    },
    {
      title: "batman",
      genre: "superhero",
      year: 2009,
      description: "i hate u joker",
    },
    {
      title: "The Godfather",
      genre: "Crime",
      year: 1989,
      description: "i am mob boss lol",
    },
  ];

  const moods = ["Relaxed", "Adventurous", "Thoughtful"];

  console.log(moods);

  const dailyMood = moods.map((mood) => {
    return <li key={mood}>{mood}</li>;
  });

  console.log(movies[2].title);
  console.log(movies[0].genre);
  console.log(movies[1].year);

  const movieTitles = movies.map((movie) => {
    return <li key={movie.title}>{movie.title}</li>;
  });

  const movieCards = movies.map((movie) => {
    return (
      <article>
        <section key={movie.title}>
          <h2>{movie.title}</h2>
          <p>{movie.year}</p>
          <p>{movie.genre}</p>
          <p>{movie.description}</p>
        </section>
      </article>
    );
  });

  console.log(movieTitles);

  return (
    <>
      <main>
        <h1>Discovery App</h1>
        <p>A place to find out your next watch, based on how you're feeling.</p>
        <ul>{movieTitles}</ul>
        <ul>{dailyMood}</ul>
        <section className="card-container">{movieCards}</section>
      </main>
    </>
  );
}

export default App;
