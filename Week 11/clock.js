function updateClock() {
    const timeElement = document.getElementById('time');
    const dateElement = document.getElementById('date');

    timeElement.textContent = new Date().toLocaleTimeString('en-US');

    // Format date as "Monday, November 09, 2026"
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = new Date().toLocaleDateString('en-US', options);
}

updateClock(); // Initial call to display clock immediately
setInterval(updateClock, 1000); // Update clock every second
