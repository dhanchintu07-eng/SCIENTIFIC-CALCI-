// Fraud Detection System
function detectFraud(data, existingListings) {
  let risk = "🟢 Verified";
  let score = 0;

  // Check for duplicate listings
  if (existingListings.some(item => 
    item.data && item.data.crop && 
    item.data.crop.toLowerCase() === data.crop.toLowerCase() &&
    item.data.location && 
    item.data.location.toLowerCase() === data.location.toLowerCase()
  )) {
    risk = "🔴 Duplicate Listing";
    score += 50;
  }

  // Check for unrealistic prices
  const price = parseInt(data.price);
  if (price < 5) {
    risk = "🔴 Suspicious Price";
    score += 40;
  }

  if (price > 100000) {
    risk = "🔴 Unrealistic Price";
    score += 30;
  }

  // Check for empty fields
  if (!data.crop || !data.price || !data.location) {
    risk = "🔴 Incomplete Data";
    score += 25;
  }

  return {
    status: risk,
    score: score,
    safe: score === 0
  };
}

function getListingsForFraudCheck() {
  return agroChain.chain.filter(block => block.data && block.data.crop);
}
