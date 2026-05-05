package models

import (
	"time"
)

type User struct {
	ID           uint       `gorm:"primaryKey" json:"id"`
	Name         string     `gorm:"size:100;not null" json:"name"`
	Email        string     `gorm:"size:100;not null;unique" json:"email"`
	PasswordHash string     `gorm:"size:255;not null" json:"-"`
	Role         string     `gorm:"type:enum('mahasiswa', 'dosen', 'admin');not null" json:"role"`
	AvatarURL    string     `gorm:"size:255" json:"avatar_url"`
	IsActive     bool       `gorm:"default:true;not null" json:"is_active"`
	LastLoginAt  *time.Time `json:"last_login_at"`
	CreatedAt    time.Time  `json:"created_at"`
	UpdatedAt    time.Time  `json:"updated_at"`
}

type Dosen struct {
	ID              uint       `gorm:"primaryKey" json:"id"`
	UserID          uint       `gorm:"not null;unique" json:"user_id"`
	User            User       `gorm:"foreignKey:UserID" json:"user"`
	NIDN            string     `gorm:"size:50;not null;unique;column:nidn" json:"nidn"`
	Name            string     `gorm:"size:100;not null" json:"name"`
	Email           string     `gorm:"size:100;not null" json:"email"`
	Initial         string     `gorm:"size:3;not null" json:"initial"`
	Specialization  string     `gorm:"size:100;not null" json:"specialization"`
	Department      string     `gorm:"size:100" json:"department"`
	MaxQuotaPerDay  int        `gorm:"default:5;not null" json:"max_quota_per_day"`
	MaxQuotaPerWeek *int       `json:"max_quota_per_week"`
	ColorToken      string     `gorm:"size:50" json:"color_token"`
	IsAvailable     bool       `gorm:"default:true;not null" json:"is_available"`
	CreatedAt       time.Time  `json:"created_at"`
	UpdatedAt       time.Time  `json:"updated_at"`
}

func (Dosen) TableName() string {
	return "dosen"
}

type Mahasiswa struct {
	ID                         uint       `gorm:"primaryKey" json:"id"`
	UserID                     uint       `gorm:"not null;unique" json:"user_id"`
	User                       User       `gorm:"foreignKey:UserID" json:"user"`
	NIM                        string     `gorm:"size:50;not null;unique;column:nim" json:"nim"`
	Name                       string     `gorm:"size:100;not null" json:"name"`
	Email                      string     `gorm:"size:100;not null" json:"email"`
	Major                      string     `gorm:"size:100;not null" json:"major"`
	Semester                   int        `gorm:"not null" json:"semester"`
	ThesisTitle                string     `gorm:"size:255" json:"thesis_title"`
	ThesisStatus               string     `gorm:"size:100" json:"thesis_status"`
	Progress                   int        `gorm:"not null" json:"progress"`
	CurrentAdvisorID           *uint      `json:"current_advisor_id"`
	CurrentAdvisor             *Dosen     `gorm:"foreignKey:CurrentAdvisorID" json:"current_advisor"`
	PhoneNumber                string     `gorm:"size:20" json:"phone_number"`
	NotificationEmailEnabled   bool       `gorm:"default:true;not null" json:"notification_email_enabled"`
	NotificationWhatsappEnabled bool       `gorm:"default:false;not null" json:"notification_whatsapp_enabled"`
	CreatedAt                  time.Time  `json:"created_at"`
	UpdatedAt                  time.Time  `json:"updated_at"`
}

func (Mahasiswa) TableName() string {
	return "mahasiswa"
}

type Schedule struct {
	ID               uint       `gorm:"primaryKey" json:"id"`
	LecturerID       uint       `gorm:"not null" json:"lecturer_id"`
	Lecturer         Dosen      `gorm:"foreignKey:LecturerID" json:"lecturer"`
	Day              string     `gorm:"type:enum('Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu');not null" json:"day"`
	StartTime        string     `gorm:"type:time;not null" json:"start_time"`
	EndTime          string     `gorm:"type:time;not null" json:"end_time"`
	Timezone         string     `gorm:"size:50;default:'Asia/Makassar';not null" json:"timezone"`
	LocationType     string     `gorm:"type:enum('Online','Offline','Hybrid');not null" json:"location_type"`
	LocationDetail   string     `gorm:"size:255" json:"location_detail"`
	IsAvailable      bool       `gorm:"default:true;not null" json:"is_available"`
	QuotaLimit       int        `gorm:"default:1;not null" json:"quota_limit"`
	CurrentQuotaUsed int        `gorm:"default:0;not null" json:"current_quota_used"`
	EffectiveFrom    *time.Time `gorm:"type:date" json:"effective_from"`
	EffectiveUntil   *time.Time `gorm:"type:date" json:"effective_until"`
	CreatedAt        time.Time  `json:"created_at"`
	UpdatedAt        time.Time  `json:"updated_at"`
}

type Booking struct {
	ID              uint       `gorm:"primaryKey" json:"id"`
	StudentID       uint       `gorm:"not null" json:"student_id"`
	Student         Mahasiswa  `gorm:"foreignKey:StudentID" json:"student"`
	LecturerID      uint       `gorm:"not null" json:"lecturer_id"`
	Lecturer        Dosen      `gorm:"foreignKey:LecturerID" json:"lecturer"`
	ScheduleID      uint       `gorm:"not null" json:"schedule_id"`
	Schedule        Schedule   `gorm:"foreignKey:ScheduleID" json:"schedule"`
	Topic           string     `gorm:"size:255;not null" json:"topic"`
	ThesisStatus    string     `gorm:"size:100;not null" json:"thesis_status"`
	Catatan         string     `gorm:"type:text" json:"catatan"`
	CatatanDosen    string     `gorm:"type:text" json:"catatan_dosen"`
	Status          string     `gorm:"type:enum('Menunggu Konfirmasi','Disetujui','Ditolak','Selesai','Dibatalkan');not null" json:"status"`
	PriorityScore   int        `gorm:"not null" json:"priority_score"`
	BookingTime     time.Time  `gorm:"not null" json:"booking_time"`
	Location        string     `gorm:"size:255" json:"location"`
	HasConflict     bool       `gorm:"default:false;not null" json:"has_conflict"`
	ConflictType    string     `gorm:"type:enum('Class Clash','Transition Risk','Schedule Overlap')" json:"conflict_type"`
	ConflictMessage string     `gorm:"size:255" json:"conflict_message"`
	SubmittedAt     time.Time  `gorm:"default:CURRENT_TIMESTAMP;not null" json:"submitted_at"`
	ReviewedAt      *time.Time `json:"reviewed_at"`
	CompletedAt     *time.Time `json:"completed_at"`
	CancelledAt     *time.Time `json:"cancelled_at"`
	CreatedAt       time.Time  `json:"created_at"`
	UpdatedAt       time.Time  `json:"updated_at"`
}

type Logbook struct {
	ID                 uint       `gorm:"primaryKey" json:"id"`
	BookingID          uint       `gorm:"not null;unique" json:"booking_id"`
	Booking            Booking    `gorm:"foreignKey:BookingID" json:"booking"`
	StudentID          uint       `gorm:"not null" json:"student_id"`
	Student            Mahasiswa  `gorm:"foreignKey:StudentID" json:"student"`
	LecturerID         uint       `gorm:"not null" json:"lecturer_id"`
	Lecturer           Dosen      `gorm:"foreignKey:LecturerID" json:"lecturer"`
	ScheduleID         *uint      `json:"schedule_id"`
	Schedule           *Schedule  `gorm:"foreignKey:ScheduleID" json:"schedule"`
	FinalStatus        string     `gorm:"type:enum('Selesai','Ditolak');not null" json:"final_status"`
	SessionDate        time.Time  `gorm:"not null" json:"session_date"`
	Topic              string     `gorm:"size:255;not null" json:"topic"`
	ThesisStatus       string     `gorm:"size:100;not null" json:"thesis_status"`
	StudentNote        string     `gorm:"type:text" json:"student_note"`
	LecturerFeedback   string     `gorm:"type:text" json:"lecturer_feedback"`
	DigitalStampStatus string     `gorm:"type:enum('Tervalidasi Digital','Tidak Tervalidasi');not null" json:"digital_stamp_status"`
	ValidatedBy        *uint      `json:"validated_by"`
	Validator          *Dosen     `gorm:"foreignKey:ValidatedBy" json:"validator"`
	ValidatedAt        *time.Time `json:"validated_at"`
	DocumentNumber     string     `gorm:"size:100;unique" json:"document_number"`
	ExportedPdfAt      *time.Time `json:"exported_pdf_at"`
	CreatedAt          time.Time  `json:"created_at"`
	UpdatedAt          time.Time  `json:"updated_at"`
}

func (Logbook) TableName() string {
	return "logbook"
}
