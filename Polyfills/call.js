const person = {
  name: "Sumit",
  age: 24,
};

const getDetails = function (city, country) {
  console.log(
    this.name +
      " " +
      "of age " +
      this.age +
      " " +
      "lives in" +
      " " +
      city +
      ", " +
      country,
  );
};

Function.prototype.myCall = function (context, ...args) {
  if (typeof this !== "function") {
    throw new TypeError("Not a function");
  }

  context = Object(context) || globalThis;

  const key = Symbol("fn");
  context[key] = this;

  const result = context[key](...args);
  delete context[key];

  return result;
};

getDetails.myCall(person, "Delhi", "India");
