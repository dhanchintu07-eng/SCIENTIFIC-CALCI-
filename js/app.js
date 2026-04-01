// Main Application Logic

function addCrop(crop, price, location) {
  const data = { crop, price, location };

  const listings = getListingsForFraudCheck();
  const fraud = detectFraud(data, listings);

  const blockData = {
    ...data,
    status: fraud.status,
    score: fraud.score,
    qrCode: generateQRCodeData(crop, price, location)
  };

  const block = agroChain.addBlock(blockData);
  console.log("Block Added:", block);

  return { block, fraud };
}

function generateQRCodeData(crop, price, location) {
  return `Crop: ${crop}\nPrice: ${price}\nLocation: ${location}`;
}

function getAllListings() {
  return agroChain.chain
    .filter(block => block.data && block.data.crop)
    .map(block => ({
      blockIndex: block.index,
      data: block.data,
      hash: block.hash,
      timestamp: block.timestamp
    }));
}

function getBlockchainData() {
  return agroChain.chain.map(block => ({
    blockNumber: block.index,
    timestamp: block.timestamp,
    data: block.data,
    hash: block.hash.substring(0, 12) + "...",
    fullHash: block.hash,
    previousHash: block.previousHash === "0" ? "Genesis" : block.previousHash.substring(0, 12) + "..."
  }));
}

function generateQR(element, text) {
  if (!element) return;
  
  // Clear previous QR if exists
  element.innerHTML = '';
  
  // Create QR code using URL - simple implementation
  const encodedText = encodeURIComponent(text);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodedText}`;
  
  const img = document.createElement('img');
  img.src = qrUrl;
  img.style.border = '2px solid #2ecc71';
  element.appendChild(img);
}
