import { useEffect, useState } from "react";
import raceData from "../data/raceData.json";
// import "../App.css";

export default function Leaderboard() {
  const [filter, setFilter] = useState("recent");
  const [data, setData] = useState([]);
  const [counter, setCounter] = useState(120); // 2 mins

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return (
      date.toLocaleDateString() +
      " " +
      date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  };

  const getFilteredData = () => {
    let sorted = [...raceData];
    if (filter === "recent") {
      sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (filter === "voted") {
      sorted.sort((a, b) => b.votes - a.votes);
    } else if (filter === "rated") {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    sorted.forEach((p, i) => (p.rank = i + 1));
    return sorted;
  };

  useEffect(() => {
    setData(getFilteredData());

    const timer = setInterval(() => {
      setCounter((prev) => {
        if (prev === 0) {
          setData(getFilteredData());
          return 120;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [filter]);

  const minutes = Math.floor(counter / 60);
  const seconds = String(counter % 60).padStart(2, "0");

  return (
    <main className="container">
      <div className="filters">
        <button
          className={filter === "recent" ? "btn btn-primary" : "btn btn-ghost"}
          onClick={() => setFilter("recent")}
        >
          Most Recent
        </button>
        <button
          className={filter === "voted" ? "btn btn-primary" : "btn btn-ghost"}
          onClick={() => setFilter("voted")}
        >
          Most Voted
        </button>
        <button
          className={filter === "rated" ? "btn btn-primary" : "btn btn-ghost"}
          onClick={() => setFilter("rated")}
        >
          Top Rated
        </button>
      </div>

      <div className="leaderboard">
        <div className="leaderboard-header">
          <h2 className="leaderboard-title">Current Standings</h2>
          <span className="refresh-info">
            Auto-refreshing in {minutes}:{seconds}
          </span>
        </div>

        <table className="leaderboard-table">
          <thead>
            <tr>
              <th style={{ width: "60px" }}>Rank</th>
              <th>Participant</th>
              <th style={{ textAlign: "center" }}>Votes</th>
              <th style={{ textAlign: "center" }}>Rating</th>
              <th style={{ textAlign: "right" }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((p) => (
              <tr key={p.id}>
                <td className="rank">#{p.rank}</td>
                <td>
                  <div className="participant">
                    <div className="avatar">{p.initials}</div>
                    <div className="participant-info">
                      <span className="participant-name">{p.name}</span>
                      <span className="participant-location">{p.location}</span>
                    </div>
                  </div>
                </td>
                <td className="stats vote-count">{p.votes}</td>
                <td className="stats rating">{p.rating.toFixed(1)}</td>
                <td className="date" style={{ textAlign: "right" }}>
                  {formatDate(p.date)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
