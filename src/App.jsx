import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LayoutMahasiswa from "./components/LayoutMahasiswa";
import LayoutDosen from "./components/LayoutDosen";
import StatusPengajuan from "./pages/mahasiswa/StatusPengajuan"; 
import PengaturanAkun from "./pages/PengaturanAkun";


// Auth
import Login from "./pages/auth/Login";

// Mahasiswa
import DashboardMahasiswa from "./pages/mahasiswa/DashboardMahasiswa";
import BookingForm from "./pages/mahasiswa/BookingForm";
import RiwayatMahasiswa from "./pages/mahasiswa/RiwayatMahasiswa";

// Dosen
import DashboardDosen from "./pages/dosen/DashboardDosen";
import DetailPengajuan from "./pages/dosen/DetailPengajuan";
import PengaturanJadwal from "./pages/dosen/PengaturanJadwal";
import RiwayatDosen from "./pages/dosen/RiwayatDosen";
import { AppProvider, useAppContext } from "./context/AppContext";

function ProtectedRole({ role, children }) {
  const { isAuthenticated, currentUser, currentDosen } = useAppContext();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role === "mahasiswa" && !currentUser) {
    return <Navigate to="/dosen/dashboard" replace />;
  }

  if (role === "dosen" && !currentDosen) {
    return <Navigate to="/mahasiswa/dashboard" replace />;
  }

  return children;
}

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-[#f0efe6] text-[#405a5c]">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/pengaturan" element={<Navigate to="/mahasiswa/pengaturan" replace />} />

              {/* Mahasiswa routes (Sekarang dibungkus oleh LayoutMahasiswa) */}
              <Route
                path="/mahasiswa"
                element={
                  <ProtectedRole role="mahasiswa">
                    <LayoutMahasiswa />
                  </ProtectedRole>
                }
              >
                <Route path="dashboard" element={<DashboardMahasiswa />} />
                <Route path="booking" element={<BookingForm />} />
                <Route path="riwayat" element={<RiwayatMahasiswa />} />
                <Route path="status" element={<StatusPengajuan />} />
                <Route path="pengaturan" element={<PengaturanAkun />} />
              </Route>
              
              {/* Dosen routes */}
              <Route
                path="/dosen"
                element={
                  <ProtectedRole role="dosen">
                    <LayoutDosen />
                  </ProtectedRole>
                }
              >
                <Route path="dashboard" element={<DashboardDosen />} />
                <Route path="detail-pengajuan/:bookingId" element={<DetailPengajuan />} />
                <Route path="detail-pengajuan" element={<Navigate to="/dosen/dashboard" replace />} />
                <Route path="jadwal" element={<PengaturanJadwal />} />
                <Route path="riwayat" element={<RiwayatDosen />} />
                <Route path="pengaturan" element={<PengaturanAkun />} />
              </Route>
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
