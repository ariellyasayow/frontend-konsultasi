import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LayoutMahasiswa from "./components/LayoutMahasiswa";
import LayoutDosen from "./components/LayoutDosen";
import LayoutAdmin from "./components/LayoutAdmin";
import StatusPengajuan from "./pages/mahasiswa/StatusPengajuan"; 
import PengaturanAkun from "./pages/PengaturanAkun";


// Auth
import Login from "./pages/auth/Login";
import SsoCallback from "./pages/auth/SsoCallback";

// Mahasiswa
import DashboardMahasiswa from "./pages/mahasiswa/DashboardMahasiswa";
import BookingForm from "./pages/mahasiswa/BookingForm";
import RiwayatMahasiswa from "./pages/mahasiswa/RiwayatMahasiswa";

// Dosen
import DashboardDosen from "./pages/dosen/DashboardDosen";
import DetailPengajuan from "./pages/dosen/DetailPengajuan";
import PengaturanJadwal from "./pages/dosen/PengaturanJadwal";
import RiwayatDosen from "./pages/dosen/RiwayatDosen";
import DashboardAdmin from "./pages/admin/DashboardAdmin";
import ManajemenAkun from "./pages/admin/ManajemenAkun";
import { AppProvider, useAppContext } from "./context/AppContext";

function ProtectedRole({ role, children }) {
  const { isAuthenticated, currentUser, currentDosen, currentAdmin, currentAuthUser } = useAppContext();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const roleHome =
    currentAuthUser?.role === "admin"
      ? "/admin/dashboard"
      : currentAuthUser?.role === "dosen"
        ? "/dosen/dashboard"
        : "/mahasiswa/dashboard";

  if (currentAuthUser?.role !== role) {
    return <Navigate to={roleHome} replace />;
  }

  if (role === "mahasiswa" && !currentUser) {
    return <div className="p-8 text-[#405a5c] font-bold">Profil mahasiswa tidak ditemukan.</div>;
  }

  if (role === "dosen" && !currentDosen) {
    return <div className="p-8 text-[#405a5c] font-bold">Profil dosen tidak ditemukan.</div>;
  }

  if (role === "admin" && !currentAdmin) {
    return <div className="p-8 text-[#405a5c] font-bold">Profil admin tidak ditemukan.</div>;
  }

  return children;
}

function App({ clerkEnabled = false }) {
  return (
    <AppProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-[#f0efe6] text-[#405a5c]">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login clerkEnabled={clerkEnabled} />} />
              <Route path="/sso-callback" element={<SsoCallback clerkEnabled={clerkEnabled} />} />
              <Route path="/pengaturan" element={<Navigate to="/mahasiswa/pengaturan" replace />} />

              <Route
                path="/admin"
                element={
                  <ProtectedRole role="admin">
                    <LayoutAdmin />
                  </ProtectedRole>
                }
              >
                <Route path="dashboard" element={<DashboardAdmin />} />
                <Route path="akun" element={<ManajemenAkun />} />
              </Route>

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
