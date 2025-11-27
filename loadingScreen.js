// loadingScreen.js

// Start printing "Loading..." every 1 second
const intervalId = setInterval(() => {
  console.log("Loading...");
}, 1000);

// After 5 seconds, stop the interval and print success message
setTimeout(() => {
  clearInterval(intervalId);
  console.log("Loaded successfully!");
}, 5000);
