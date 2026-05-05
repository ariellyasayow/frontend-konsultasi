package handlers

import (
	"backend-konsultasi/models"
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type Handler struct {
	DB *gorm.DB
}

func NewHandler(db *gorm.DB) *Handler {
	return &Handler{DB: db}
}

func (h *Handler) GetUsers(c *gin.Context) {
	var users []models.User
	if err := h.DB.Find(&users).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, users)
}

func (h *Handler) GetDosen(c *gin.Context) {
	var dosen []models.Dosen
	if err := h.DB.Preload("User").Find(&dosen).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, dosen)
}

func (h *Handler) GetMahasiswa(c *gin.Context) {
	var mahasiswa []models.Mahasiswa
	if err := h.DB.Preload("User").Find(&mahasiswa).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, mahasiswa)
}

func (h *Handler) GetSchedules(c *gin.Context) {
	var schedules []models.Schedule
	if err := h.DB.Find(&schedules).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, schedules)
}

func (h *Handler) GetBookings(c *gin.Context) {
	var bookings []models.Booking
	if err := h.DB.Find(&bookings).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, bookings)
}

func (h *Handler) CreateBooking(c *gin.Context) {
	var booking models.Booking
	if err := c.ShouldBindJSON(&booking); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Hitung Priority Score otomatis
	var student models.Mahasiswa
	h.DB.First(&student, booking.StudentID)

	base := 65
	switch booking.ThesisStatus {
	case "Tahap Proposal":
		base = 70
	case "Validasi Instrumen":
		base = 84
	case "Finalisasi Laporan":
		base = 92
	case "Tinjauan Pustaka":
		base = 62
	case "Butuh Tindakan":
		base = 96
	}

	semesterBoost := 0
	if student.Semester > 7 {
		semesterBoost = (student.Semester - 7) * 4
	}

	progressBoost := 0
	if student.Progress < 50 {
		progressBoost = 6
	}

	priority := base + semesterBoost + progressBoost
	if priority > 100 {
		priority = 100
	}
	booking.PriorityScore = priority
	
	if err := h.DB.Create(&booking).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	
	// Load related data
	h.DB.Preload("Student").Preload("Lecturer").Preload("Schedule").First(&booking, booking.ID)
	c.JSON(http.StatusCreated, booking)
}

type UpdateBookingStatusInput struct {
	Status       string `json:"status" binding:"required"`
	CatatanDosen string `json:"catatan_dosen"`
	Location     string `json:"location"`
}

func (h *Handler) UpdateBookingStatus(c *gin.Context) {
	id := c.Param("id")
	var input UpdateBookingStatusInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	var booking models.Booking
	if err := h.DB.Preload("Lecturer").First(&booking, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Booking not found"})
		return
	}

	updates := map[string]interface{}{
		"status": input.Status,
	}
	if input.CatatanDosen != "" {
		updates["catatan_dosen"] = input.CatatanDosen
	}
	if input.Location != "" {
		updates["location"] = input.Location
	}

	// Fase 2: Logika Rekomendasi jika Ditolak
	if input.Status == "Ditolak" {
		var otherDosen models.Dosen
		// Cari dosen lain dengan spesialisasi yang sama
		err := h.DB.Where("specialization = ? AND id <> ?", booking.Lecturer.Specialization, booking.LecturerID).First(&otherDosen).Error
		if err == nil {
			updates["conflict_message"] = "Jadwal penuh. Rekomendasi Konsultan Lain: " + otherDosen.Name
		} else {
			updates["conflict_message"] = "Jadwal penuh. Silakan coba ajukan ke dosen lain di departemen yang sama."
		}
	}

	if err := h.DB.Model(&booking).Updates(updates).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	// Reload to get updated fields
	h.DB.Preload("Student").Preload("Lecturer").Preload("Schedule").First(&booking, id)
	c.JSON(http.StatusOK, booking)
}

func (h *Handler) UpdateSchedules(c *gin.Context) {
	var input []models.Schedule
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Sederhananya kita hapus jadwal lama dosen ini dan masukkan yang baru
	// (Hanya untuk keperluan Phase 3 demo)
	if len(input) > 0 {
		h.DB.Where("lecturer_id = ?", input[0].LecturerID).Delete(&models.Schedule{})
		for _, s := range input {
			h.DB.Create(&s)
		}
	}

	c.JSON(http.StatusOK, gin.H{"message": "Schedules updated successfully"})
}
