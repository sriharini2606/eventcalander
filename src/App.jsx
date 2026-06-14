import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import CalendarPage from "./pages/CalendarPage.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import EventPage from "./pages/EventPage.jsx";
import AddEventPage from "./pages/AddEventPage.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/category/:categoryId" element={<CategoryPage />} />
        <Route path="/event/:eventId" element={<EventPage />} />
        <Route path="/add-event" element={<AddEventPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;