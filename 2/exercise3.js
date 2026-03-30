// Train route stations
const trainRoute = {
  station: "Station A",
  next: {
    station: "Station B",
    next: {
      station: "Station C",
      next: {
        station: "Station D",
        next: null
      }
    }
  }
};

// Announce stations
console.log("Next stations:");
let current = trainRoute;
while (current) {
  console.log("Next stop: " + current.station);
  current = current.next;
}
 
