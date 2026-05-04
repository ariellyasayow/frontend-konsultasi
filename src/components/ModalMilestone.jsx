import React from "react";

export default function ModalMilestone({ isOpen, onClose, progress }) {
  if (!isOpen) return null;

  const milestones = [
    { title: "Pencarian Topik & Judul", range: "0% - 20%", min: 20 },
    { title: "Penyusunan Bab 1-3 (Proposal)", range: "20% - 40%", min: 40 },
    { title: "Pengumpulan Data & Implementasi", range: "40% - 80%", min: 80 },
    { title: "Revisi Akhir & Sidang Skripsi", range: "80% - 100%", min: 100 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#405a5c]/40 backdrop-blur-sm" onClick={onClose}></div>

      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up">
        <div className="bg-[#405a5c] p-6 text-white flex justify-between items-center">
          <div>
            <h3 className="text-lg font-black tracking-tight">Pencapaian Proyek</h3>
            <p className="text-[10px] text-[#f0efe6]/70 font-bold uppercase tracking-widest">Detail Milestone Akademik</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-[#5f7e7b] rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="text-4xl font-black text-[#405a5c]">{progress}%</div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-[#405a5c]/45 uppercase tracking-widest">Status Saat Ini</p>
              <p className="text-sm font-bold text-[#5f7e7b]">Sedang Berjalan</p>
            </div>
          </div>

          <div className="space-y-6 relative">
            {/* Garis Vertikal Tengah */}
            <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-[#c3c1af]/50"></div>

            {milestones.map((ms, idx) => {
              const isDone = progress >= ms.min;
              const isCurrent = progress < ms.min && (idx === 0 || progress >= milestones[idx-1].min);

              return (
                <div key={idx} className="flex items-start gap-4 relative z-10">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-4 border-white shadow-sm ${
                    isDone ? "bg-[#5f7e7b] text-white" : isCurrent ? "bg-[#405a5c] text-white animate-pulse" : "bg-[#c3c1af]/50 text-[#405a5c]/45"
                  }`}>
                    {isDone ? (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    ) : (
                      <span className="text-[10px] font-bold">{idx + 1}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-bold ${isCurrent ? "text-[#405a5c]" : isDone ? "text-[#405a5c]" : "text-[#405a5c]/45"}`}>
                      {ms.title}
                    </h4>
                    <p className="text-[10px] font-bold text-[#405a5c]/45 uppercase tracking-tighter">{ms.range}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <button onClick={onClose} className="w-full mt-10 py-3 bg-[#f0efe6] hover:bg-[#c3c1af]/50 text-[#405a5c] text-xs font-bold rounded-xl transition-all">
            Tutup Detail
          </button>
        </div>
      </div>
    </div>
  );
}
