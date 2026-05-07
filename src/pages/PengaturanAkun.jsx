import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function PengaturanAkun() {
  const location = useLocation();
  const { currentUser, currentDosen, updateCurrentProfile } = useAppContext();
  const isDosenView = location.pathname.startsWith("/dosen");
  const profile = isDosenView ? currentDosen : currentUser;
  const profileRole = isDosenView ? "dosen" : "mahasiswa";

  const [formData, setFormData] = useState({
    name: profile.name || "",
    email: profile.email || "",
    roleMajor: isDosenView ? "Dosen Pembimbing" : profile.major || "",
  });
  const [notificationPrefs, setNotificationPrefs] = useState({
    email: true,
    whatsapp: false,
  });

  useEffect(() => {
    setFormData({
      name: profile.name || "",
      email: profile.email || "",
      roleMajor: isDosenView ? "Dosen Pembimbing" : profile.major || "",
    });
  }, [profile.name, profile.email, profile.major, isDosenView]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePreferenceChange = (key) => {
    setNotificationPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await updateCurrentProfile(
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          notificationEmailEnabled: notificationPrefs.email,
          notificationWhatsappEnabled: notificationPrefs.whatsapp,
        },
        profileRole
      );

      alert("Profil berhasil diperbarui!");
    } catch (error) {
      alert(error.message || "Gagal memperbarui profil.");
    }
  };

  return (
    <div className="w-full p-8 lg:p-12">
      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
        <div className="mb-8">
          <p className="text-xs font-bold text-[#5f7e7b] uppercase tracking-widest mb-2">
            Preferensi Akun
          </p>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-[#405a5c] mb-3">
            Pengaturan Akun
          </h1>
          <p className="text-sm text-[#405a5c]/65 leading-relaxed">
            Kelola identitas profil dan kanal notifikasi untuk pengalaman konsultasi akademik yang lebih rapi.
          </p>
        </div>

        <section className="bg-white border border-[#c3c1af]/40 shadow-sm rounded-2xl p-6 mb-6">
          <div className="mb-6">
            <h2 className="text-xl font-black text-[#405a5c] mb-1">
              Informasi Pribadi
            </h2>
            <p className="text-sm text-[#5f7e7b]">
              Data ini digunakan pada dashboard, notifikasi, dan riwayat bimbingan.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-[#5f7e7b] uppercase tracking-wide mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] transition-all"
                placeholder="Masukkan nama lengkap"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5f7e7b] uppercase tracking-wide mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b] transition-all"
                placeholder="nama@unklab.ac.id"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5f7e7b] uppercase tracking-wide mb-2">
                {isDosenView ? "Role / NIDN" : "Program Studi / NIM"}
              </label>
              <input
                type="text"
                value={formData.roleMajor}
                disabled
                className="w-full bg-[#c3c1af]/20 border border-[#c3c1af]/60 text-[#405a5c]/70 rounded-xl px-4 py-3 cursor-not-allowed"
              />
            </div>
          </div>
        </section>

        <section className="bg-white border border-[#c3c1af]/40 shadow-sm rounded-2xl p-6 mb-6">
          <div className="mb-6">
            <h2 className="text-xl font-black text-[#405a5c] mb-1">
              Preferensi Notifikasi
            </h2>
            <p className="text-sm text-[#5f7e7b]">
              Pilih kanal yang paling nyaman untuk menerima pembaruan bimbingan.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                key: "email",
                title: "Notifikasi Email",
                description: "Terima konfirmasi booking, perubahan jadwal, dan ringkasan sesi melalui email.",
              },
              {
                key: "whatsapp",
                title: "Notifikasi WhatsApp",
                description: "Terima pengingat cepat untuk sesi bimbingan yang akan datang.",
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between gap-4 p-4 rounded-xl border border-[#c3c1af]/40 hover:bg-[#f0efe6]/50 transition-all cursor-pointer"
              >
                <span>
                  <span className="block text-sm font-bold text-[#405a5c]">
                    {item.title}
                  </span>
                  <span className="block text-xs text-[#5f7e7b] mt-1 leading-relaxed">
                    {item.description}
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={notificationPrefs[item.key]}
                  onChange={() => handlePreferenceChange(item.key)}
                  className="w-5 h-5 rounded border-[#c3c1af] text-orange-600 focus:ring-orange-600 cursor-pointer"
                />
              </label>
            ))}
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl px-6 py-3 shadow-md transition-all hover:shadow-lg"
          >
            Simpan Perubahan
          </button>
        </div>
      </form>
    </div>
  );
}
