import { log } from "../shared/utils/log.js";

export class Shape {
  area() {
    throw new Error("Not implemented");
  }
}

export class Square extends Shape {
  constructor(size) {
    super();
    this.size = size;
  }
  area() {
    return this.size * this.size;
  }
}

const s = new Square(4);
log("ch07", "square area:", s.area());
