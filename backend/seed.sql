-- ========================================================
-- DATA DUMMY / SEEDING UNTUK APLIKASI KONSULTASI
-- ========================================================
-- Jalankan query ini di MySQL / DBeaver / phpMyAdmin Anda 
-- setelah tabel dibuat.
-- ========================================================

-- 1. USERS
-- Password hash di bawah ini hanya dummy.
INSERT INTO users (id, name, email, password_hash, role, is_active) VALUES 
(101, 'Ariellya Putri', 's105012024@student.unklab.ac.id', 'hashdummy123', 'mahasiswa', 1),
(102, 'Karen Putri Wendry', 's105012025@student.unklab.ac.id', 'hashdummy123', 'mahasiswa', 1),
(201, 'Dr. Ir. Budi Santoso, M.Kom.', 'budi.santoso@unklab.ac.id', 'hashdummy123', 'dosen', 1),
(202, 'Prof. Injilio Oroh', 'injilio@unklab.ac.id', 'hashdummy123', 'dosen', 1);

-- 2. DOSEN
INSERT INTO dosen (id, user_id, nidn, name, email, initial, specialization, department, color_token, is_available) VALUES 
(1, 201, '11111111', 'Dr. Ir. Budi Santoso, M.Kom.', 'budi.santoso@unklab.ac.id', 'B', 'Kecerdasan Buatan', 'Informatika', 'bg-[#405a5c]', 1),
(2, 202, '22222222', 'Prof. Injilio Orah', 'injilio@unklab.ac.id', 'I', 'AI Ethics', 'Informatika', 'bg-[#5f7e7b]', 1);

-- 3. MAHASISWA
INSERT INTO mahasiswa (id, user_id, nim, name, email, major, semester, progress) VALUES 
(1, 101, 's105012024', 'Ariellya Putri', 's105012024@student.unklab.ac.id', 'Informatika', 8, 42),
(2, 102, 's105012025', 'Karen Putri Wendry', 's105012025@student.unklab.ac.id', 'Informatika', 8, 80);

-- 4. SCHEDULES
INSERT INTO schedules (id, lecturer_id, day, start_time, end_time, location_type, location_detail, is_available) VALUES 
(1, 1, 'Senin', '10:00:00', '12:00:00', 'Online', 'Google Meet', 1),
(2, 1, 'Kamis', '14:00:00', '16:00:00', 'Offline', 'Ruang Dosen 1', 1),
(3, 2, 'Rabu', '09:00:00', '11:00:00', 'Online', 'Zoom', 1);

-- 5. BOOKINGS (Kosong untuk testing dari awal)
-- INSERT INTO bookings (id, student_id, lecturer_id, schedule_id, topic, thesis_status, catatan, status, priority_score, booking_time, location) VALUES ...

