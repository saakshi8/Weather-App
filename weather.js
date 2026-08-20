// Create an object
const weather = {
    city: "Chandigarh",
    temperature: "32 degrees Celsius",
    humidity: "70%",
    airQuality: "Good"
};

// Function to display the object data
function showWeather(){

    document.getElementById("result").innerHTML =
    "<h2>Today's Weather</h2>" +
    "<p><strong>City:</strong> " + weather.city + "</p>" +
    "<p><strong>Temperature:</strong> " + weather.temperature + "</p>" +
    "<p><strong>Humidity:</strong> " + weather.humidity + "</p>" +
    "<p><strong>Air Quality:</strong> " + weather.airQuality + "</p>";
}