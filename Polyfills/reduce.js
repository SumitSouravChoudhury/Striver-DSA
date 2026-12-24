// Array.reduce((acc, curr, i, arr) => {}, initialValue)

Array.prototype.myReduce = function (cb, initialValue) {
  if (this == null) {
    throw new TypeError("Array is null or undefined");
  }
  if (typeof cb !== "function") {
    throw new TypeError("Callback is not a function");
  }

  const arr = Object(this);
  let acc;
  let startIndex = 0;

  if (arguments.length >= 2) {
    acc = initialValue;
  } else {
    acc = arr[startIndex];
    startIndex++;
  }

  for (let i = startIndex; i < arr.length; i++) {
    if (i in arr) {
      acc = cb(acc, arr[i], i, arr);
    }
  }

  return acc;
};

const nums = [1, 2, 3, 4];

const sum = nums.myReduce((acc, num) => {
  return acc + num;
});

const mul = nums.myReduce((acc, num) => {
  return acc * num;
});

console.log(mul);
