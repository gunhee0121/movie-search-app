import { useState, useEffect } from "react";
import "./App.css";

const API_KEY = process.env.REACT_APP_TMDB_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w300";

function App() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);

  // 처음 접속하면 인기 영화 불러오기
  useEffect(() => {
    fetchPopular();
  }, []);

  // 인기 영화 가져오기
  const fetchPopular = async () => {
    setLoading(true);
    const res = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=ko-KR`
    );
    const data = await res.json();
    setMovies(data.results);
    setLoading(false);
  };

  // 영화 검색
  const searchMovies = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const res = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&language=ko-KR`
    );
    const data = await res.json();
    setMovies(data.results);
    setLoading(false);
    setSelected(null);
  };

  return (
    <div className="app">
      <h1 className="title">🎬 영화 검색 앱</h1>

      {/* 검색창 */}
      <div className="search-box">
        <input
          type="text"
          placeholder="영화 제목을 검색하세요..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchMovies()}
        />
        <button onClick={searchMovies}>검색</button>
        <button onClick={fetchPopular}>인기 영화</button>
      </div>

      {/* 로딩 */}
      {loading && <p className="loading">불러오는 중...</p>}

      {/* 선택된 영화 상세 */}
      {selected && (
        <div className="detail">
          <img
            src={selected.poster_path
              ? `${IMG_URL}${selected.poster_path}`
              : "https://via.placeholder.com/100x150"}
            alt={selected.title}
          />
          <div className="detail-info">
            <h2>{selected.title}</h2>
            <p className="meta">
              {selected.release_date?.slice(0, 4)} ·
              ⭐ {selected.vote_average?.toFixed(1)}
            </p>
            <p className="overview">{selected.overview || "줄거리 정보가 없어요."}</p>
            <button onClick={() => setSelected(null)}>닫기</button>
          </div>
        </div>
      )}

      {/* 영화 목록 */}
      <div className="grid">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="card"
            onClick={() => setSelected(movie)}
          >
            <img
              src={movie.poster_path
                ? `${IMG_URL}${movie.poster_path}`
                : "https://via.placeholder.com/200x300"}
              alt={movie.title}
            />
            <div className="card-body">
              <p className="card-title">{movie.title}</p>
              <p className="card-year">{movie.release_date?.slice(0, 4)}</p>
              <p className="card-rating">⭐ {movie.vote_average?.toFixed(1)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;