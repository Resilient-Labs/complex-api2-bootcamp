const locationElement = document.getElementById('location');
const airQualityElement = document.getElementById('air-quality');

// Function to get the user's public IP address using Ipify
async function getPublicIP() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        const ip = data.ip;
        console.log('Public IP:', ip);
        getLocation(ip);
    } catch (error) {
        console.error('Error fetching IP:', error);
        locationElement.textContent = 'Error fetching IP address.';
    }
}

// Function to fetch location data based on the IP address
async function getLocation(ip) {
    const ipApiUrl = `https://ipapi.co/${ip}/json/`;
    try {
        const response = await fetch(ipApiUrl);
        const data = await response.json();

        if (data.latitude && data.longitude) {
            const { latitude, longitude, city, region, country_name } = data;
            locationElement.textContent = `Location: ${city}, ${region}, ${country_name}`;
            getAirQuality(latitude, longitude); // Fetch air quality data
        } else {
            locationElement.textContent = 'Unable to fetch location data.';
        }
    } catch (error) {
        console.error('Error fetching location:', error);
        locationElement.textContent = 'Error fetching location data.';
    }
}

// Function to fetch air quality data using latitude and longitude
async function getAirQuality(latitude, longitude) {
    const airQualityApiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&hourly=pm10,pm2_5,carbon_monoxide,ozone`;

    try {
        const response = await fetch(airQualityApiUrl);
        const data = await response.json();

        if (data.hourly) {
            const { pm10, pm2_5, carbon_monoxide, ozone } = data.hourly;
            airQualityElement.textContent = `
                PM10: ${pm10[0]} µg/m³,
                PM2.5: ${pm2_5[0]} µg/m³,
                CO: ${carbon_monoxide[0]} ppm,
                Ozone: ${ozone[0]} ppb
            `;
        } else {
            airQualityElement.textContent = 'Unable to fetch air quality data.';
        }
    } catch (error) {
        console.error('Error fetching air quality:', error);
        airQualityElement.textContent = 'Error fetching air quality data.';
    }
}

// Call getPublicIP when the page loads
window.onload = () => {
    getPublicIP();
};
