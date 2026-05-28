import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./routes/Home";
import Drama from "./routes/Drama";
import Comedy from "./routes/Comedy";
import Footer from "./components/Footer";
import QuickBtn from "./components/QuickBtn";
import RecommendDetail from "./components/RecommendDetail";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Drama" element={<Drama />} />
        <Route path="/Comedy" element={<Comedy />} />
        <Route path="/RecommendDetail/:id" element={<RecommendDetail />} />
      </Routes>
      <Footer />
      <QuickBtn />
    </>
  );
}

export default App;
