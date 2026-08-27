import './CropCatalog.css';
import crops from '../data/crops';

function CropCatalog() {
  return (
    <div className="crop-catalog">
      <div className="catalog-header">
        <p className="catalog-label">AGRICULTURE COURSES</p>

        <h1>Explore Our Crops</h1>

        <p>
          Choose a crop and start your agricultural learning journey.
        </p>
      </div>

      <div className="catalog-grid">
        {crops.map((crop) => (
          <div className="catalog-card" key={crop.id}>
            <div className="catalog-icon">🌱</div>

            <h2>{crop.name}</h2>

            <p>
              Learn practical knowledge and skills related to {crop.name}.
            </p>

            <button>Explore Course</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CropCatalog;