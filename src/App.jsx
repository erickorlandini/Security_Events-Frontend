import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import EventList from "./pages/eventList";
import EventCreate from "./pages/eventCreate";
import Dashboard from "./pages/dashboard";
import "./App.css";
import LoginSimulator from "./pages/loginSimulator";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/events" element={<EventList />} />
          <Route path="/create" element={<EventCreate />} />
          <Route path="/login-sim" element={<LoginSimulator />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;