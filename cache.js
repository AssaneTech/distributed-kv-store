class Cache {
  constructor(limit = 5, ttl = 5000) {
    this.limit = limit;
    this.ttl = ttl;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return null;

    const { value, expiry } = this.cache.get(key);

    if (Date.now() > expiry) {
      this.cache.delete(key);
      return null;
    }

    this.cache.delete(key);
    this.cache.set(key, { value, expiry });
    return value;
  }

  set(key, value) {
    if (this.cache.size >= this.limit) {
      const oldest = this.cache.keys().next().value;
      this.cache.delete(oldest);
    }

    this.cache.set(key, {
      value,
      expiry: Date.now() + this.ttl
    });
  }
}

module.exports = Cache;
