// Task 1: Batch Payment Processor (for + continue + break)
// • Real-World Goal: Process an incoming array of daily transaction records. Each transaction object has an amount and a status ("valid", "ignored", or "fraud").
// • Requirements:
// 	• Write a function that accepts the array of transactions.
// 	• Loop through the transactions in order using a standard for loop.
// 	• If a transaction status is "ignored" or its amount is <= 0, skip it and move to the next record.
// 	• If a transaction status is "fraud", immediately halt processing the entire batch and stop counting further transactions.
// 	• Return a summary object containing the total approved dollar amount and the count of approved transactions processed before stopping.

// Test 1: Hits "fraud" at index 3 -> stops immediately, ignores the 500 after it
const batch1 = [
  { amount: 100, status: "valid" },
  { amount: 50, status: "ignored" }, // skip (ignored)
  { amount: 0, status: "valid" }, // skip (amount <= 0)
  { amount: 200, status: "valid" },
  { amount: 999, status: "fraud" }, // STOP HERE (break)
  { amount: 500, status: "valid" }, // never reached!
];
// Expected output: { totalApproved: 300, approvedCount: 2 }

// Test 2: No fraud, skips negative/ignored items
const batch2 = [
  { amount: -20, status: "valid" },
  { amount: 75, status: "valid" },
];
// Expected output: { totalApproved: 75, approvedCount: 1 }

const batchPaymentProcessor = (batch) => {
  let totalApproved = 0;
  let approvedCount = 0;
  const approvedOrders = [];
  for (let i = 0; i < batch.length; i++) {
    const transaction = batch[i];
    if (transaction.status === "fraud") break;
    if (transaction.status === "ignored" || transaction.amount <= 0) continue;
    totalApproved += transaction.amount;
    approvedCount++;
    // approvedOrders.push(batch[i]);
  }
  // return approvedOrders;
  return { totalApproved, approvedCount };
};

console.log(batchPaymentProcessor(batch1));
console.log(batchPaymentProcessor(batch2));
