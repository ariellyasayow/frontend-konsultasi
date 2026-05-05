package handlers

import (
	"backend-konsultasi/models"
	"net/http"
	"os"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type LoginRequest struct {
	Email    string `json:"email" binding:"required"`
	Password string `json:"password" binding:"required"`
}

type LoginResponse struct {
	Token string      `json:"token"`
	User  models.User `json:"user"`
	RoleSpecificID uint `json:"role_specific_id"` // student_id atau lecturer_id
}

func (h *Handler) Login(c *gin.Context) {
	var req LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request payload"})
		return
	}

	var user models.User
	if err := h.DB.Where("email = ?", req.Email).First(&user).Error; err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid email or password"})
		return
	}

	// NOTE: For Phase 1 we use dummy password "hashdummy123" for testing.
	// In production, you would compare hashes (e.g. bcrypt.CompareHashAndPassword)
	if req.Password != "hashdummy123" && req.Password != user.PasswordHash {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid email or password"})
		return
	}

	// Generate JWT
	secret := os.Getenv("JWT_SECRET")
	if secret == "" {
		secret = "supersecretkey"
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"user_id": user.ID,
		"role":    user.Role,
		"exp":     time.Now().Add(time.Hour * 24).Unix(), // 24 hours expiry
	})

	tokenString, err := token.SignedString([]byte(secret))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate token"})
		return
	}

	var roleSpecificID uint
	if user.Role == "mahasiswa" {
		var mhs models.Mahasiswa
		h.DB.Where("user_id = ?", user.ID).First(&mhs)
		roleSpecificID = mhs.ID
	} else if user.Role == "dosen" {
		var dosen models.Dosen
		h.DB.Where("user_id = ?", user.ID).First(&dosen)
		roleSpecificID = dosen.ID
	}

	c.JSON(http.StatusOK, LoginResponse{
		Token: tokenString,
		User:  user,
		RoleSpecificID: roleSpecificID,
	})
}

// Me endpoint to get current user data based on token
func (h *Handler) Me(c *gin.Context) {
	userID, _ := c.Get("userID")
	
	var user models.User
	if err := h.DB.First(&user, userID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
		return
	}

	if user.Role == "mahasiswa" {
		var mhs models.Mahasiswa
		if err := h.DB.Preload("User").Where("user_id = ?", user.ID).First(&mhs).Error; err == nil {
			c.JSON(http.StatusOK, gin.H{"user": user, "mahasiswa": mhs})
			return
		}
	} else if user.Role == "dosen" {
		var dosen models.Dosen
		if err := h.DB.Preload("User").Where("user_id = ?", user.ID).First(&dosen).Error; err == nil {
			c.JSON(http.StatusOK, gin.H{"user": user, "dosen": dosen})
			return
		}
	}

	c.JSON(http.StatusOK, gin.H{"user": user})
}
