import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from "./components/Header"
import Generate from "./pages/Generate"
import Login from "./pages/Login"
import Register from "./pages/Register"
import PublicGallery from "./pages/PublicGallery"
import MyImages from "./pages/MyImages"
import ProtectedRoute from "./components/ProtectedRoute"
import ImageComments from "./pages/ImageComments"
import Profile from "./pages/Profile"
import Notifications from "./pages/Notifications"
const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Header />
       
         <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/gallery" element={<PublicGallery />} />

      
            <Route element={<ProtectedRoute />}>
              <Route path="/generate" element={<Generate />} />
              <Route path="/my-images" element={<MyImages />} />
              <Route path="/" element={<Navigate to="/generate" replace />} />
              <Route path="/comments/:id" element={<ImageComments />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/notifications" element={<Notifications />} />
            </Route>
          </Routes>
      </Router>
    </AuthProvider>
  )
};

export default App;