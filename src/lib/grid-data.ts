export const stationNames = [
  "Central",
  "Northside",
  "South-Hill",
  "West-End",
  "East-Park",
  "River-Cross",
];

// Adjacency matrix representing power transfer costs between stations.
// Infinity means no direct connection.
export const initialGrid: number[][] = [
  // Central, Northside, South-Hill, West-End, East-Park, River-Cross
  [0, 10, Infinity, 30, 100, Infinity], // Central
  [10, 0, 50, Infinity, Infinity, Infinity], // Northside
  [Infinity, 50, 0, 20, 10, Infinity], // South-Hill
  [30, Infinity, 20, 0, 60, 5], // West-End
  [100, Infinity, 10, 60, 0, 15], // East-Park
  [Infinity, Infinity, Infinity, 5, 15, 0], // River-Cross
];
