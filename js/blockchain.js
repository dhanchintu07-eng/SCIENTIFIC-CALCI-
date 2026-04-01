// Blockchain Implementation
class Block {
  constructor(index, data, previousHash = "") {
    this.index = index;
    this.timestamp = new Date().toISOString();
    this.data = data;
    this.previousHash = previousHash;
    this.hash = this.calculateHash();
  }

  calculateHash() {
    const crypto = require('crypto');
    return btoa(this.index + this.timestamp + JSON.stringify(this.data) + this.previousHash).substring(0, 16);
  }
}

class Blockchain {
  constructor() {
    this.chain = [this.createGenesisBlock()];
  }

  createGenesisBlock() {
    return new Block(0, "Genesis Block - AgroLink Lite", "0");
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addBlock(data) {
    const newBlock = new Block(
      this.chain.length,
      data,
      this.getLatestBlock().hash
    );
    this.chain.push(newBlock);
    this.saveToLocalStorage();
    return newBlock;
  }

  getChain() {
    return this.chain;
  }

  saveToLocalStorage() {
    localStorage.setItem('agroChain', JSON.stringify(this.chain));
  }

  loadFromLocalStorage() {
    const stored = localStorage.getItem('agroChain');
    if (stored) {
      this.chain = JSON.parse(stored);
    }
  }
}

// Initialize blockchain (global)
const agroChain = new Blockchain();
agroChain.loadFromLocalStorage();
