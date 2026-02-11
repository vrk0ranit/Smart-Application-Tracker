import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import AddJob from "./pages/AddJob";
import Resumes from "./pages/Resumes";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard/></ProtectedRoute>} />
        <Route path="/jobs" element={
          <ProtectedRoute><Jobs/></ProtectedRoute>} />
        <Route path="/add-job" element={
          <ProtectedRoute><AddJob/></ProtectedRoute>} />
        <Route path="/resumes" element={
          <ProtectedRoute><Resumes/></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
