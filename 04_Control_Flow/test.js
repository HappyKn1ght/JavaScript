// Build a Payment Receipt Generator function that accepts a payment object (which might have missing nested properties or 0 tax) and returns a single formatted string:
// 1. Safely extract the payment method (e.g., payment.details.method)—if missing, default to "unknown".
// 2. Normalize the method safely (handle uppercase or extra spaces if it's a string) and use a switch statement to pick a label:
// 	• "upi" -> "Instant UPI"
// 	• "card" -> "Credit/Debit Card"
// 	• "cash" -> "Cash on Delivery"
// 	• Anything else -> "Other Payment"
// 3. Safely extract the tax amount (e.g., payment.billing.tax)—if missing (null or undefined), default to 0 (preserving 0 if tax is genuinely 0!).
// 4. Return a string formatted exactly like:
// "Paid via Instant UPI (Tax: ₹0)"
// 5. Test your function with both of these inputs and log both outputs:
// 	• Input 1: { details: { method: " UPI " }, billing: { tax: 0 } }
// 	• Input 2: {} (an empty object!)

const paymentReceiptGenerator = (payment) => {
  const paymentMethods = payment?.details?.method ?? "unknown";
  const taxAmount = payment?.billing?.tax ?? 0;
  let label = "Other Payment";
  const normalizedMethod =
    typeof paymentMethods === "string"
      ? paymentMethods.trim().toLowerCase()
      : "unknown";
  switch (normalizedMethod) {
    case "upi":
      label = "Instant UPI";
      break;
    case "card":
      label = "Credit/Debit Card";
      break;
    case "cash":
      label = "Cash on Delivery";
      break;
    default:
      label = "Other Payment";
  }

  return `Paid via ${label} (Tax: ₹${taxAmount})`;
};

console.log(
  paymentReceiptGenerator({
    details: { method: " UPI " },
    billing: { tax: 0 },
  }),
);
console.log(
  paymentReceiptGenerator({
    details: { method: " cash " },
    billing: { tax: 0 },
  }),
);
console.log(
  paymentReceiptGenerator({
    details: { method: "Card" },
    billing: { tax: 150 },
  }),
);
console.log(paymentReceiptGenerator({ details: { method: "CASH" } }));
console.log(
  paymentReceiptGenerator({
    details: { method: "bitcoin" },
    billing: { tax: 50 },
  }),
);

console.log(paymentReceiptGenerator({}));
console.log(paymentReceiptGenerator());
