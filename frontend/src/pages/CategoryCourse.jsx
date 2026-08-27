import { useParams } from 'react-router-dom';
import coffeeCategories from '../data/coffeeCategories';
import './CategoryCourse.css';

function CategoryCourse() {
  const { categoryId } = useParams();

  const category = coffeeCategories.find(
    (item) => item.id === Number(categoryId)
  );

  if (!category) {
    return <h1>Category not found</h1>;
  }

  return (
    <div className="category-course">

      <section className="category-header">
        <p className="course-label">COFFEE COURSE</p>

        <h1>{category.name}</h1>

        <p>
          You have selected this learning category.
        </p>

        <div className="selected-types">
          {category.types.map((type) => (
            <span key={type}>{type}</span>
          ))}
        </div>
      </section>

      <section className="learning-path">

        <h2>Your Learning Path</h2>

        <p className="learning-description">
          Complete the levels and their video lessons to progress
          through this course.
        </p>

        <div className="coming-soon">
          <div className="coming-icon">📚</div>

          <h3>Learning Levels</h3>

          <p>
            The levels and video modules for this category
            will be added here.
          </p>
        </div>

      </section>

    </div>
  );
}

export default CategoryCourse;