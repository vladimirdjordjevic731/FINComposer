import { useLocation, useNavigate } from "react-router";
import logo from "../assets/logo.png";
import lupa from "../assets/lupa.png";
import "../styles/HomePage.styles.css";

const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = Math.floor(Math.abs(Math.sin(hash) * 16777215)).toString(16);
  return "#" + color.padStart(6, "0");
};

function HomePage() {
  const navigate = useNavigate();
  useLocation();

  const canGoBack = window.navigation?.canGoBack ?? window.history.length > 1;
  const canGoForward = window.navigation?.canGoForward ?? false;

  const username = "Korisnik";

  return (
    <div className="home-page">
      <header className="home-topbar">
        <div className="home-top-left">
          <div className="home-logo-container">
            <img src={logo} className="home-logo" alt="Stopify logo" />
            <h1 className="home-logo-text">Stopify</h1>
          </div>

          <div className="home-nav-arrows">
            <button
              className="home-arrow-btn"
              onClick={() => navigate(-1)}
              disabled={!canGoBack}
              title="Prethodna strana"
            >
              &lt;
            </button>
            <button
              className="home-arrow-btn"
              onClick={() => navigate(1)}
              disabled={!canGoForward}
              title="Sledeća strana"
            >
              &gt;
            </button>
          </div>
        </div>

        <div className="home-top-middle">
          <button className="home-icon-btn" onClick={() => navigate("/home")} title="Home">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3L12 3z" />
            </svg>
          </button>

          <div className="home-search">
            <img src={lupa} className="home-search-icon" alt="" />
            <input type="text" id="search" placeholder="Search" autoComplete="off" />
          </div>
        </div>

        <div className="home-top-right">
          <button
            className="home-account-btn"
            onClick={() => navigate("/account")}
            style={{ backgroundColor: getAvatarColor(username) }}
            title="Moj nalog"
          >
            {username.charAt(0).toUpperCase()}
          </button>

          <button className="home-logout-btn" onClick={() => navigate("/")}>
            Log Out
          </button>
        </div>
      </header>

      <aside className="home-left">
        <h2>Stopify Home</h2>
      </aside>

      <main className="home-middle">
        <h2>Middle Section</h2>
      </main>

      <aside className="home-right">
        <h2>Right Section</h2>
      </aside>

      <footer className="home-player">
        <div className="home-now-playing">
          <div className="home-player-cover" />
          <div className="home-song-info">
            <h3>Song Title</h3>
            <p>Artist Name</p>
          </div>
        </div>

        <div className="home-song-controls">
          <button className="home-control-btn">Shuffle</button>
          <button className="home-control-btn">Prev</button>
          <button className="home-play-btn">Play</button>
          <button className="home-control-btn">Next</button>
          <button className="home-control-btn">Repeat</button>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
