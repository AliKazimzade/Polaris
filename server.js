const express = require("express");
const db = require("./database");


const app = express();
app.use(express.json());

const PORT = 3000;


app.post("/events", (req, res) => {
    const { name, date, capacity } = req.body;

    // Məlumatları yoxlayırıq
    if (!name || !date || !capacity) {
        return res.status(400).json({
            error: "Name, date and capacity are required."
        });
    }

    if (!Number.isInteger(capacity) || capacity <= 0) {
        return res.status(400).json({
            error: "Capacity must be a positive integer."
        });
    }

    // Tədbiri database-ə əlavə edirik
    const result = db.prepare(`
        INSERT INTO events (name, date, capacity)
        VALUES (?, ?, ?)
    `).run(name, date, capacity);

    // Uğurlu cavab
    res.status(201).json({
        message: "Event created successfully!",
        event: {
            id: result.lastInsertRowid,
            name,
            date,
            capacity
        }
    });
});



app.post("/events/:id/registrations", (req, res) => {
    const eventId = Number(req.params.id);
    const { name, email } = req.body;

    if (!Number.isInteger(eventId) || eventId <= 0) {
        return res.status(400).json({
            error: "Invalid event ID."
        });
    }

    if (
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim()
    ) {
        return res.status(400).json({
            error: "Name and email are required."
        });
    }

    // Qeydiyyat əməliyyatını bir transaction daxilində icra edirik
    const registerUser = db.transaction(() => {
        const event = db.prepare(
            "SELECT * FROM events WHERE id = ?"
        ).get(eventId);

        if (!event) {
            return { status: "not_found" };
        }

        const count = db.prepare(
            "SELECT COUNT(*) AS count FROM registrations WHERE event_id = ?"
        ).get(eventId).count;

        if (count >= event.capacity) {
            return { status: "full" };
        }

        const result = db.prepare(`
            INSERT INTO registrations (event_id, name, email)
            VALUES (?, ?, ?)
        `).run(eventId, name.trim(), email.trim());

        return {
            status: "success",
            registrationId: result.lastInsertRowid
        };
    });

    try {
        // IMMEDIATE transaction yazma kilidini əvvəlcədən alır
        const result = registerUser.immediate();

        if (result.status === "not_found") {
            return res.status(404).json({
                error: "Event not found."
            });
        }

        if (result.status === "full") {
            return res.status(409).json({
                error: "Event is full."
            });
        }

        return res.status(201).json({
            message: "Registration successful!",
            registrationId: result.registrationId
        });

    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                error: "This email is already registered for this event."
            });
        }

        console.error(error);

        return res.status(500).json({
            error: "Internal server error."
        });
    }
});


app.get("/events/:id", (req, res) => {
    const eventId = Number(req.params.id);

    // Tədbiri tapırıq
    const event = db.prepare(
        "SELECT * FROM events WHERE id = ?"
    ).get(eventId);

    if (!event) {
        return res.status(404).json({
            error: "Event not found."
        });
    }

    // Qeydiyyatdan keçənlərin sayını tapırıq
    const registrationCount = db.prepare(
        "SELECT COUNT(*) AS count FROM registrations WHERE event_id = ?"
    ).get(eventId).count;

    // Boş yerləri hesablayırıq
    const availableSeats = event.capacity - registrationCount;

    res.status(200).json({
        id: event.id,
        name: event.name,
        date: event.date,
        capacity: event.capacity,
        registered: registrationCount,
        availableSeats: availableSeats
    });
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

