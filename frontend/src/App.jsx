import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SearchTrain from "./pages/SearchTrain";
import BookingHistory from "./pages/BookingHistory";

import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Payment from "./pages/Payment";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route 
        path="/" 
        element={<Home />} />

        <Route 
        path="/login" 
        element={<Login />} />

        <Route path="/register" 
        element={<Register />} />

        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <SearchTrain />
            </ProtectedRoute>
          }
        />

        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <BookingHistory />
            </ProtectedRoute>
          }
        />
        <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
       <Route
          path="/payment"
          element={
            <ProtectedRoute>
              <Payment />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;