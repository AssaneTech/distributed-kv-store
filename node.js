class Node {
  constructor(id) {
    this.id = id;
    this.data = new Map();
    this.active = true;
  }

  put(key, value) {
    if (!this.active) throw new Error("Node down");
    this.data.set(key, value);
  }

  get(key) {
    if (!this.active) throw new Error("Node down");
    return this.data.get(key);
  }

  fail() {
    this.active = false;
  }

  recover() {
    this.active = true;
  }
}

module.exports = Node;
