import Navbar from "./components/Navbar";
import AppRoutes from "./AppRoutes";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <AppRoutes />
      {/* You can add Footer here later */}
    </div>
  );
}

export default App;
