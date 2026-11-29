class Vector {
  // info: statics and constructor

  static isValid(v) {
    if (!(v instanceof Vector)) {
      console.error("[Modnimator] Passed a non-vector, Plz pass a vector.");
    }
    return v instanceof Vector;
  }

  static zero = () => new Vector(0, 0, 0);
  static one = () => new Vector(1, 1, 1);
  static up = () => new Vector(0, 1, 0);
  static forward = () => new Vector(0, 0, -1);

  constructor(i, j, k) {
    this.i = i;
    this.j = j;
    this.k = k;
  }

  // info: operations
  add(v) {
    if (Vector.isValid(v)) {
      return new Vector(this.i + v.i, this.j + v.j, this.k + v.k);
    }
  }

  subtract(v) {
    if (Vector.isValid(v)) {
      return new Vector(this.i - v.i, this.j - v.j, this.k - v.k);
    }
  }

  dot(v) {
    if (Vector.isValid(v)) {
      return this.i * v.i + this.j * v.j + this.k * v.k;
    }
  }

  cross(v) {
    if (Vector.isValid(v)) {
      return new Vector(
        this.j * v.k - this.k * v.j,
        this.k * v.i - this.i * v.k,
        this.i * v.j - this.j * v.i,
      );
    }
  }

  normal() {
    const magnitude = this.getMagnitude();
    if (magnitude === 0) {
      console.error("[Modnimator] Cannot normalize a zero vector.");
      return this;
    }

    return new Vector(
      this.i / magnitude,
      this.j / magnitude,
      this.k / magnitude,
    );
  }

  lerp(v, t) {
    if (Vector.isValid(v)) {
      return new Vector(
        this.i + (v.i - this.i) * t,
        this.j + (v.j - this.j) * t,
        this.k + (v.k - this.k) * t,
      );
    }
  }

  equals(v) {
    return (
      Vector.isValid(v) && this.i === v.i && this.j === v.j && this.k === v.k
    );
  }

  clone() {
    return new Vector(this.i, this.j, this.k);
  }

  negate() {
    return new Vector(-this.i, -this.j, -this.k);
  }

  multiply(s) {
    return new Vector(this.i * s, this.j * s, this.k * s);
  }

  divide(s) {
    if (s === 0) {
      throw new Error("[Modnimator] Cannot divide a vector by zero.");
    }

    return new Vector(this.i / s, this.j / s, this.k / s);
  }

  // info: getters

  getMagnitude() {
    return Math.sqrt(this.i ** 2 + this.j ** 2 + this.k ** 2);
  }

  getDirectionAngles() {
    const magnitude = this.getMagnitude();

    if (magnitude === 0) {
      console.error("[Modnimator] Cannot find the direction of a zero vector.");
      return { x: undefined, y: undefined, z: undefined };
    } else {
      return {
        x: Math.acos(this.i / magnitude),
        y: Math.acos(this.j / magnitude),
        z: Math.acos(this.k / magnitude),
      };
    }
  }

  getDistance(v) {
    if (Vector.isValid(v)) {
      return Math.sqrt(
        (this.i - v.i) ** 2 + (this.j - v.j) ** 2 + (this.k - v.k) ** 2,
      );
    }
  }
}

export default Vector;
