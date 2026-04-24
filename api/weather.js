const conditions = ["Sunny", "Hazy", "Partly Cloudy", "Humid"];

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const baseTemp = 38;
  const temp = baseTemp + (Math.floor(Math.random() * 7) - 3); // 38 ± 3
  
  const weather = {
    temp,
    feelsLike: temp + 4,
    humidity: 45 + Math.floor(Math.random() * 20),
    condition: conditions[Math.floor(Math.random() * conditions.length)],
    wind: `${15 + Math.floor(Math.random() * 10)} km/h`,
    visibility: "10 km",
    uvIndex: 11,
    sunrise: "05:42 AM",
    sunset: "06:51 PM"
  };

  res.status(200).json(weather);
}
