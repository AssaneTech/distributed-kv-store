const ConsistentHash = require("./consistentHash");
const Cache = require("./cache");

class KVStore {
  constructor() {
    this.hash = new ConsistentHash();
    this.cache = new Cache();
  }

  addNode(node) {
    this.hash.addNode(node);
  }

  removeNode(node) {
    this.hash.removeNode(node);
  }

  put(key, value) {
    const node = this.hash.getNode(key);
    node.put(key, value);
    this.cache.set(key, value);
  }

  get(key) {
    const cached = this.cache.get(key);
    if (cached) return cached;

    const node = this.hash.getNode(key);

    try {
      const value = node.get(key);
      if (value) this.cache.set(key, value);
      return value;
    } catch {
      return "Node unavailable but system still running";
    }
  }
}

module.exports = KVStore;
