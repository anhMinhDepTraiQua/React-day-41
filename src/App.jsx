import Home from "./pages/Home";
import { BrowserRouter, Route, Routes } from "react-router";
export default function App() {
  return (
    <BrowserRouter basename="/React-day-41">
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
