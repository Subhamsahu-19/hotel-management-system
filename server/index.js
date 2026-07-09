import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

import Room from './models/Room.js';
import Booking from './models/Booking.js';
import { sampleRooms } from './data/rooms.js';

// Basic Route
app.get('/', (req, res) => {
    res.send('Hotel Management API is running...');
});

// Room Routes
app.get('/api/rooms', async (req, res) => {
    try {
        const rooms = await Room.find({});
        res.json(rooms);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get('/api/rooms/:id', async (req, res) => {
    try {
        const room = await Room.findById(req.params.id);
        if (room) {
            res.json(room);
        } else {
            res.status(404).json({ message: 'Room not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/api/rooms', async (req, res) => {
    try {
        const { name, type, price, capacity, amenities, description, image } = req.body;
        const room = new Room({
            name,
            type,
            price,
            capacity,
            amenities,
            description: description || 'No description available',
            image
        });
        const createdRoom = await room.save();
        res.status(201).json(createdRoom);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Booking Routes
app.post('/api/bookings', async (req, res) => {
    try {
        const { roomId, guestName, checkIn, checkOut, totalPrice } = req.body;
        const booking = new Booking({
            room: roomId,
            guestName,
            checkIn,
            checkOut,
            totalPrice
        });
        const createdBooking = await booking.save();
        res.status(201).json(createdBooking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

app.get('/api/bookings', async (req, res) => {
    try {
        const bookings = await Booking.find({}).populate('room');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

const PORT = process.env.PORT || 5000;

const seedRooms = async () => {
    try {
        const count = await Room.countDocuments();
        if (count === 0) {
            await Room.insertMany(sampleRooms);
            console.log(`Seeded ${sampleRooms.length} sample rooms.`);
        } else {
            console.log('Rooms already exist, skipping seed.');
        }
    } catch (error) {
        console.error(`Error seeding rooms: ${error.message}`);
    }
};

const startServer = async () => {
    await connectDB();
    await seedRooms();
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
