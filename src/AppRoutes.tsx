import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import PageNotFound from "./pages/PageNotFound";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* 404 page */}
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default AppRoutes;
