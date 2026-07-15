import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import ScrollToTop from "./Header/scrollToTop";
import Home from "./components/Homepage/Home";
import Navbar from "./Header/Navbar";
import Main from "./components/main/mainContents";
import Cards from "./components/cards/cards";
import Details from "./components/DetailsPage/Details";
import ErrorPage from "./components/Homepage/errorPage";
import SharedLayout from "./Header/sharedLayout";

import { AuthProvider } from "./context/AuthContext";
import { SavedJobsProvider } from "./context/SavedJobsContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import * as jobsApi from "./api/jobsApi";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import RecruiterLogin from "./pages/Auth/RecruiterLogin";
import RecruiterRegister from "./pages/Auth/RecruiterRegister";
import AdminLogin from "./pages/Auth/AdminLogin";
import Profile from "./pages/Profile/Profile";
import AppliedJobs from "./pages/Profile/AppliedJobs";
import SavedJobs from "./pages/Profile/SavedJobs";
import RecruiterDashboard from "./pages/Recruiter/RecruiterDashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";

const DARK_THEME_KEY = "devjobs_dark_theme";

function App() {
  // theme toggle state - persisted across refreshes (requirement: "Persistent Dark Mode")
  const [darkTheme, setDarkTheme] = useState(() => localStorage.getItem(DARK_THEME_KEY) === "true");

  useEffect(() => {
    localStorage.setItem(DARK_THEME_KEY, darkTheme);
    document.body.classList.toggle("body-midnight", darkTheme);
  }, [darkTheme]);

  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 12, totalPages: 1 });
  const [searchParams, setSearchParams] = useState({});

  const loadJobs = useCallback((params = {}, page = 1) => {
    setIsLoading(true);
    const overlay = document.querySelector(".modal-overlay");
    if (overlay) overlay.style.display = "block";

    jobsApi
      .fetchJobs({ ...params, page, limit: 12 })
      .then((res) => {
        setData(res.data);
        setPagination(res.pagination);
      })
      .catch((err) => {
        console.log(err);
        setData([]);
      })
      .finally(() => {
        setIsLoading(false);
        if (overlay) overlay.style.display = "none";
      });
  }, []);

  useEffect(() => {
    loadJobs(searchParams, 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (params) => {
    setSearchParams(params);
    loadJobs(params, 1);
  };

  const handlePageChange = (page) => {
    loadJobs(searchParams, page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AuthProvider>
      <SavedJobsProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route
              path="/"
              element={
                <SharedLayout darkTheme={darkTheme} setDarkTheme={setDarkTheme} />
              }>
              <Route
                index
                element={
                  <Home isLoading={isLoading}>
                    <Navbar darkTheme={darkTheme} onSearch={handleSearch} />
                    <Main
                      data={data}
                      isLoading={isLoading}
                      darkTheme={darkTheme}
                      pagination={pagination}
                      onPageChange={handlePageChange}
                      searchParams={searchParams}>
                      <Cards data={data} darkTheme={darkTheme} />
                    </Main>
                  </Home>
                }
              />
              <Route
                path="positions/:positionId"
                element={<Details darkTheme={darkTheme} />}
              />

              {/* ---------- Auth ---------- */}
              <Route path="login" element={<Login darkTheme={darkTheme} />} />
              <Route path="register" element={<Register darkTheme={darkTheme} />} />
              <Route path="recruiter/login" element={<RecruiterLogin darkTheme={darkTheme} />} />
              <Route path="recruiter/register" element={<RecruiterRegister darkTheme={darkTheme} />} />
              <Route path="admin/login" element={<AdminLogin darkTheme={darkTheme} />} />

              {/* ---------- Job seeker (protected) ---------- */}
              <Route
                path="profile"
                element={
                  <ProtectedRoute roles={["user"]}>
                    <Profile darkTheme={darkTheme} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="profile/applied-jobs"
                element={
                  <ProtectedRoute roles={["user"]}>
                    <AppliedJobs darkTheme={darkTheme} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="profile/saved-jobs"
                element={
                  <ProtectedRoute roles={["user"]}>
                    <SavedJobs darkTheme={darkTheme} />
                  </ProtectedRoute>
                }
              />

              {/* ---------- Recruiter (protected) ---------- */}
              <Route
                path="recruiter/dashboard"
                element={
                  <ProtectedRoute roles={["recruiter"]}>
                    <RecruiterDashboard darkTheme={darkTheme} />
                  </ProtectedRoute>
                }
              />

              {/* ---------- Admin (protected) ---------- */}
              <Route
                path="admin/dashboard"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminDashboard darkTheme={darkTheme} />
                  </ProtectedRoute>
                }
              />
            </Route>
            <Route path="*" element={<ErrorPage darkTheme={darkTheme} />} />
          </Routes>
        </BrowserRouter>
      </SavedJobsProvider>
    </AuthProvider>
  );
}

export default App;
