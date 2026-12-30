// Nullish Coalescing Operator (??): null undefined
const score = 0;

// BUG with `||`: Treats `0` as falsy and replaces a valid 0 score with 100!
const displayScoreBad = score || 100; // 100 (Wrong!)

// SAFE with `??`: ONLY falls back if the left side is `null` or `undefined`!
const displayScoreGood = score ?? 100; // 0 (Keeps 0!)

// combine together
const city = user.address?.city ?? "City not provided";
console.log(city); // "City not provided"

// code practice
const userA = {
  name: "Happy",
  profile: { location: { city: "Patna" } },
  notifications: { unread: 0 },
};

const userB = {
  name: "Rohan",
  // Both `profile` and `notifications` are missing!
};

function userDashboardSummary(user) {
  const city = user?.profile?.location?.city ?? "Unknown";
  const unreadCount = user?.notifications?.unread ?? 0;
  return { city, unreadCount };
}

console.log(userDashboardSummary(userA));
console.log(userDashboardSummary(userB));
