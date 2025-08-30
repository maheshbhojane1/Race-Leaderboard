import Leaderboard from "../component/Leaderboard";

export default function Home() {
  return (
    <div>
      <header>
        <div className="container header-content">
          <a href="/" className="wordmark">toglac</a>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <h1>Race Leaderboard</h1>
          <p>New races start daily. First race begins Sept 1.</p>
        </div>
      </section>

      <Leaderboard />
    </div>
  );
}
