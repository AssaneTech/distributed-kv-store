const crypto = require("crypto");

class ConsistentHash {
  constructor() {
    this.ring = new Map();
    this.nodes = [];
  }

  hash(key) {
    return crypto.createHash("md5").update(key).digest("hex");
  }

  addNode(node) {
    const hash = this.hash(node.id);
    this.ring.set(hash, node);
    this.nodes.push(hash);
    this.nodes.sort();
  }

  removeNode(node) {
    const hash = this.hash(node.id);
    this.ring.delete(hash);
    this.nodes = this.nodes.filter(h => h !== hash);
  }

  getNode(key) {
    if (this.nodes.length === 0) return null;

    const hash = this.hash(key);

    for (let nodeHash of this.nodes) {
      if (hash <= nodeHash) return this.ring.get(nodeHash);
    }

    return this.ring.get(this.nodes[0]);
  }
}

module.exports = ConsistentHash;
