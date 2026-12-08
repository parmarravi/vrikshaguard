// City centre coordinates used for the live air-quality grid.
export const AQI_CITIES = [
  { name: "Delhi", state: "delhi", lat: 28.6139, lon: 77.209, cityId: "delhi" },
  { name: "Mumbai", state: "maharashtra", lat: 19.076, lon: 72.8777, cityId: "mumbai" },
  { name: "Kolkata", state: "west-bengal", lat: 22.5726, lon: 88.3639 },
  { name: "Chennai", state: "tamil-nadu", lat: 13.0827, lon: 80.2707 },
  { name: "Bengaluru", state: "karnataka", lat: 12.9716, lon: 77.5946, cityId: "bengaluru" },
  { name: "Hyderabad", state: "telangana", lat: 17.385, lon: 78.4867 },
  { name: "Pune", state: "maharashtra", lat: 18.5204, lon: 73.8567, cityId: "pune" },
  { name: "Ahmedabad", state: "gujarat", lat: 23.0225, lon: 72.5714 },
  { name: "Lucknow", state: "uttar-pradesh", lat: 26.8467, lon: 80.9462 },
  { name: "Jaipur", state: "rajasthan", lat: 26.9124, lon: 75.7873 },
  { name: "Patna", state: "bihar", lat: 25.5941, lon: 85.1376 },
  { name: "Chandigarh", state: "chandigarh", lat: 30.7333, lon: 76.7794 },
  { name: "Bhopal", state: "madhya-pradesh", lat: 23.2599, lon: 77.4126 },
  { name: "Bhubaneswar", state: "odisha", lat: 20.2961, lon: 85.8245 },
  { name: "Guwahati", state: "assam", lat: 26.1445, lon: 91.7362 },
  { name: "Kochi", state: "kerala", lat: 9.9312, lon: 76.2673 },
];

export const cityAqiCoords = (cityId: string) => AQI_CITIES.find((c) => c.cityId === cityId);
