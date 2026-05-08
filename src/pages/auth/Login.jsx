import React, { useEffect, useState } from "react";
import { SignOutButton, useSignIn, useUser } from "@clerk/react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import { clearClerkLogoutFlag, wasClerkLogoutRecent } from "../../utils/logout";

export default function Login({ clerkEnabled = false }) {
  const navigate = useNavigate();
  const { login, loginWithClerkEmail } = useAppContext();
  const [activeTab, setActiveTab] = useState("mahasiswa");
  
  // State untuk form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [loading, setLoading] = useState(false);
  const roleOptions = [
    {
      key: "mahasiswa",
      label: "Mahasiswa",
      emailLabel: "Email Universitas",
      placeholder: "s22310359@student.unklab.ac.id",
      button: "Masuk sebagai Mahasiswa",
    },
    {
      key: "dosen",
      label: "Dosen",
      emailLabel: "Email Dosen",
      placeholder: "injilio@student.unklab.ac.id",
      button: "Masuk sebagai Dosen",
    },
    {
      key: "admin",
      label: "Admin",
      emailLabel: "Email Admin",
      placeholder: "admin@unklab.ac.id",
      button: "Masuk sebagai Admin",
    },
  ];
  const activeRole = roleOptions.find((role) => role.key === activeTab) || roleOptions[0];

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await login({
        email,
        password,
        expectedRole: activeTab,
      });

      if (res.user.role === "mahasiswa") {
        navigate("/mahasiswa/dashboard");
      } else if (res.user.role === "dosen") {
        navigate("/dosen/dashboard");
      } else {
        navigate("/admin/dashboard");
      }
    } catch (error) {
      setErrorMsg(error.message || "Kredensial tidak valid atau server bermasalah.");
    } finally {
      setLoading(false);
    }
  };

  const goToRoleHome = (role) => {
    if (role === "mahasiswa") {
      navigate("/mahasiswa/dashboard");
    } else if (role === "dosen") {
      navigate("/dosen/dashboard");
    } else {
      navigate("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-[#405a5c] bg-[#f0efe6]">
      {/* NAVBAR BOHONGAN (Tanpa tombol Keluar) */}
      <header className="absolute top-0 w-full flex justify-between items-center p-6 lg:px-12 z-10">
        <div className="font-bold text-2xl text-[#405a5c]">Konsultasi<span className="text-[#5f7e7b]">App</span></div>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-[#405a5c]/65">
          <a href="#" className="hover:text-[#405a5c] border-b-2 border-transparent hover:border-[#405a5c] pb-1">Panduan</a>
            {/* Link Jurnal - Mengarah ke Cogito Unklab */}
            <a 
                href="https://cogito.unklab.ac.id/index.php/cogito" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#405a5c] border-b-2 border-transparent hover:border-[#405a5c] pb-1 transition-all"
            >
                Jurnal
            </a>

            {/* Link Arsip - Mengarah ke Repository Unklab */}
            <a 
                href="http://repository.unklab.ac.id/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#405a5c] border-b-2 border-transparent hover:border-[#405a5c] pb-1 transition-all"
            >
                Arsip
            </a>
        </nav>
      </header>

      {/* KONTEN UTAMA - SPLIT SCREEN */}
      <main className="flex-1 flex flex-col lg:flex-row pt-20 lg:pt-0">
        
        {/* Sisi Kiri: Teks Promosi */}
        <div className="flex-1 flex flex-col justify-center px-8 lg:px-20 py-12">
          <div className="inline-block px-3 py-1 bg-[#5f7e7b]/15 text-[#405a5c] text-xs font-bold tracking-wide uppercase rounded-full mb-6 w-max">
            Perspektif Akademik
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight text-[#405a5c] mb-6">
            Memberdayakan Generasi Unggul dalam Akademik.
          </h1>
          <p className="text-[#405a5c]/70 text-lg mb-10 max-w-lg">
            Portal khusus untuk bimbingan skripsi, manajemen jadwal, dan kolaborasi ilmiah. Rasakan antarmuka yang disempurnakan untuk efisiensi bimbingan.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-white border border-[#c3c1af]/50 flex items-center justify-center text-[#405a5c]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5z"/><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"/></svg>
              </div>
              <div>
                <h3 className="font-bold text-[#405a5c] text-sm">Akses Mahasiswa</h3>
                <p className="text-xs text-[#405a5c]/55">Bimbingan & Tugas</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-white border border-[#c3c1af]/50 flex items-center justify-center text-[#405a5c]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
              </div>
              <div>
                <h3 className="font-bold text-[#405a5c] text-sm">Portal Dosen</h3>
                <p className="text-xs text-[#405a5c]/55">Manajemen Antrean</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sisi Kanan: Area Form Login */}
        <div className="flex-1 bg-[#f0efe6] flex items-center justify-center p-6 lg:p-12 relative overflow-hidden">
           {/* Dekorasi Background */}
           <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-white rounded-full opacity-50 blur-3xl"></div>
           
           <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 z-10 border border-[#c3c1af]/50">
              <h2 className="text-2xl font-bold text-[#405a5c] mb-2">Selamat Datang Kembali</h2>
              <p className="text-sm text-[#405a5c]/60 mb-8">Masuk untuk mengakses dashboard akademik Anda.</p>

              {/* TAB SWITCHER */}
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#f0efe6] rounded-lg mb-6">
                {roleOptions.map((role) => (
                  <button
                    key={role.key}
                    type="button"
                    onClick={() => {
                      setActiveTab(role.key);
                      setErrorMsg("");
                    }}
                    className={`py-2 text-sm font-semibold rounded-md transition-all duration-300 ${
                      activeTab === role.key
                        ? "bg-white text-[#405a5c] shadow"
                        : "text-[#405a5c]/55 hover:text-[#405a5c]"
                    }`}
                  >
                    {role.label}
                  </button>
                ))}
              </div>

              {/* Tampilkan Error Jika Ada */}
              {errorMsg && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg">
                  {errorMsg}
                </div>
              )}

              {clerkEnabled ? (
                <ClerkLoginBridge
                  onLinked={async (email) => {
                    const result = await loginWithClerkEmail({ email });
                    goToRoleHome(result.user.role);
                  }}
                />
              ) : (
                <div className="mb-5 p-3 bg-[#f0efe6] border border-[#c3c1af]/60 rounded-lg">
                  <p className="text-xs font-bold text-[#405a5c]/70">
                    Clerk belum aktif di frontend utama. Pastikan `VITE_CLERK_PUBLISHABLE_KEY`
                    ada di root `.env.local`.
                  </p>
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
                        <label className="block text-xs font-semibold text-[#405a5c] mb-1">Email Universitas</label>
                        <input 
                          type="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="S22310359@student.unklab.ac.id" 
                          className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-xs font-semibold text-[#405a5c]">Kata Sandi</label>
                          <span className="text-xs text-[#5f7e7b] font-medium">Hubungi admin jika lupa</span>
                        </div>
                        <input 
                          type="password" 
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••" 
                          className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] focus:border-transparent transition-all"
                        />
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" id="remember-mhs" className="w-4 h-4 text-[#405a5c] bg-[#f0efe6] border-[#c3c1af] rounded focus:ring-[#5f7e7b]" />
                        <label htmlFor="remember-mhs" className="ml-2 text-xs text-[#405a5c]/65">Ingat perangkat ini untuk 30 hari</label>
                      </div>
                      <button type="submit" disabled={loading} className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-[#c3c1af] disabled:cursor-not-allowed text-white font-bold rounded-lg px-4 py-3 text-sm shadow-md hover:shadow-lg transition-all">
                        {loading ? "Memverifikasi..." : "Masuk sebagai Mahasiswa"}
                      </button>
                    </form>
                  </div>

                  {/* FORM 2: DOSEN */}
                  <div className="w-1/2 px-1">
                    <form onSubmit={handleLogin} className="space-y-5">
                      <div>
                        <label className="block text-xs font-semibold text-[#405a5c] mb-1">{activeRole.emailLabel}</label>
                        <input 
                          type="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={activeRole.placeholder}
                          className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-xs font-semibold text-[#405a5c]">Kata Sandi</label>
                          <span className="text-xs text-[#5f7e7b] font-medium">Hubungi admin jika lupa</span>
                        </div>
                        <input 
                          type="password" 
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••" 
                          className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] focus:border-transparent transition-all"
                        />
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" id="remember-dsn" className="w-4 h-4 text-[#405a5c] bg-[#f0efe6] border-[#c3c1af] rounded focus:ring-[#5f7e7b]" />
                        <label htmlFor="remember-dsn" className="ml-2 text-xs text-[#405a5c]/65">Ingat perangkat ini untuk 30 hari</label>
                      </div>
                      <button type="submit" disabled={loading} className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-[#c3c1af] disabled:cursor-not-allowed text-white font-bold rounded-lg px-4 py-3 text-sm shadow-md hover:shadow-lg transition-all">
                        {loading ? "Memverifikasi..." : activeRole.button}
                      </button>
                    </form>
                  </div>

                </div>
              </div>
              {/* Akhir Container Geser */}

              <div className="mt-8 text-center">
                <p className="text-xs text-[#405a5c]/60">Baru di sistem ini? <a href="#" className="text-[#405a5c] font-semibold hover:underline">Hubungi Dukungan Fakultas</a></p>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}

function ClerkLoginBridge({ onLinked }) {
  const { signIn, fetchStatus } = useSignIn();
  const { isLoaded, isSignedIn, user } = useUser();
  const [linkedEmail, setLinkedEmail] = useState("");
  const [status, setStatus] = useState({ loading: false, error: "" });
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const callbackUrl = origin ? `${origin}/sso-callback` : "/sso-callback";
  const completeUrl = origin ? `${origin}/login` : "/login";
  const email =
    user?.primaryEmailAddress?.emailAddress ||
    user?.emailAddresses?.[0]?.emailAddress ||
    "";

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !email || linkedEmail === email) return;

    if (wasClerkLogoutRecent()) {
      return;
    }

    let ignore = false;
    setLinkedEmail(email);
    setStatus({ loading: true, error: "" });

    onLinked(email)
      .then(() => {
        clearClerkLogoutFlag();
      })
      .catch((error) => {
        if (!ignore) {
          setStatus({
            loading: false,
            error:
              error.message ||
              "Email Clerk belum cocok dengan akun akademik. Hubungi admin.",
          });
        }
      });

    return () => {
      ignore = true;
    };
  }, [email, isLoaded, isSignedIn, linkedEmail, onLinked]);

  if (!isLoaded) {
    return (
      <div className="mb-5 p-3 bg-[#f0efe6] border border-[#c3c1af]/60 rounded-lg">
        <p className="text-xs font-bold text-[#405a5c]/70">Memuat Clerk...</p>
      </div>
    );
  }

  if (!isSignedIn) {
    const handleGoogleSignIn = async () => {
      setStatus({ loading: true, error: "" });

      try {
        await signIn.sso({
          strategy: "oauth_google",
          redirectUrl: callbackUrl,
          redirectCallbackUrl: completeUrl,
        });
      } catch (error) {
        setStatus({
          loading: false,
          error: error.message || "Gagal memulai login Google.",
        });
      }
    };

    return (
      <div className="mb-5 p-4 bg-[#f0efe6] border border-[#c3c1af]/60 rounded-xl">
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={fetchStatus === "fetching" || status.loading}
          className="w-full bg-[#405a5c] hover:bg-[#5f7e7b] disabled:bg-[#c3c1af] disabled:cursor-not-allowed text-white font-bold rounded-lg px-4 py-3 text-sm shadow-md hover:shadow-lg transition-all"
        >
          {status.loading ? "Membuka Google..." : "Masuk dengan Google"}
        </button>
        <p className="mt-3 text-xs text-[#405a5c]/65 leading-relaxed">
          Gunakan email yang sudah dibuat oleh admin. Jika Google belum muncul,
          aktifkan Google OAuth di dashboard Clerk.
        </p>
        {status.error && (
          <p className="mt-3 text-xs font-bold text-red-700">{status.error}</p>
        )}
      </div>
    );
  }

  return (
    <div className="mb-5 p-4 bg-[#5f7e7b]/10 border border-[#5f7e7b]/30 rounded-xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black text-[#405a5c]">Clerk aktif</p>
          <p className="text-xs text-[#405a5c]/65 mt-1">{email}</p>
          <p className="text-xs font-bold text-[#5f7e7b] mt-2">
            {status.loading ? "Mencocokkan akun akademik..." : "Sesi Clerk terhubung."}
          </p>
        </div>
        <SignOutButton>
          <button
            type="button"
            className="px-3 py-2 rounded-lg bg-white text-[#405a5c] text-xs font-black border border-[#c3c1af]/60 hover:bg-[#f0efe6]"
          >
            Ganti
          </button>
        </SignOutButton>
      </div>

      {status.error && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-xs font-bold text-red-700">{status.error}</p>
          <button
            type="button"
            onClick={() => {
              setLinkedEmail("");
              setStatus({ loading: false, error: "" });
            }}
            className="mt-2 text-xs font-black text-red-800 underline"
          >
            Coba cocokkan lagi
          </button>
        </div>
      )}
    </div>
  );
}
