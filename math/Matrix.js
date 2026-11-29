class Matrix {
  // info: statics and constructor
  static isValid(m) {
    if (!(m instanceof Matrix)) {
      console.error("[Modnimator] Passed a non-matrix, Plz pass a matrix.");
    }
    return m instanceof Matrix;
  }

  static zero(rows, columns) {
    if (
      !Number.isInteger(rows) ||
      !Number.isInteger(columns) ||
      rows <= 0 ||
      columns <= 0
    ) {
      console.error("[Modnimator] Invalid matrix dimensions.");
      return;
    }
    const result = [];
    for (let i = 0; i < rows; i++) {
      const row = [];
      for (let j = 0; j < columns; j++) {
        row.push(0);
      }
      result.push(row);
    }
    return new Matrix(...result);
  }

  static identity(size) {
    if (!Number.isInteger(size) || size <= 0) {
      console.error("[Modnimator] Identity size must be a positive integer.");
      return;
    }

    const result = [];

    for (let i = 0; i < size; i++) {
      const row = [];

      for (let j = 0; j < size; j++) {
        row.push(i === j ? 1 : 0);
      }

      result.push(row);
    }

    return new Matrix(...result);
  }

  constructor(...rows) {
    const firstLen = rows[0]?.length;

    const valid =
      rows.length > 0 &&
      firstLen > 0 &&
      rows.every((row) => row.length === firstLen);

    if (!valid) {
      throw new Error(
        "[Modnimator] Invalid matrix dimensions.\n Missed rule: either no columns or rows are empty or unequal in length",
      );
    }

    this.value = rows;
    this.rows = rows.length;
    this.columns = firstLen;
  }

  // info: operations
  isEqualSized(m) {
    return m.rows === this.rows && m.columns === this.columns;
  }

  add(m) {
    if (Matrix.isValid(m) && this.isEqualSized(m)) {
      const result = [];

      for (let i = 0; i < this.rows; i++) {
        const row = [];

        for (let j = 0; j < this.columns; j++) {
          row.push(this.value[i][j] + m.value[i][j]);
        }

        result.push(row);
      }

      return new Matrix(...result);
    }
  }

  subtract(m) {
    if (Matrix.isValid(m) && this.isEqualSized(m)) {
      const result = [];

      for (let i = 0; i < this.rows; i++) {
        const row = [];

        for (let j = 0; j < this.columns; j++) {
          row.push(this.value[i][j] - m.value[i][j]);
        }

        result.push(row);
      }

      return new Matrix(...result);
    }
  }

  multiply(m) {
    if (!Matrix.isValid(m)) return;

    if (this.columns !== m.rows) {
      console.error("[Modnimator] Incompatible matrix dimensions.");
      return;
    }

    const result = [];
    for (let i = 0; i < this.rows; i++) {
      const row = [];
      for (let j = 0; j < m.columns; j++) {
        let sum = 0;
        for (let k = 0; k < this.columns; k++) {
          sum += this.value[i][k] * m.value[k][j];
        }
        row.push(sum);
      }
      result.push(row);
    }
    return new Matrix(...result);
  }

  scalarMultiplication(s) {
    const result = [];
    for (let i = 0; i < this.rows; i++) {
      const row = [];
      for (let j = 0; j < this.columns; j++) {
        row.push(this.value[i][j] * s);
      }
      result.push(row);
    }
    return new Matrix(...result);
  }

  transpose() {
    const result = [];
    for (let i = 0; i < this.columns; i++) {
      const row = [];
      for (let j = 0; j < this.rows; j++) {
        row.push(this.value[j][i]);
      }
      result.push(row);
    }
    return new Matrix(...result);
  }

  clone() {
    return new Matrix(...this.value.map((row) => [...row]));
  }

  equals(m) {
    if (Matrix.isValid(m) && this.isEqualSized(m)) {
      for (let i = 0; i < this.rows; i++) {
        for (let j = 0; j < this.columns; j++) {
          if (this.value[i][j] !== m.value[i][j]) {
            return false;
          }
        }
      }
      return true;
    }
    return false;
  }

  trace() {
    if (!this.isSquare()) {
      console.error(
        "[Modnimator] Cannot calculate trace of a non-square matrix.",
      );
      return;
    }

    let sum = 0;

    for (let i = 0; i < this.rows; i++) {
      sum += this.value[i][i];
    }

    return sum;
  }

  isSquare() {
    return this.rows === this.columns;
  }

  determinant() {
    if (!this.isSquare()) {
      console.error("[Modnimator] Determinant requires a square matrix.");
      return;
    }

    if (this.rows === 1) {
      return this.value[0][0];
    }

    if (this.rows === 2) {
      return (
        this.value[0][0] * this.value[1][1] -
        this.value[0][1] * this.value[1][0]
      );
    }

    let result = 0;

    for (let j = 0; j < this.columns; j++) {
      const sign = (-1) ** j;
      const element = this.value[0][j];
      const minor = this.getMinor(0, j);

      result += sign * element * minor.determinant();
    }

    return result;
  }

  getMinor(row, column) {
    const result = [];

    for (let i = 0; i < this.rows; i++) {
      if (i === row) continue;

      const newRow = [];

      for (let j = 0; j < this.columns; j++) {
        if (j === column) continue;

        newRow.push(this.value[i][j]);
      }

      result.push(newRow);
    }

    return new Matrix(...result);
  }

  isInvertible() {
    if (!this.isSquare()) return false;
    return this.determinant() !== 0;
  }

  inverse() {
    if (!this.isInvertible()) {
      console.log("[Modnimator] Matrix is not invertible.");
      return;
    }
    
  }
}

export default Matrix;
