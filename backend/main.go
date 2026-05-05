package main

import (
	"backend-konsultasi/handlers"
	"backend-konsultasi/models"
	"fmt"
	"log"
	"os"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"
	"backend-konsultasi/middleware"
)

func main() {
	// Load .env file
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, relying on environment variables")
	}

	// Connect to Database
	dbUser := os.Getenv("DB_USER")
	if dbUser == "" {
		dbUser = "root"
	}
	dbPassword := os.Getenv("DB_PASSWORD")
	dbHost := os.Getenv("DB_HOST")
	if dbHost == "" {
		dbHost = "127.0.0.1"
	}
	dbPort := os.Getenv("DB_PORT")
	if dbPort == "" {
		dbPort = "3306"
	}
	dbName := os.Getenv("DB_NAME")
	if dbName == "" {
		dbName = "konsultasi"
	}

	dsn := fmt.Sprintf("%s:%s@tcp(%s:%s)/%s?charset=utf8mb4&parseTime=True&loc=Local", dbUser, dbPassword, dbHost, dbPort, dbName)
	db, err := gorm.Open(mysql.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	// Auto Migrate the schema (optional, but good if they just created tables without FKs or want to ensure schema sync)
	// We will just do a silent migration or assume the user has the exact schema
	err = db.AutoMigrate(&models.User{}, &models.Dosen{}, &models.Mahasiswa{}, &models.Schedule{}, &models.Booking{}, &models.Logbook{})
	if err != nil {
		log.Println("Warning during auto migration:", err)
	}

	h := handlers.NewHandler(db)

	r := gin.Default()

	// CORS configuration
	config := cors.DefaultConfig()
	config.AllowAllOrigins = true
	config.AllowMethods = []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"}
	config.AllowHeaders = []string{"Origin", "Content-Length", "Content-Type", "Authorization"}
	r.Use(cors.New(config))

	api := r.Group("/api")
	{
		api.POST("/auth/login", h.Login)
		
		protected := api.Group("")
		protected.Use(middleware.AuthMiddleware())
		{
			protected.GET("/auth/me", h.Me)
			protected.GET("/users", h.GetUsers)
			protected.GET("/dosen", h.GetDosen)
			protected.GET("/mahasiswa", h.GetMahasiswa)
			protected.GET("/schedules", h.GetSchedules)
			protected.POST("/schedules", h.UpdateSchedules)
			protected.GET("/bookings", h.GetBookings)
			
			protected.POST("/bookings", h.CreateBooking)
			protected.PUT("/bookings/:id/status", h.UpdateBookingStatus)
		}
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	fmt.Println("Server is running on port " + port)
	if err := r.Run(":" + port); err != nil {
		log.Fatal(err)
	}
}
