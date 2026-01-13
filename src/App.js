import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Register from "./components/Register";
import Login from "./components/Login";
import EventList from "./components/EventList";
import BookingPage from "./components/BookTicket";
import { AuthProvider, AuthContext } from "./auth/AuthContext";

function App() {
  return (
    <>
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/events"  element={
              <PrivateRoute>
                <EventList />
              </PrivateRoute>
            }
          />
         <Route
            path="/book/:eventId"  element={
                    <PrivateRoute>
                      <BookingPage />
                    </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </AuthProvider>
    </>
  );
}

function PrivateRoute({ children }) {
  const { token } = useContext(AuthContext);

  return token ? children : <Navigate to="/login" replace />;
}

export default App;
