import React from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

const formatDateTime = (value) =>
  value
    ? new Date(value).toLocaleString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Belum pernah login";

const getProgressStage = (progress = 0) => {
  if (progress >= 80) return { title: "Finalisasi", range: "80-100%", tone: "bg-[#405a5c]" };
  if (progress >= 50) return { title: "Validasi & Data", range: "50-79%", tone: "bg-[#5f7e7b]" };
  if (progress >= 25) return { title: "Tahap Proposal", range: "25-49%", tone: "bg-orange-600" };
  return { title: "Pra-Penelitian", range: "0-24%", tone: "bg-[#c3c1af]" };
};

export default function DashboardAdmin() {
  const { adminAccounts, bookings, currentAdmin, lecturers } = useAppContext();

  const mahasiswa = adminAccounts.filter((account) => account.role === "mahasiswa");
  const dosen = adminAccounts.filter((account) => account.role === "dosen");
  const inactive = adminAccounts.filter((account) => !account.is_active);
  const recentAccounts = adminAccounts.slice(0, 6);
  const menunggu = bookings.filter((booking) => booking.status === "Menunggu Konfirmasi").length;
  const averageProgress = mahasiswa.length
    ? Math.round(
        mahasiswa.reduce((total, account) => total + (account.profile?.progress || 0), 0) /
          mahasiswa.length
      )
    : 0;
  const sortedStudentsByProgress = mahasiswa
    .slice()
    .sort((a, b) => (a.profile?.progress || 0) - (b.profile?.progress || 0));

  const stats = [
    {
      label: "Mahasiswa",
      value: mahasiswa.length,
      note: "akun terdaftar",
      tone: "bg-[#405a5c] text-white",
    },
    {
      label: "Dosen",
      value: dosen.length,
      note: "akun pembimbing",
      tone: "bg-[#5f7e7b] text-white",
    },
    {
      label: "Nonaktif",
      value: inactive.length,
      note: "akun diblokir",
      tone: "bg-red-50 text-red-700 border border-red-200",
    },
    {
      label: "Rata Progres",
      value: `${averageProgress}%`,
      note: "semua mahasiswa",
      tone: "bg-[#f0efe6] text-[#405a5c] border border-[#c3c1af]/60",
    },
    {
      label: "Pengajuan",
      value: menunggu,
      note: "menunggu dosen",
      tone: "bg-orange-50 text-orange-700 border border-orange-200",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto font-sans pb-12 p-8 lg:p-12">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-bold text-[#5f7e7b] uppercase tracking-widest mb-2">
            Pusat Kendali Akun
          </p>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-[#405a5c] mb-3">
            Dashboard Admin
          </h1>
          <p className="text-[#405a5c]/65 text-sm max-w-2xl leading-relaxed">
            Selamat datang, {currentAdmin?.name || "Admin"}. Pantau status akun akademik,
            reset akses pengguna, dan tambahkan akun baru dari satu tempat.
          </p>
        </div>

        <Link
          to="/admin/akun"
          className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold rounded-xl px-5 py-3 shadow-md hover:shadow-lg transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
          </svg>
          Kelola Akun
        </Link>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-8">
        {stats.map((stat) => (
          <article key={stat.label} className={`${stat.tone} rounded-2xl p-6 shadow-sm`}>
            <p className="text-[10px] font-black uppercase tracking-widest opacity-75 mb-3">
              {stat.label}
            </p>
            <p className="text-4xl font-black leading-none">{stat.value}</p>
            <p className="text-xs font-bold opacity-80 mt-3">{stat.note}</p>
          </article>
        ))}
      </section>

      <section className="bg-white rounded-2xl border border-[#c3c1af]/40 shadow-sm p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold text-[#5f7e7b] uppercase tracking-widest mb-1">
              Monitoring Skripsi
            </p>
            <h2 className="text-2xl font-extrabold text-[#405a5c]">
              Progress Semua Mahasiswa
            </h2>
          </div>
          <Link to="/admin/akun" className="text-xs font-black text-orange-700 hover:underline uppercase tracking-widest">
            Kelola Data Mahasiswa
          </Link>
        </div>

        <div className="space-y-4">
          {sortedStudentsByProgress.map((studentAccount) => {
            const progress = studentAccount.profile?.progress || 0;
            const stage = getProgressStage(progress);
            const advisor = lecturers.find(
              (lecturer) => lecturer.id === studentAccount.profile?.current_advisor_id
            );

            return (
              <article
                key={studentAccount.id}
                className="p-4 rounded-2xl border border-[#c3c1af]/40 hover:bg-[#f0efe6]/40 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-3">
                  <div className="min-w-0">
                    <h3 className="font-black text-[#405a5c] truncate">
                      {studentAccount.name}
                    </h3>
                    <p className="text-xs text-[#405a5c]/60 mt-1">
                      {studentAccount.profile?.nim || "-"} - {studentAccount.profile?.major || "Program studi belum diisi"}
                    </p>
                    <p className="text-xs font-bold text-[#5f7e7b] mt-1">
                      Pembimbing: {advisor?.name || "Belum ditentukan"}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-[#f0efe6] text-[#405a5c] text-[10px] font-black uppercase">
                      {stage.title}
                    </span>
                    <span className="text-2xl font-black text-[#405a5c]">
                      {progress}%
                    </span>
                  </div>
                </div>

                <div className="h-3 bg-[#f0efe6] rounded-full overflow-hidden border border-[#c3c1af]/40">
                  <div
                    className={`h-full ${stage.tone} rounded-full transition-all`}
                    style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                  ></div>
                </div>
                <p className="text-[10px] font-bold text-[#405a5c]/50 uppercase tracking-widest mt-2">
                  Rentang roadmap: {stage.range}
                </p>
              </article>
            );
          })}

          {sortedStudentsByProgress.length === 0 && (
            <div className="p-8 text-center rounded-2xl border-2 border-dashed border-[#c3c1af]/60">
              <p className="text-sm font-bold text-[#405a5c]/60">
                Belum ada akun mahasiswa.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <article className="lg:col-span-2 bg-white rounded-2xl border border-[#c3c1af]/40 shadow-sm p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs font-bold text-[#5f7e7b] uppercase tracking-widest mb-1">
                Aktivitas Akun
              </p>
              <h2 className="text-2xl font-extrabold text-[#405a5c]">
                Akun Terbaru
              </h2>
            </div>
            <Link to="/admin/akun" className="text-xs font-black text-orange-700 hover:underline uppercase tracking-widest">
              Lihat Semua
            </Link>
          </div>

          <div className="space-y-3">
            {recentAccounts.map((account) => (
              <div
                key={account.id}
                className="flex items-center justify-between gap-4 p-4 rounded-xl border border-[#c3c1af]/40 hover:bg-[#f0efe6]/60 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-[#405a5c] text-white flex items-center justify-center text-sm font-black shrink-0">
                    {account.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-black text-[#405a5c] truncate">{account.name}</p>
                    <p className="text-xs text-[#405a5c]/60 truncate">{account.email}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                  account.is_active
                    ? "bg-[#5f7e7b]/15 text-[#405a5c]"
                    : "bg-red-50 text-red-700"
                }`}>
                  {account.role}
                </span>
              </div>
            ))}
          </div>
        </article>

        <article className="bg-white rounded-2xl border border-[#c3c1af]/40 shadow-sm p-6">
          <p className="text-xs font-bold text-[#5f7e7b] uppercase tracking-widest mb-1">
            Bantuan Akses
          </p>
          <h2 className="text-2xl font-extrabold text-[#405a5c] mb-4">
            Reset Password
          </h2>
          <p className="text-sm text-[#405a5c]/65 leading-relaxed mb-6">
            Jika mahasiswa atau dosen lupa password, admin dapat membuat password baru
            dari halaman kelola akun. Akun yang bermasalah bisa dinonaktifkan tanpa
            menghapus riwayat konsultasi.
          </p>

          <div className="space-y-4">
            {inactive.slice(0, 3).map((account) => (
              <div key={account.id} className="p-4 rounded-xl bg-red-50 border border-red-100">
                <p className="text-sm font-black text-red-800">{account.name}</p>
                <p className="text-xs text-red-700 mt-1">{account.email}</p>
              </div>
            ))}
            {inactive.length === 0 && (
              <div className="p-6 rounded-xl bg-[#f0efe6] border border-[#c3c1af]/50 text-center">
                <p className="text-sm font-bold text-[#405a5c]/65">
                  Tidak ada akun nonaktif.
                </p>
              </div>
            )}
          </div>
        </article>
      </section>

      <section className="mt-6 bg-white rounded-2xl border border-[#c3c1af]/40 shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#5f7e7b] uppercase tracking-widest mb-1">
              Audit Singkat
            </p>
            <h2 className="text-xl font-black text-[#405a5c]">Login Terakhir</h2>
          </div>
          <p className="text-sm font-bold text-[#405a5c]/60">
            {adminAccounts.filter((account) => account.last_login_at).length} akun sudah pernah login
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-5">
          {recentAccounts.slice(0, 4).map((account) => (
            <div key={account.id} className="p-4 rounded-xl border border-[#c3c1af]/40">
              <p className="text-sm font-black text-[#405a5c]">{account.name}</p>
              <p className="text-xs text-[#5f7e7b] font-bold mt-1">{formatDateTime(account.last_login_at)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
