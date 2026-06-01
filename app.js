<!doctype html>
<html>
<head>
  <title>Buggy SF Weather App</title>
  <style>
    body { font-family: Arial; padding: 40px; background: #eef6ff; }
    .card { background: white; padding: 24px; border-radius: 12px; width: 320px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>San Francisco Weather</h1>
    <p id="time">Loading time...</p>
    <p id="weather">Loading weather...</p>
  </div>

  <script>
    const timeEl = document.getElementById("time");
    const weatherEl = document.getElementById("weather");

    function updateTime() {
      // Bug: uses the user's local timezone, not San Francisco's
      const now = new Date();
      timeEl.textContent = "Local time: " + now.toLocaleTimeString();
    }

    async function loadWeather() {
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=37.7749&longitude=-122.4194&current_weather=true"
        );

        const data = await res.json();

        // Bug: wrong property name; should be current_weather
        const temp = data.current.temp;

        weatherEl.textContent = `Temperature: ${temp}°F`;
      } catch (err) {
        weatherEl.textContent = "Weather failed to load. Probably fine.";
      }
    }

    updateTime();
    setInterval(updateTime, 1000);
    loadWeather();
  </script>
</body>
</html>
