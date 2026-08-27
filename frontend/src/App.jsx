import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import CropCatalog from './pages/CropCatalog';
import CoffeeCourse from './pages/CoffeeCourse';
import CategoryCourse from './pages/CategoryCourse';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/crops" element={<CropCatalog />} />

        <Route
          path="/crops/coffee"
          element={<CoffeeCourse />}
        />
        <Route
  path="/crops/coffee/category/:categoryId"
  element={<CategoryCourse />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;