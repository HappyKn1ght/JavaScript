// Task 2: Exponential Retry Simulator (do...while)

// • What it's doing: When a server is slow, systems wait longer between each health check (doubling the wait time: 100ms -> 200ms -> 400ms...) until the wait time hits or passes a max limit. Because you always have to check the server at least once, do...while is the cleanest fit.
// • Input shape: Two numbers passed as arguments: (initialDelay, maxThreshold) — e.g., (100, 500).
// • Output shape: Return a single number representing how many times the check ran.
// • Sample Test Cases:js
// // Test 1: Start at 100ms, max limit is 500ms
// // Check 1: 100 doubles to 200 (200 < 500 -> keep looping)
// // Check 2: 200 doubles to 400 (400 < 500 -> keep looping)
// // Check 3: 400 doubles to 800 (800 >= 500 -> stop!)
// console.log(simulateRetry(100, 500)); // Expected output: 3

// // Test 2: Starting delay is ALREADY above the max threshold (600 >= 500)
// // Check 1: Runs once because it's do...while! 600 doubles to 1200 (1200 >= 500 -> stop!)
// console.log(simulateRetry(600, 500)); // Expected output: 1

// // Test 3: Exact boundary hit (250 doubles to 500, which reaches maxThreshold 500)
// // Check 1: 250 doubles to 500 (500 >= 500 -> stop!)
// console.log(simulateRetry(250, 500)); // Expected output: 1

const simulateRetry = (initialDelay, maxThreshold) => {
  let checksCount = 0;
  let currentDelay = initialDelay;
  do {
    currentDelay *= 2;
    checksCount++;
  } while (currentDelay < maxThreshold);
  return checksCount;
};
console.log(simulateRetry(100, 500));
console.log(simulateRetry(600, 500));
console.log(simulateRetry(250, 500));
