import AdminServiceCenters from './pages/AdminServiceCenters';
import './App.css';
import Home from './Home';
import ServiceDetails from './pages/ServiceDetails';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/AdminDashboard';
import AdminBooking from './pages/AdminBooking';
import MyBookings from './pages/MyBookings';
import Loader from './components/Loader';
import FindCenters from './pages/FindCenters';
import AdminServices from './pages/AdminServices';

function App() {
  return (
    <>
      <Loader />
      <Navbar />

      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Home />
            <About />
            <Contact />
          </>
        }
        />
        <Route path="/services/:id" element={<ServiceDetails />} />
        <Route path='/login' element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={
          <ProtectedRoute>
            <h2>Welcome to your Profile!</h2>
          </ProtectedRoute>
        }
        />
        <Route path='/admin' element={
          <ProtectedRoute allowdRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
        />
        <Route path='/admin/bookings' element={
          <ProtectedRoute allowdRoles={['admin']}>
            <AdminBooking />
          </ProtectedRoute>
        }
        />
        <Route path='/my-bookings' element={
          <ProtectedRoute>
            <MyBookings />
          </ProtectedRoute>
        }
        />
        <Route path='/find-centers' element={<FindCenters />} />

        <Route path='/admin/service-centers' element={
          <ProtectedRoute allowdRoles={['admin']}>
            <AdminServiceCenters />
          </ProtectedRoute>
        } />
        <Route
          path="/admin-services"
          element={
            <ProtectedRoute>
              <AdminServices />
            </ProtectedRoute>
          }
        />

      </Routes>
      <Footer />

    </>
  );
}

export default App;
