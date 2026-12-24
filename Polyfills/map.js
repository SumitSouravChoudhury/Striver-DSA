// Array.map((num, i, arr) =>{})

Array.prototype.myMap = function (cb, thisArg) {
  if (this == null) {
    throw new TypeError("Array is null or undefined");
  }
  if (typeof cb !== "function") {
    throw new TypeError("Callback is not a function");
  }

  const arr = Object(this);
  const result = new Array(arr.length);

  for (let i = 0; i < arr.length; i++) {
    if (i in arr) {
      result[i] = cb.call(thisArg, arr[i], i, arr);
    }
  }

  return result;
};

const nums = [1, 2, 3];

const mul = nums.myMap((num, i, arr) => {
  return num * 3;
});

console.log(mul);
