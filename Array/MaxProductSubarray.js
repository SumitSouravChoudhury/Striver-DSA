const nums = [1, 2, -3, 0, -4, -5];

const maxProduct = (nums) => {
  let res = Math.max(...nums);
  let currMax = 1,
    currMin = 1;

  for (let num of nums) {
    let temp = currMax * num;
    currMax = Math.max(temp, currMin * num, num);
    currMin = Math.min(temp, currMin * num, num);

    res = Math.max(res, currMax);
  }

  return res;
};

console.group(maxProduct(arr));
