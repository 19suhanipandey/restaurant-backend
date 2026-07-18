const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Reservation = require("./models/Reservation");



const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log("✅ MongoDB Connected Successfully!");
})
.catch((err) => {
    console.log("❌ MongoDB Connection Error:", err);
});



// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Suhani's Restaurant!");
});

// Menu Route
app.get("/menu", (req, res) => {
    res.json([
        { id: 1, name: "Pizza", price: 299 },
        { id: 2, name: "Burger", price: 199 },
        { id: 3, name: "Pasta", price: 249 }
    ]);
});

// About Route
app.get("/about", (req, res) => {
    res.send("We are serving delicious food since 2025.");
});

// Add Reservation
app.post("/reservation", async (req, res) => {

    try {

        const { name, people, date, time } = req.body;

        if (!name || !people || !date || !time) {
            return res.status(400).json({
                message: "All fields are required!"
            });
        }

        const reservation = new Reservation({
            name,
            people,
            date,
            time
        });

        await reservation.save();

        res.status(201).json({
            message: "Reservation Added Successfully!",
            reservation
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
// Get All Reservations
app.get("/reservations", async (req, res) => {

    try {

        const reservations = await Reservation.find();

        res.json(reservations);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

// Get Single Reservation
app.get("/reservation/:id", async (req, res) => {

    try {

        const reservation = await Reservation.findById(req.params.id);

        if (!reservation) {
            return res.status(404).json({
                message: "Reservation Not Found!"
            });
        }

        res.json(reservation);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

// Update Reservation
app.put("/reservation/:id", async (req, res) => {

    try {

        const reservation = await Reservation.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!reservation) {
            return res.status(404).json({
                message: "Reservation Not Found!"
            });
        }

        res.json({
            message: "Reservation Updated Successfully!",
            reservation
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

// Delete Reservation
app.delete("/reservation/:id", async (req, res) => {

    try {

        const reservation = await Reservation.findByIdAndDelete(req.params.id);

        if (!reservation) {
            return res.status(404).json({
                message: "Reservation Not Found!"
            });
        }

        res.json({
            message: "Reservation Deleted Successfully!"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
console.log("PUT route registered");
app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
