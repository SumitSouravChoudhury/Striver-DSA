// Array.forEach((num, i, arr) =>{})

Array.prototype.myForEach = function (cb, thisArg) {
  if (this == null) {
    throw new TypeError("Array is null or undefined");
  }
  if (typeof cb !== "function") {
    throw new TypeError("Callback is not a function");
  }

  const arr = Object(this);

  for (let i = 0; i < arr.length; i++) {
    if (i in arr) {
      cb.call(thisArg, arr[i], i, arr);
    }
  }
};

const nums = [1, 2, 3];

nums.myForEach((num, i, arr) => {
  console.log(num, i);
});
