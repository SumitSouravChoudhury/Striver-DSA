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

Function.prototype.myApply = function (context, args) {
  if (typeof this !== "function") {
    throw new TypeError("Not a function");
  }
  if (Object(args) !== args) {
    throw new TypeError("Second argument must be an Array");
  }

  if (args) context = Object(context) || globalThis;

  const key = Symbol("fn");
  context[key] = this;

  const result = context[key](...args);
  delete context[key];

  return result;
};

getDetails.myApply(person, ["Delhi", "India"]);
