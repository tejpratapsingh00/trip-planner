"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSmartTrip = generateSmartTrip;
exports.getTripAlerts = getTripAlerts;
// Simulated mock intelligent logic
function generateSmartTrip(input) {
    const { currentLocation, destination, budget, days, interests } = input;
    const trip = {
        currentLocation,
        destination,
        totalBudget: budget,
        budgetUsed: 0,
        days: []
    };
    const dailyBudget = budget / days;
    for (let i = 1; i <= days; i++) {
        const dayPlan = { day: i, activities: [] };
        // Morning activity
        const isOutdoorMorning = Math.random() > 0.3;
        dayPlan.activities.push({
            time: '09:00 AM',
            location: `Iconic ${interests[0] || 'Park'} at ${destination}`,
            type: 'Sightseeing',
            cost: dailyBudget * 0.2,
            isOutdoor: isOutdoorMorning,
            alternative: isOutdoorMorning ? `Indoor Museum of ${destination}` : undefined
        });
        // Lunch
        dayPlan.activities.push({
            time: '01:00 PM',
            location: `Local Cafe in ${destination}`,
            type: 'Food',
            cost: dailyBudget * 0.3,
            isOutdoor: false
        });
        // Afternoon
        dayPlan.activities.push({
            time: '03:00 PM',
            location: `Popular ${interests[1] || 'Market'}`,
            type: 'Exploration',
            cost: dailyBudget * 0.4,
            isOutdoor: true,
            alternative: `Cozy Library or Gallery`
        });
        // Update budget used
        trip.budgetUsed += dayPlan.activities.reduce((sum, act) => sum + act.cost, 0);
        trip.days.push(dayPlan);
    }
    return trip;
}
function getTripAlerts(trip) {
    const alerts = [];
    // Simulated real-time factors
    const weatherRisk = Math.random() > 0.7; // 30% chance of bad weather alert
    const budgetRisk = trip.budgetUsed > trip.totalBudget * 0.9;
    const crowdRisk = Math.random() > 0.8; // 20% overhead capacity
    if (weatherRisk) {
        alerts.push(`⛈ Heavy rain expected in ${trip.destination}. Modifying outdoor activities to indoor alternatives.`);
    }
    if (budgetRisk) {
        alerts.push(`⚠️ You are near your budget limit (₹${trip.budgetUsed.toFixed(0)} / ₹${trip.totalBudget}). Proceeding with cheaper options.`);
    }
    if (crowdRisk) {
        alerts.push(`🚧 High crowd density detected at scheduled locations. Consider alternatives.`);
    }
    return alerts;
}
