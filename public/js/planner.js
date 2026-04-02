document.addEventListener('DOMContentLoaded', () => {
    checkAuth();

    const tripForm = document.getElementById('trip-form');
    const logoutBtn = document.getElementById('logout-btn');
    const simulateAlertBtn = document.getElementById('simulate-alert-btn');
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('token');
            window.location.href = 'auth.html';
        });
    }

    if (tripForm) {
        tripForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const currentLocation = document.getElementById('current-location').value;
            const destination = document.getElementById('destination').value;
            const budget = parseFloat(document.getElementById('budget').value);
            const days = parseInt(document.getElementById('days').value);
            const interestsRaw = document.getElementById('interests').value;
            const interests = interestsRaw.split(',').map(i => i.trim()).filter(i => i);

            try {
                const btn = tripForm.querySelector('button');
                btn.textContent = 'Planning...';
                btn.disabled = true;

                const trip = await apiFetch('/planner/generate', 'POST', {
                    currentLocation, destination, budget, days, interests
                });
                
                renderTrip(trip);
                
                btn.textContent = 'Generate Smart Itinerary';
                btn.disabled = false;
            } catch(e) {
                console.error(e);
                alert("Failed to generate trip. Ensure backend is running!");
            }
        });
    }

    if (simulateAlertBtn) {
        simulateAlertBtn.addEventListener('click', async () => {
            try {
                // Fetch simulated alerts from backend
                const { alerts } = await apiFetch('/planner/alerts', 'GET');
                if (alerts && alerts.length > 0) {
                    renderAlerts(alerts);
                } else {
                    renderAlerts(["Everything looks clear! No risks detected for your active trip."]);
                }
            } catch (e) {
                console.error(e);
            }
        });
    }
});

function renderTrip(trip) {
    const board = document.getElementById('itinerary-board');
    board.innerHTML = ''; // clear

    // Update budget header
    const budgetFill = document.getElementById('budget-fill');
    const budgetText = document.getElementById('budget-text');
    
    // Safety check just in case budget is 0
    const pct = trip.totalBudget ? (trip.budgetUsed / trip.totalBudget) * 100 : 0;
    budgetFill.style.width = `${Math.min(pct, 100)}%`;
    if (pct > 90) budgetFill.style.background = 'var(--danger)';
    
    budgetText.textContent = `₹${trip.budgetUsed.toFixed(0)} / ₹${trip.totalBudget}`;

    if (trip.mainTravelSuggestion) {
        const suggestionDiv = document.createElement('div');
        suggestionDiv.className = 'travel-suggestion-card card';
        suggestionDiv.innerHTML = `<strong>🌍 AI Route Info:</strong> ${trip.mainTravelSuggestion}`;
        suggestionDiv.style.marginBottom = '20px';
        suggestionDiv.style.background = 'var(--bg-glass)';
        board.appendChild(suggestionDiv);
    }

    // Render days
    trip.days.forEach(day => {
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';
        
        const header = document.createElement('h3');
        header.className = 'day-header';
        header.textContent = `Day ${day.day} - ${trip.currentLocation} to ${trip.destination}`;
        dayCard.appendChild(header);

        const activityList = document.createElement('div');
        activityList.className = 'activity-list';

        day.activities.forEach(act => {
            const actDiv = document.createElement('div');
            actDiv.className = `activity-item ${act.isOutdoor ? 'outdoor' : 'indoor'}`;
            
            let altHtml = '';
            if (act.alternative) {
                altHtml = `<div class="activity-alternative">💡 Alt: ${act.alternative}</div>`;
            }

            let travelHtml = '';
            if (act.travelSuggestion) {
                travelHtml = `<div class="activity-travel" style="margin-top: 5px; font-size: 0.9rem; color: var(--text-light);">🚌 Navigation: ${act.travelSuggestion}</div>`;
            }

            actDiv.innerHTML = `
                <div class="activity-time">${act.time}</div>
                <div class="activity-details">
                    <div class="activity-location">${act.location}</div>
                    <div class="activity-meta">Type: ${act.type} | Cost: ₹${act.cost.toFixed(0)}</div>
                    ${altHtml}
                    ${travelHtml}
                </div>
            `;
            activityList.appendChild(actDiv);
        });

        dayCard.appendChild(activityList);
        board.appendChild(dayCard);
    });
}

function renderAlerts(alerts) {
    const panel = document.getElementById('alerts-panel');
    const container = document.getElementById('alerts-container');
    
    container.innerHTML = '';
    alerts.forEach(alertText => {
        const div = document.createElement('div');
        div.className = 'alert-item';
        div.textContent = alertText;
        container.appendChild(div);
    });

    panel.classList.remove('hidden');
    
    // Hide after 8 seconds
    setTimeout(() => {
        panel.classList.add('hidden');
    }, 8000);
}
