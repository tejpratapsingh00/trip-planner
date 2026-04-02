export interface UserInput {
  currentLocation: string;
  destination: string;
  budget: number;
  days: number;
  interests: string[];
}

export interface DayPlan {
  day: number;
  activities: Activity[];
}

export interface Activity {
  time: string;
  location: string;
  type: string;
  cost: number;
  isOutdoor: boolean;
  alternative?: string;
  travelSuggestion?: string;
}

export interface TripPlan {
  currentLocation: string;
  destination: string;
  totalBudget: number;
  budgetUsed: number;
  mainTravelSuggestion?: string;
  days: DayPlan[];
}

// Simulated mock intelligent logic
export function generateSmartTrip(input: UserInput): TripPlan {
  const { currentLocation, destination, budget, days, interests } = input;
  
  const trip: TripPlan = {
    currentLocation,
    destination,
    totalBudget: budget,
    budgetUsed: 0,
    mainTravelSuggestion: `To reach ${destination} from ${currentLocation}, we recommend taking a Flight for speed, though a Train is better if you prefer scenic views.`,
    days: []
  };

  const dailyBudget = budget / days;

  for (let i = 1; i <= days; i++) {
    const dayPlan: DayPlan = { day: i, activities: [] };
    
    // Morning activity
    const isOutdoorMorning = Math.random() > 0.3;
    dayPlan.activities.push({
      time: '09:00 AM',
      location: `Iconic ${interests[0] || 'Park'} at ${destination}`,
      type: 'Sightseeing',
      cost: dailyBudget * 0.2,
      isOutdoor: isOutdoorMorning,
      alternative: isOutdoorMorning ? `Indoor Museum of ${destination}` : undefined,
      travelSuggestion: 'Take a local bus from your hotel (approx. 15 mins)'
    });

    // Lunch
    dayPlan.activities.push({
      time: '01:00 PM',
      location: `Local Cafe in ${destination}`,
      type: 'Food',
      cost: dailyBudget * 0.3,
      isOutdoor: false,
      travelSuggestion: 'A pleasant 10-minute walk from your morning location'
    });

    // Afternoon
    dayPlan.activities.push({
      time: '03:00 PM',
      location: `Popular ${interests[1] || 'Market'}`,
      type: 'Exploration',
      cost: dailyBudget * 0.4,
      isOutdoor: true,
      alternative: `Cozy Library or Gallery`,
      travelSuggestion: 'Take the subway/metro for the quickest route'
    });

    // Update budget used
    trip.budgetUsed += dayPlan.activities.reduce((sum, act) => sum + act.cost, 0);
    trip.days.push(dayPlan);
  }

  return trip;
}

export function getTripAlerts(trip: TripPlan): string[] {
  const alerts: string[] = [];
  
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
