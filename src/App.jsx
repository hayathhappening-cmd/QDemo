import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen";
import Home from "./pages/Home";
import SmoothScroll from "./SmoothScroll";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <BrowserRouter>
      {/* Global UI elements go here */}
      <CustomCursor />

      <SmoothScroll>
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </SmoothScroll>
    </BrowserRouter>
  );
}

export default App;
