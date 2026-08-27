import './Home.css';
import crops from '../data/crops';
import { Link } from 'react-router-dom';
function Home() {
  return (
    <div className="home">
      <nav className="navbar">
        <div className="logo">
          🌱 AgriLearn
        </div>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
          <button className="login-btn">Login</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">AGRICULTURE CAPACITY BUILDING</p>

          <h1>
            Learn Agriculture.
            <br />
            Grow Your Future.
          </h1>

          <p className="hero-description">
            Practical and structured agricultural education
            designed for smallholder farmers.
          </p>

          <Link to="/crops" className="explore-btn">
  Explore Courses
</Link>
        </div>

        <div className="hero-image">
          🌾
        </div>
      </section>

      <section className="features">
        <h2>Learn. Practice. Grow.</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <span>📚</span>
            <h3>Structured Learning</h3>
            <p>
              Learn through progressive levels and modules.
            </p>
          </div>

          <div className="feature-card">
            <span>🎥</span>
            <h3>Video Lessons</h3>
            <p>
              Learn through practical agricultural video lessons.
            </p>
          </div>

          <div className="feature-card">
            <span>📝</span>
            <h3>Assessments</h3>
            <p>
              Test your knowledge after completing your learning.
            </p>
          </div>

          <div className="feature-card">
            <span>📈</span>
            <h3>Track Progress</h3>
            <p>
              Monitor your learning progress throughout the course.
            </p>
          </div>
        </div>
      </section>

      <section className="courses" id="courses">
        <h2>Explore Our Crops</h2>

        <p>
          Choose a crop and start your agricultural learning journey.
        </p>

        <div className="crop-grid">
  {crops.map((crop) => (
    <div className="crop-card" key={crop.id}>
      {crop.name}
    </div>
  ))}
</div>
      </section>

      <footer>
        <p>© 2026 AgriLearn. Agriculture Education Platform.</p>
      </footer>
    </div>
  );
}

export default Home;