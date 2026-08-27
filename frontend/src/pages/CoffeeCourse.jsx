import './CoffeeCourse.css';
import coffeeCategories from '../data/coffeeCategories';
import { Link } from 'react-router-dom';
function CoffeeCourse() {
  return (
    <div className="coffee-course">

      <section className="coffee-hero">
        <div className="coffee-hero-content">
          <p className="course-label">AGRICULTURE COURSE</p>

          <h1>Coffee</h1>

          <p>
            Explore structured learning about coffee cultivation,
            varieties, practical farming techniques, and more.
          </p>

          <button className="start-course-btn">
            Start Learning
          </button>
        </div>

        <div className="coffee-visual">
          ☕
        </div>
      </section>

      <section className="coffee-overview">
        <h2>Coffee Course</h2>

        <p>
          Build your knowledge step by step through structured
          learning levels and practical modules.
        </p>

        <div className="course-info-grid">

          <div className="course-info-card">
            <span>📚</span>
            <h3>Structured Learning</h3>
            <p>
              Learn through progressive levels and modules.
            </p>
          </div>

          <div className="course-info-card">
            <span>🎥</span>
            <h3>Video Lessons</h3>
            <p>
              Learn using practical agricultural lessons.
            </p>
          </div>

          <div className="course-info-card">
            <span>📝</span>
            <h3>Assessments</h3>
            <p>
              Test your knowledge after completing your learning.
            </p>
          </div>

          <div className="course-info-card">
            <span>🏆</span>
            <h3>Certificate</h3>
            <p>
              Earn a certificate after completing the complete
              Coffee learning path.
            </p>
          </div>

        </div>
      </section>
<section className="coffee-categories">

  <h2>Choose Your Learning Category</h2>

  <p>
    Choose one category and learn the two coffee types included in it.
  </p>

  <div className="category-grid">

    {coffeeCategories.map((category) => (
      <div className="category-card" key={category.id}>

        <h3>{category.name}</h3>

        <div className="category-types">
          {category.types.map((type) => (
            <span key={type}>{type}</span>
          ))}
        </div>

        <Link
          to={`/crops/coffee/category/${category.id}`}
          className="category-btn"
        >
          Choose Category
        </Link>

      </div>
    ))}

  </div>

</section>
      

    </div>
  );
}

export default CoffeeCourse;