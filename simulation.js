const Node = require("./node");
const KVStore = require("./kvStore");

const store = new KVStore();

// Create nodes
const nodeA = new Node("NodeA");
const nodeB = new Node("NodeB");
const nodeC = new Node("NodeC");

// Join nodes
store.addNode(nodeA);
store.addNode(nodeB);
store.addNode(nodeC);

// Insert sample data
store.put("user:101", { name: "Alice" });
store.put("user:102", { name: "Bob" });
store.put("user:103", { name: "Charlie" });
store.put("user:104", { name: "Diana" });
store.put("user:105", { name: "Eve" });
store.put("user:106", { name: "Frank" });

// Read data
console.log(store.get("user:101"));
console.log(store.get("user:105"));

// Simulate node failure
nodeB.fail();

console.log("\nNodeB failed...");
console.log(store.get("user:102"));

// Remove node
store.removeNode(nodeB);
console.log("\nNodeB removed from system");
console.log(store.get("user:102"));
