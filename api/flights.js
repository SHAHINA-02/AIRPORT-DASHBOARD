const airlines = ["Emirates", "FlyDubai", "Etihad", "Air Arabia", "British Airways", "Lufthansa", "Qatar Airways"];
const statuses = ["On Time", "Boarding", "Delayed", "Landed", "Departed"];
const locations = ["London Heathrow", "New York JFK", "Singapore Changi", "Paris CDG", "Tokyo Haneda", "Sydney Kingsford Smith", "Mumbai Chhatrapati Shivaji", "Riyadh King Khalid", "Cairo International"];

export default function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const flights = Array.from({ length: 12 }).map((_, i) => {
    const isArrival = i >= 6;
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const delay = status === "Delayed" ? Math.floor(Math.random() * 80) + 10 : 0;
    
    return {
      id: `FL-${1000 + i}`,
      flightNumber: `${airlines[Math.floor(Math.random() * airlines.length)].substring(0, 2).toUpperCase()}${Math.floor(Math.random() * 900) + 100}`,
      airline: airlines[Math.floor(Math.random() * airlines.length)],
      origin: isArrival ? locations[Math.floor(Math.random() * locations.length)] : "Dubai (DXB)",
      destination: isArrival ? "Dubai (DXB)" : locations[Math.floor(Math.random() * locations.length)],
      scheduledTime: `${Math.floor(Math.random() * 24).toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      status,
      terminal: Math.floor(Math.random() * 3) + 1,
      gate: String.fromCharCode(65 + Math.floor(Math.random() * 6)) + (Math.floor(Math.random() * 30) + 1),
      delay,
      type: isArrival ? "Arrival" : "Departure"
    };
  });

  res.status(200).json(flights);
}
