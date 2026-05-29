import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import AppRouter from "./router/AppRouter";
import useAuthStore from "./store/useAuthStore";
import "./styles/globals.css";
import "./styles/animations.css";

function App() {
  const init = useAuthStore((state) => state.init);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0F1115] text-white">
        <AppRouter />
      </div>
    </BrowserRouter>
  );
}

export default App;
