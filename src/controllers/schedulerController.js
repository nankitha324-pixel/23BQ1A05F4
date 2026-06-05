const optimizeTasks = require("../utils/knapsack");

console.log("optimizeTasks =", optimizeTasks);

const scheduleVehicles = (req, res) => {

    const { tasks, capacity } = req.body;

    const maxImpact = optimizeTasks(tasks, capacity);

    res.json({
        maxImpact
    });
};

module.exports = {
    scheduleVehicles
};