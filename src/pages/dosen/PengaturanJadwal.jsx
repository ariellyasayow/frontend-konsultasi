import React, { useEffect, useMemo, useState } from "react";
import { useAppContext } from "../../context/AppContext";

export default function PengaturanJadwal() {
  const { currentDosen, schedules, updateSchedules } = useAppContext();
  
  // State untuk interaktivitas UI
  const [activeDays, setActiveDays] = useState([]);
  const [activeSlots, setActiveSlots] = useState([]);
  const [waktuJeda, setWaktuJeda] = useState(15);
  const [loading, setLoading] = useState(false);
  const slotEndTimes = {
    "09:00": "10:30",
    "10:00": "12:00",
    "10:45": "12:15",
    "14:00": "15:30",
    "15:45": "17:15",
  };

  const activeDosenSchedules = useMemo(
    () =>
      schedules.filter(
        (schedule) =>
          schedule.lecturer_id === currentDosen.id && schedule.schedule_is_active
      ),
    [currentDosen.id, schedules]
  );

  useEffect(() => {
    if (activeDosenSchedules.length === 0) {
      setActiveDays([]);
      setActiveSlots([]);
      return;
    }

    setActiveDays([...new Set(activeDosenSchedules.map((schedule) => schedule.day))]);
    setActiveSlots([
      ...new Set(activeDosenSchedules.map((schedule) => schedule.start_time)),
    ]);
  }, [activeDosenSchedules]);

  const toggleDay = (day) => {
    setActiveDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const toggleSlot = (slot) => {
    setActiveSlots(prev => 
      prev.includes(slot) ? prev.filter(s => s !== slot) : [...prev, slot]
    );
  };

  const handleSave = async () => {
    setLoading(true);
    const newSchedules = [];
    
    // Map active days and slots to backend model
    activeDays.forEach(day => {
      activeSlots.forEach(slotTime => {
        newSchedules.push({
          lecturer_id: currentDosen.id,
          day: day,
          start_time: slotTime,
          end_time: slotEndTimes[slotTime] || "17:00",
          location_type: "Online",
          location_detail: "Google Meet",
          is_available: true,
          quota_limit: 1
        });
      });
    });

    try {
      await updateSchedules(newSchedules);
      alert("✅ Jadwal ketersediaan berhasil diperbarui!");
    } catch (err) {
      alert("Gagal memperbarui jadwal.");
    } finally {
      setLoading(false);
    }
  };

  const days = [
    { id: "Senin", short: "SEN" },
    { id: "Selasa", short: "SEL" },
    { id: "Rabu", short: "RAB" },
    { id: "Kamis", short: "KAM" },
    { id: "Jumat", short: "JUM" },
  ];

  return (
    <div className="max-w-6xl mx-auto font-sans pb-12">
      
      {/* Header */}
      <div className="mb-10">
        <span className="inline-block px-3 py-1 bg-[#5f7e7b]/15 text-[#405a5c] text-[10px] font-extrabold tracking-widest uppercase rounded-full mb-4">
          Manajemen Ketersediaan
        </span>
        <h1 className="text-3xl lg:text-4xl font-extrabold text-[#405a5c] mb-3">Jadwal Mingguan</h1>
        <p className="text-[#405a5c]/65 text-sm max-w-2xl leading-relaxed">
          Tentukan jam bimbingan utama Anda. Slot ini akan tersedia bagi mahasiswa tingkat akhir untuk memesan sesi konsultasi.
        </p>
      </div>

      {/* Grid Utama */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* ================= KOLOM KIRI (Hari & Jam) ================= */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Panel Hari Kerja */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
              <h3 className="font-bold text-[#405a5c] flex items-center gap-2 text-lg">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                Hari Kerja Aktif
              </h3>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                Pilih hari tersedia
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 lg:gap-4">
              {days.map((day) => {
                const isActive = activeDays.includes(day.id);
                return (
                  <button
                    key={day.id}
                    onClick={() => toggleDay(day.id)}
                    className={`relative flex flex-col items-center justify-center p-4 rounded-2xl transition-all duration-200 border-2 ${
                      isActive 
                        ? "bg-[#405a5c] border-[#405a5c] text-white shadow-md transform scale-[1.02]" 
                        : "bg-white border-transparent text-[#405a5c]/45 hover:border-[#c3c1af] hover:bg-[#f0efe6] shadow-sm"
                    }`}
                  >
                    <span className={`text-[10px] font-extrabold tracking-widest uppercase mb-1 ${isActive ? "text-[#f0efe6]" : "text-[#405a5c]/45"}`}>
                      {day.short}
                    </span>
                    <span className={`font-bold ${isActive ? "text-white" : "text-slate-700"}`}>
                      {day.id}
                    </span>
                    
                    {/* Ikon Centang Muncul Jika Aktif */}
                    {isActive && (
                      <div className="absolute bottom-2">
                        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panel Blok Waktu */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Blok Pagi */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <h3 className="font-bold text-[#405a5c] flex items-center gap-2 mb-6">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Blok Pagi
              </h3>
              <div className="space-y-3">
                
                {/* Slot Pagi 1 */}
                <label className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm cursor-pointer hover:border-gray-300 transition-all">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-black text-[#405a5c]">09:00</span>
                    <span className="text-xs font-semibold text-gray-500">9:00 AM - 10:30 AM</span>
                  </div>
                  <input type="checkbox" checked={activeSlots.includes("09:00")} onChange={() => toggleSlot("09:00")} className="w-5 h-5 text-[#405a5c] rounded bg-[#f0efe6] border-[#c3c1af] focus:ring-[#5f7e7b] cursor-pointer" />
                </label>

                {/* Slot Pagi 2 */}
                <label className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm cursor-pointer hover:border-gray-300 transition-all">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-black text-[#405a5c]">10:00</span>
                    <span className="text-xs font-semibold text-gray-500">10:00 AM - 12:00 PM</span>
                  </div>
                  <input type="checkbox" checked={activeSlots.includes("10:00")} onChange={() => toggleSlot("10:00")} className="w-5 h-5 text-[#405a5c] rounded bg-[#f0efe6] border-[#c3c1af] focus:ring-[#5f7e7b] cursor-pointer" />
                </label>

                {/* Slot Pagi 3 */}
                <label className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm cursor-pointer hover:border-gray-300 transition-all">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-black text-[#405a5c]">10:45</span>
                    <span className="text-xs font-semibold text-gray-500">10:45 AM - 12:15 PM</span>
                  </div>
                  <input type="checkbox" checked={activeSlots.includes("10:45")} onChange={() => toggleSlot("10:45")} className="w-5 h-5 text-[#405a5c] rounded bg-[#f0efe6] border-[#c3c1af] focus:ring-[#5f7e7b] cursor-pointer" />
                </label>

              </div>
            </div>

            {/* Blok Sore */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <h3 className="font-bold text-[#405a5c] flex items-center gap-2 mb-6">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path></svg>
                Blok Sore
              </h3>
              <div className="space-y-3">
                
                {/* Slot Sore 1 */}
                <label className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm cursor-pointer hover:border-gray-300 transition-all">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-black text-[#405a5c]">14:00</span>
                    <span className="text-xs font-semibold text-gray-500">2:00 PM - 3:30 PM</span>
                  </div>
                  <input type="checkbox" checked={activeSlots.includes("14:00")} onChange={() => toggleSlot("14:00")} className="w-5 h-5 text-[#405a5c] rounded bg-[#f0efe6] border-[#c3c1af] focus:ring-[#5f7e7b] cursor-pointer" />
                </label>

                {/* Slot Sore 2 */}
                <label className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm cursor-pointer hover:border-gray-300 transition-all">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-black text-[#405a5c]">15:45</span>
                    <span className="text-xs font-semibold text-gray-500">3:45 PM - 5:15 PM</span>
                  </div>
                  <input type="checkbox" checked={activeSlots.includes("15:45")} onChange={() => toggleSlot("15:45")} className="w-5 h-5 text-[#405a5c] rounded bg-[#f0efe6] border-[#c3c1af] focus:ring-[#5f7e7b] cursor-pointer" />
                </label>

              </div>
            </div>

          </div>
        </div>

        {/* ================= KOLOM KANAN (Parameter & Sinkronisasi) ================= */}
        <div className="space-y-6">
          
          {/* Kartu Parameter Sesi */}
          <div className="bg-[#405a5c] rounded-2xl p-6 lg:p-8 shadow-xl text-white">
            <h3 className="font-bold text-lg mb-6">Parameter Sesi</h3>
            
            <div className="mb-6">
              <label className="block text-[10px] font-extrabold text-[#f0efe6] tracking-widest uppercase mb-2">Durasi Slot</label>
              <div className="relative">
                <select defaultValue="90" className="w-full appearance-none bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#c3c1af] font-medium cursor-pointer">
                  <option className="text-slate-800" value="60">60 Menit</option>
                  <option className="text-slate-800" value="90">90 Menit</option>
                  <option className="text-slate-800" value="120">120 Menit</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-300">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[10px] font-extrabold text-[#f0efe6] tracking-widest uppercase">Waktu Jeda</label>
                <span className="text-sm font-bold">{waktuJeda}m</span>
              </div>
              <input 
                type="range" 
                min="0" max="30" step="5" 
                value={waktuJeda} 
                onChange={(e) => setWaktuJeda(e.target.value)}
                className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#c3c1af]"
              />
            </div>

            <div className="flex items-center justify-between mb-8 border-t border-white/10 pt-6">
              <span className="text-sm font-medium text-gray-300">Total slot mingguan:</span>
              <span className="text-2xl font-black text-white">{activeDays.length * activeSlots.length}</span>
            </div>

            <button 
              onClick={handleSave}
              disabled={loading}
              className={`w-full py-3.5 ${loading ? 'bg-gray-400' : 'bg-orange-600 hover:bg-orange-700'} text-white text-sm font-extrabold rounded-xl transition-all shadow-md hover:shadow-lg disabled:cursor-not-allowed`}
            >
              {loading ? "Menyimpan..." : "Perbarui Jadwal"}
            </button>
          </div>

          {/* Kartu Sinkronisasi Kalender */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 border border-[#c3c1af]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <h3 className="font-bold text-[#405a5c] mb-6">Sinkronisasi Kalender</h3>
            
            <div className="space-y-3">
              {/* Google Calendar */}
              <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12.02 0v6.2h6.2v6.2h-6.2v11.6h-5.8v-11.6h-6.2v-6.2h6.2V0h5.8z"/></svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#405a5c]">Google Calendar</h4>
                    <p className="text-[10px] text-gray-500 font-medium">Terakhir disinkronkan 2m lalu</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-[#5f7e7b]/15 text-[#405a5c] text-[9px] font-extrabold uppercase rounded tracking-wider">
                  Linked
                </span>
              </div>

              {/* Outlook */}
              <div className="flex items-center justify-between p-4 border border-transparent rounded-2xl opacity-60 grayscale hover:grayscale-0 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border-2 border-gray-200 border-dashed rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-600">Outlook 365</h4>
                    <p className="text-[10px] text-gray-400 font-medium">Tidak terhubung</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
