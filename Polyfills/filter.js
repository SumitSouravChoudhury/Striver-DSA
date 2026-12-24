// Array.filter((num, i, arr) => {})

Array.prototype.myFilter = function (cb, thisArg) {
  if (this == null) {
    throw new TypeError("Array is null or undefined");
  }
  if (typeof cb !== "function") {
    throw new TypeError("Callback is not a function");
  }

  const arr = Object(this);
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (i in arr) {
      if (cb.call(thisArg, arr[i], i, arr)) {
        result.push(arr[i]);
      }
    }
  }

  return result;
};

const nums = [1, 2, 3, 4, 7, 2, 4, 5];

const isGreater = nums.myFilter((num) => {
  return num > 2;
});

console.log(isGreater);
