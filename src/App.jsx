import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LayoutMahasiswa from "./components/LayoutMahasiswa";
import LayoutDosen from "./components/LayoutDosen";
import StatusPengajuan from "./pages/mahasiswa/StatusPengajuan"; 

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

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />

            {/* Mahasiswa routes (Sekarang dibungkus oleh LayoutMahasiswa) */}
            <Route path="/mahasiswa" element={<LayoutMahasiswa />}>
              <Route path="dashboard" element={<DashboardMahasiswa />} />
              <Route path="booking" element={<BookingForm />} />
              <Route path="riwayat" element={<RiwayatMahasiswa />} />
              <Route path="status" element={<StatusPengajuan />} />
            </Route>
            
            {/* Dosen routes (Nanti kita buatkan LayoutDosen juga) */}
            <Route path="/dosen" element={<LayoutDosen />}>
              <Route path="dashboard" element={<DashboardDosen />} />
              <Route path="detail-pengajuan" element={<DetailPengajuan />} />
              <Route path="jadwal" element={<PengaturanJadwal />} />
              <Route path="riwayat" element={<RiwayatDosen />} />
            </Route>
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;