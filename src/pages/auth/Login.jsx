import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("mahasiswa"); // 'mahasiswa' atau 'dosen'
  
  // State untuk form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg(""); // Reset error setiap kali submit

    // LOGIKA VALIDASI EMAIL KAMPUS
    if (activeTab === "mahasiswa") {
      if (!email.endsWith("@student.unklab.ac.id")) {
        setErrorMsg("Akses ditolak. Mahasiswa wajib menggunakan email @student.unklab.ac.id");
        return; // Hentikan eksekusi login
      }
    } else {
      // Validasi dosen (bisa ditambahkan khusus jika perlu, misal @unklab.ac.id)
      if (!email.includes("@")) {
         setErrorMsg("Masukkan format email dosen yang valid.");
         return;
      }
    }

    // Jika lolos validasi, arahkan ke dashboard masing-masing
    // Nanti di sini ditambahkan logika Axios untuk nembak API Backend
    console.log(`Login sukses sebagai ${activeTab} dengan email ${email}`);
    
    if (activeTab === "mahasiswa") {
      navigate("/mahasiswa/dashboard");
    } else {
      navigate("/dosen/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      {/* NAVBAR BOHONGAN (Tanpa tombol Keluar) */}
      <header className="absolute top-0 w-full flex justify-between items-center p-6 lg:px-12 z-10">
        <div className="font-bold text-2xl text-slate-800">Konsultasi<span className="text-blue-600">App</span></div>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-500">
          <a href="#" className="hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1">Panduan</a>
            {/* Link Jurnal - Mengarah ke Cogito Unklab */}
            <a 
                href="https://cogito.unklab.ac.id/index.php/cogito" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all"
            >
                Jurnal
            </a>

            {/* Link Arsip - Mengarah ke Repository Unklab */}
            <a 
                href="http://repository.unklab.ac.id/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all"
            >
                Arsip
            </a>
        </nav>
      </header>

      {/* KONTEN UTAMA - SPLIT SCREEN */}
      <main className="flex-1 flex flex-col lg:flex-row pt-20 lg:pt-0">
        
        {/* Sisi Kiri: Teks Promosi */}
        <div className="flex-1 flex flex-col justify-center px-8 lg:px-20 py-12">
          <div className="inline-block px-3 py-1 bg-cyan-100 text-cyan-800 text-xs font-bold tracking-wide uppercase rounded-full mb-6 w-max">
            Perspektif Akademik
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight text-slate-900 mb-6">
            Memberdayakan Generasi Unggul dalam Akademik.
          </h1>
          <p className="text-gray-600 text-lg mb-10 max-w-lg">
            Portal khusus untuk bimbingan skripsi, manajemen jadwal, dan kolaborasi ilmiah. Rasakan antarmuka yang disempurnakan untuk efisiensi bimbingan.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-slate-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5z"/><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"/></svg>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Akses Mahasiswa</h3>
                <p className="text-xs text-gray-500">Bimbingan & Tugas</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-slate-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Portal Dosen</h3>
                <p className="text-xs text-gray-500">Manajemen Antrean</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sisi Kanan: Area Form Login */}
        <div className="flex-1 bg-slate-50 flex items-center justify-center p-6 lg:p-12 relative overflow-hidden">
           {/* Dekorasi Background */}
           <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-white rounded-full opacity-50 blur-3xl"></div>
           
           <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 z-10">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Selamat Datang Kembali</h2>
              <p className="text-sm text-gray-500 mb-8">Masuk untuk mengakses dashboard akademik Anda.</p>

              {/* TAB SWITCHER */}
              <div className="flex p-1 bg-gray-100 rounded-lg mb-6 relative">
                {/* Background aktif (Pill slider) */}
                <div 
                  className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-md shadow transition-transform duration-300 ease-in-out ${activeTab === 'dosen' ? 'translate-x-full left-1' : 'left-1'}`}
                ></div>
                
                <button 
                  onClick={() => { setActiveTab("mahasiswa"); setErrorMsg(""); }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md relative z-10 transition-colors duration-300 ${activeTab === "mahasiswa" ? "text-slate-800" : "text-gray-500 hover:text-gray-700"}`}
                >
                  Mahasiswa
                </button>
                <button 
                  onClick={() => { setActiveTab("dosen"); setErrorMsg(""); }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md relative z-10 transition-colors duration-300 ${activeTab === "dosen" ? "text-slate-800" : "text-gray-500 hover:text-gray-700"}`}
                >
                  Dosen
                </button>
              </div>

              {/* Tampilkan Error Jika Ada */}
              {errorMsg && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg">
                  {errorMsg}
                </div>
              )}

              {/* CONTAINER GESER (Sliding Mechanism) */}
              <div className="overflow-hidden relative w-full">
                <div 
                  className="flex w-[200%] transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
                  style={{ transform: activeTab === 'mahasiswa' ? 'translateX(0%)' : 'translateX(-50%)' }}
                >
                  
                  {/* FORM 1: MAHASISWA */}
                  <div className="w-1/2 px-1">
                    <form onSubmit={handleLogin} className="space-y-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Email Universitas</label>
                        <input 
                          type="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="NoRegis@student.unklab.ac.id" 
                          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-xs font-semibold text-slate-700">Kata Sandi</label>
                          <a href="#" className="text-xs text-blue-600 hover:underline font-medium">Lupa kata sandi?</a>
                        </div>
                        <input 
                          type="password" 
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••" 
                          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                        />
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" id="remember-mhs" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500" />
                        <label htmlFor="remember-mhs" className="ml-2 text-xs text-gray-600">Ingat perangkat ini untuk 30 hari</label>
                      </div>
                      <button type="submit" className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-lg px-4 py-3 text-sm transition-colors shadow-md">
                        Masuk sebagai Mahasiswa
                      </button>
                    </form>
                  </div>

                  {/* FORM 2: DOSEN */}
                  <div className="w-1/2 px-1">
                    <form onSubmit={handleLogin} className="space-y-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Email Dosen / NIDN</label>
                        <input 
                          type="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="nama.dosen@unklab.ac.id" 
                          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-xs font-semibold text-slate-700">Kata Sandi</label>
                          <a href="#" className="text-xs text-emerald-600 hover:underline font-medium">Lupa kata sandi?</a>
                        </div>
                        <input 
                          type="password" 
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••" 
                          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
                        />
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" id="remember-dsn" className="w-4 h-4 text-emerald-600 bg-gray-100 border-gray-300 rounded focus:ring-emerald-500" />
                        <label htmlFor="remember-dsn" className="ml-2 text-xs text-gray-600">Ingat perangkat ini untuk 30 hari</label>
                      </div>
                      <button type="submit" className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg px-4 py-3 text-sm transition-colors shadow-md">
                        Masuk sebagai Dosen
                      </button>
                    </form>
                  </div>

                </div>
              </div>
              {/* Akhir Container Geser */}

              <div className="mt-8 text-center">
                <p className="text-xs text-gray-500">Baru di sistem ini? <a href="#" className="text-slate-800 font-semibold hover:underline">Hubungi Dukungan Fakultas</a></p>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}