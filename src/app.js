const express = require("express");
const app = express();

app.use(express.json());

const schedulerRoutes = require("./routes/schedulerRoutes");

app.use("/api", schedulerRoutes);

app.get("/", (req, res) => {
    res.send("Vehicle Scheduler Running");
});

// TEST ROUTE
app.post("/test", (req, res) => {
    res.json({
        message: "POST route working"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});