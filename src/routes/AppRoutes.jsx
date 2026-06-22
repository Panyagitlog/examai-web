import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Exam from "../pages/Exam";
import Result from "../pages/Result";
import AdminDashboard from "../pages/AdminDashboard";

import CreateExam from "../pages/admin/CreateExam";
import Questions from "../pages/admin/Questions";
import Results from "../pages/admin/Results";
import ExamList from "../pages/admin/ExamList";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/exam" element={<Exam />} />
        <Route path="/result" element={<Result />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/create-exam" element={<CreateExam />} />
        <Route path="/admin/questions" element={<Questions />} />
        <Route path="/admin/results" element={<Results />} />
        <Route path="/admin/exam-list" element={<ExamList />} />
        <Route path="/admin/exams" element={<ExamList />} />
      </Routes>
    </BrowserRouter>
  );
}
