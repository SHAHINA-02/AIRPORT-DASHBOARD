const crowdLevels = ["Low", "Medium", "High", "Very High"];

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const terminals = [1, 2, 3].map(id => {
    const percentage = Math.floor(Math.random() * 100);
    let crowd = "Low";
    if (percentage > 75) crowd = "Very High";
    else if (percentage > 50) crowd = "High";
    else if (percentage > 25) crowd = "Medium";

    return {
      name: `Terminal ${id}`,
      crowd,
      percentage,
      waitTime: Math.floor(percentage / 4) + 5
    };
  });

  res.status(200).json({ terminals });
}
