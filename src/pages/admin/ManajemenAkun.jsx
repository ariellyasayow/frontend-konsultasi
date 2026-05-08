import React, { useMemo, useState } from "react";
import { useAppContext } from "../../context/AppContext";

const initialForm = {
  role: "mahasiswa",
  name: "",
  email: "",
  password: "hashdummy123",
  nim: "",
  major: "Informatika",
  semester: 6,
  progress: 0,
  currentAdvisorId: "",
  nidn: "",
  initial: "",
  specialization: "",
  department: "Informatika",
  maxQuotaPerDay: 5,
  staffCode: "",
};

const roleBadge = {
  mahasiswa: "bg-[#5f7e7b]/15 text-[#405a5c]",
  dosen: "bg-orange-50 text-orange-700",
  admin: "bg-[#405a5c] text-white",
};

export default function ManajemenAkun() {
  const {
    adminAccounts,
    lecturers,
    currentAuthUser,
    createManagedAccount,
    setManagedAccountActive,
    resetManagedAccountPassword,
  } = useAppContext();

  const [form, setForm] = useState(initialForm);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("semua");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredAccounts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return adminAccounts.filter((account) => {
      const matchesRole = roleFilter === "semua" || account.role === roleFilter;
      const matchesSearch =
        !keyword ||
        account.name.toLowerCase().includes(keyword) ||
        account.email.toLowerCase().includes(keyword) ||
        account.profile?.nim?.toLowerCase?.().includes(keyword) ||
        account.profile?.nidn?.toLowerCase?.().includes(keyword) ||
        account.profile?.staff_code?.toLowerCase?.().includes(keyword);

      return matchesRole && matchesSearch;
    });
  }, [adminAccounts, roleFilter, search]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: ["semester", "progress", "maxQuotaPerDay"].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const buildPayload = () => {
    const base = {
      role: form.role,
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password.trim() || undefined,
    };

    if (form.role === "mahasiswa") {
      return {
        ...base,
        mahasiswa: {
          nim: form.nim.trim(),
          major: form.major.trim(),
          semester: form.semester,
          progress: form.progress,
          currentAdvisorId: form.currentAdvisorId || undefined,
        },
      };
    }

    if (form.role === "dosen") {
      return {
        ...base,
        dosen: {
          nidn: form.nidn.trim(),
          initial: form.initial.trim() || form.name.trim().slice(0, 1),
          specialization: form.specialization.trim(),
          department: form.department.trim(),
          maxQuotaPerDay: form.maxQuotaPerDay,
        },
      };
    }

    return {
      ...base,
      admin: {
        staffCode: form.staffCode.trim(),
        department: form.department.trim() || "Akademik",
      },
    };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await createManagedAccount(buildPayload());
      alert("Akun berhasil ditambahkan.");
      setForm(initialForm);
    } catch (error) {
      alert(error.message || "Gagal menambahkan akun.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleActive = async (account) => {
    const action = account.is_active ? "menonaktifkan" : "mengaktifkan ulang";
    if (!window.confirm(`Yakin ingin ${action} akun ${account.name}?`)) return;

    try {
      await setManagedAccountActive(account.id, !account.is_active);
      alert("Status akun berhasil diperbarui.");
    } catch (error) {
      alert(error.message || "Gagal memperbarui status akun.");
    }
  };

  const handleResetPassword = async (account) => {
    const newPassword = window.prompt(`Password baru untuk ${account.name}:`, "hashdummy123");
    if (!newPassword) return;

    try {
      await resetManagedAccountPassword(account.id, newPassword);
      alert("Password berhasil direset. Berikan password baru ini kepada pengguna.");
    } catch (error) {
      alert(error.message || "Gagal reset password.");
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto font-sans pb-12 p-8 lg:p-12">
      <div className="mb-10">
        <p className="text-xs font-bold text-[#5f7e7b] uppercase tracking-widest mb-2">
          Administrasi Pengguna
        </p>
        <h1 className="text-3xl lg:text-4xl font-extrabold text-[#405a5c] mb-3">
          Kelola Akun Mahasiswa & Dosen
        </h1>
        <p className="text-[#405a5c]/65 text-sm max-w-3xl leading-relaxed">
          Tambahkan akun baru, pantau status login, nonaktifkan akun yang bermasalah,
          dan reset password untuk pengguna yang lupa akses.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[420px_1fr] gap-6">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#c3c1af]/40 shadow-sm p-6 h-max">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold text-[#405a5c] mb-1">
              Tambah Akun
            </h2>
            <p className="text-sm text-[#405a5c]/60">
              Password awal bisa diganti oleh admin saat pengguna lupa akses.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#5f7e7b] uppercase tracking-wide mb-2">
                Role
              </label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b]"
              >
                <option value="mahasiswa">Mahasiswa</option>
                <option value="dosen">Dosen</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5f7e7b] uppercase tracking-wide mb-2">
                Nama Lengkap
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b]"
                placeholder="Nama pengguna"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5f7e7b] uppercase tracking-wide mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b]"
                placeholder="nama@unklab.ac.id"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5f7e7b] uppercase tracking-wide mb-2">
                Password Awal
              </label>
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                minLength={6}
                className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b]"
                placeholder="Minimal 6 karakter"
              />
            </div>

            {form.role === "mahasiswa" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="NIM" name="nim" value={form.nim} onChange={handleChange} required />
                <Field label="Semester" type="number" name="semester" value={form.semester} onChange={handleChange} min="1" required />
                <Field label="Program Studi" name="major" value={form.major} onChange={handleChange} required />
                <Field label="Progress (%)" type="number" name="progress" value={form.progress} onChange={handleChange} min="0" max="100" />
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#5f7e7b] uppercase tracking-wide mb-2">
                    Dosen Pembimbing
                  </label>
                  <select
                    name="currentAdvisorId"
                    value={form.currentAdvisorId}
                    onChange={handleChange}
                    className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b]"
                  >
                    <option value="">Belum ditentukan</option>
                    {lecturers.map((lecturer) => (
                      <option key={lecturer.id} value={lecturer.id}>
                        {lecturer.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {form.role === "dosen" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="NIDN" name="nidn" value={form.nidn} onChange={handleChange} required />
                <Field label="Inisial" name="initial" value={form.initial} onChange={handleChange} maxLength="3" />
                <div className="sm:col-span-2">
                  <Field label="Keahlian" name="specialization" value={form.specialization} onChange={handleChange} required />
                </div>
                <Field label="Departemen" name="department" value={form.department} onChange={handleChange} />
                <Field label="Kuota / Hari" type="number" name="maxQuotaPerDay" value={form.maxQuotaPerDay} onChange={handleChange} min="1" />
              </div>
            )}

            {form.role === "admin" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Kode Staff" name="staffCode" value={form.staffCode} onChange={handleChange} required />
                <Field label="Departemen" name="department" value={form.department} onChange={handleChange} />
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-[#c3c1af] disabled:cursor-not-allowed text-white font-bold rounded-xl px-5 py-3 shadow-md hover:shadow-lg transition-all"
            >
              {isSubmitting ? "Menyimpan..." : "Tambah Akun"}
            </button>
          </div>
        </form>

        <section className="bg-white rounded-2xl border border-[#c3c1af]/40 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#c3c1af]/40">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-[#405a5c] mb-1">
                  Daftar Akun
                </h2>
                <p className="text-sm text-[#405a5c]/60">
                  {filteredAccounts.length} dari {adminAccounts.length} akun ditampilkan.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="bg-[#f0efe6]/45 border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b]"
                  placeholder="Cari nama, email, NIM/NIDN"
                />
                <select
                  value={roleFilter}
                  onChange={(event) => setRoleFilter(event.target.value)}
                  className="bg-[#f0efe6]/45 border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b]"
                >
                  <option value="semua">Semua Role</option>
                  <option value="mahasiswa">Mahasiswa</option>
                  <option value="dosen">Dosen</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-[#f0efe6] border-b border-[#c3c1af]/40">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black text-[#5f7e7b] uppercase tracking-widest">Akun</th>
                  <th className="px-6 py-4 text-[10px] font-black text-[#5f7e7b] uppercase tracking-widest">Role</th>
                  <th className="px-6 py-4 text-[10px] font-black text-[#5f7e7b] uppercase tracking-widest">Identitas</th>
                  <th className="px-6 py-4 text-[10px] font-black text-[#5f7e7b] uppercase tracking-widest">Progress</th>
                  <th className="px-6 py-4 text-[10px] font-black text-[#5f7e7b] uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-[10px] font-black text-[#5f7e7b] uppercase tracking-widest">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c3c1af]/30">
                {filteredAccounts.map((account) => {
                  const identity =
                    account.role === "mahasiswa"
                      ? account.profile?.nim
                      : account.role === "dosen"
                        ? account.profile?.nidn
                        : account.profile?.staff_code;
                  const isSelf = account.id === currentAuthUser?.id;

                  return (
                    <tr key={account.id} className={!account.is_active ? "bg-red-50/40" : "hover:bg-[#f0efe6]/40"}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#405a5c] text-white flex items-center justify-center text-xs font-black">
                            {account.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                          </div>
                          <div>
                            <p className="font-black text-[#405a5c]">{account.name}</p>
                            <p className="text-xs text-[#405a5c]/60">{account.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${roleBadge[account.role]}`}>
                          {account.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-[#405a5c]">{identity || "-"}</p>
                        <p className="text-xs text-[#405a5c]/55">
                          {account.profile?.major || account.profile?.specialization || account.profile?.department || "Akademik"}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        {account.role === "mahasiswa" ? (
                          <div className="min-w-[140px]">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-black text-[#405a5c]">
                                {account.profile?.progress || 0}%
                              </span>
                              <span className="text-[10px] font-bold text-[#5f7e7b]">
                                {(account.profile?.progress || 0) >= 80
                                  ? "Finalisasi"
                                  : (account.profile?.progress || 0) >= 50
                                    ? "Validasi"
                                    : (account.profile?.progress || 0) >= 25
                                      ? "Proposal"
                                      : "Pra"}
                              </span>
                            </div>
                            <div className="h-2 bg-[#f0efe6] rounded-full overflow-hidden border border-[#c3c1af]/40">
                              <div
                                className="h-full bg-orange-600 rounded-full"
                                style={{ width: `${Math.min(100, Math.max(0, account.profile?.progress || 0))}%` }}
                              ></div>
                            </div>
                          </div>
                        ) : (
                          <span className="text-xs font-bold text-[#405a5c]/45">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                          account.is_active ? "bg-green-50 text-green-700" : "bg-red-100 text-red-700"
                        }`}>
                          {account.is_active ? "Aktif" : "Nonaktif"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleResetPassword(account)}
                            className="px-3 py-2 rounded-lg bg-[#f0efe6] hover:bg-[#c3c1af]/40 text-[#405a5c] text-xs font-black transition-colors"
                          >
                            Reset
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleActive(account)}
                            disabled={isSelf}
                            className={`px-3 py-2 rounded-lg text-xs font-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                              account.is_active
                                ? "bg-red-50 hover:bg-red-100 text-red-700"
                                : "bg-green-50 hover:bg-green-100 text-green-700"
                            }`}
                          >
                            {account.is_active ? "Nonaktifkan" : "Aktifkan"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="block text-xs font-bold text-[#5f7e7b] uppercase tracking-wide mb-2">
        {label}
      </label>
      <input
        {...props}
        className="w-full bg-[#f0efe6]/45 border border-[#c3c1af]/70 text-[#405a5c] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5f7e7b]"
      />
    </div>
  );
}
