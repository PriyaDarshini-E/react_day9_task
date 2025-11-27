import React from "react";
import { Routes, Route } from "react-router-dom";
import ReviewForm from "./pages/ReviewForm";
import ReviewList from "./pages/ReviewList";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<ReviewForm />} />
        <Route path="/reviews" element={<ReviewList />} />
      </Routes>
    </>  
  );
};

export default App;
