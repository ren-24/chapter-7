import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Home";
import Inquiry from "./Inquiry";
import Page from "./Page";
import { Header } from "./Header"

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/inquiry" element={<Inquiry />} />
        <Route path="/posts/:id" element={<Page />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
