import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import InvestorDashboard from "./components/landingPage";
import CommitmentsPage from "./components/commitmentsPage";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<InvestorDashboard />} />
        <Route path="/commitments" element={<CommitmentsPage />} />
      </Routes>
    </Router>
  );
};

export default App;
