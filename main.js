// 1-masala

// let unli = ['a', 'e', 'i', 'o', 'u']
// function text(arr) {
//   let count = "";
//   for (let i = 0; i < arr.length; i++) {
//     if(!unli.includes(arr[i])){
//       count += arr[i];
//     }
//   }
//   return count;
// }
// console.log(text("Hello World"));

// 2-masala

// let words = ["flower", "flow", "flight"]
// function longestCommonPrefix(arr) {
// let prefix = arr[0];
// for (let i = 1; i < arr.length; i++) {
//   while (!arr[i].startsWith(prefix)){
//     prefix = prefix.slice(0, prefix.length - 1)
//   }
// }
// return prefix;
// }
// console.log(longestCommonPrefix(words));

// 3-masala

// let numm = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, -12, -14, -15, -17, -18, -19, -20]
// function number(num) {
//   let min = num[0];
//   for (let i = 0; i < num.length; i++) {
//     if(min > num[i]){
//       min = num[i];
//     }
//   }
//   let max = num[0];
//     for (let i = 0; i < num.length; i++) {
//     if(max < num[i]){
//       max = num[i];
//     }
//   }
//   return [min, max];
// }
// console.log(number(numm));

// 4-masala

// let texNum = "H2el5lo Wo3rld"
// function textNum(arr) {
//   let numbers = arr
//   let word = numbers.split("");
//   let filter = word.filter((item) => !isNaN(Number(item)));
// let sum = filter.reduce((acc, curr) => acc + Number(curr), 0);
//   return sum;
// }
// console.log(textNum(texNum));

// 5-masala

// function all(str) {
//   let result = []
//   for (let j = 1; j <= str.length; j++) {
//     for (let i = j - 1; i >= 0; i--) {
//       let sub = str.slice(i, j)

//       if(sub.length < str.length && isPalindrome(sub)) {
//         result.push(sub)
//       }
//     }
//   }
//   return result
// }
// function isPalindrome(s) {
//   return s === s.split("").reverse().join("");
// }
// console.log(all("ababa"));


// 6-masala

// let k = 5
// let arr = [1, 2, 3, 4, 5]
// function sum(arr, k) {
//   let result = []
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] === k) {
//         result.push([arr[i], arr[j]])
//       }
//     }
//   }
//   return result
//   }
// console.log(sum(arr, k));


// 7-masala


// let num1 = 100
// let num2 = 150
// function sum(num1, num2) {
// let result = []
// for (let i = num1 + 1; i < num2; i+=10) {
// result.push(i)
// }
// return result;
// }
// console.log(sum(num1, num2));


// 8-masala

// function num(number) {
//   let num1 = 0;
//   let num2 = 1;
//   while (num2 <= number) {
//     let summ = num1 + num2;
//     num1 = num2;
//     num2 = summ;
//   }
//   return [num1, num2];
// }
// console.log(num(10));


// 9-masala

// let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// function maxMin(numbers) {
//   let min = numbers[0];
//   for (let i = 0; i < numbers.length; i++) {
//     if(min > numbers[i]){
//       min = numbers[i];
//     }
//   }
//   let max = numbers[0];
//   for (let i = 0; i < numbers.length; i++) {
//     if(max < numbers[i]){
//       max = numbers[i];
//     }
//   }
//   return [max - min];
// }
// console.log(maxMin(num));

// 10-masala

// let matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];
// function spiralOrder(matrix) {
//   if (!matrix.length) return []

//   const result = [];
//   let top = 0;
//   let bottom = matrix.length - 1
//   let left = 0;
//   let right = matrix[0].length - 1

//   while (top <= bottom && left <= right) {
//     for (let i = left; i <= right; i++) {
//       result.push(matrix[top][i]);
//     }
//     top++
//     for (let i = top; i <= bottom; i++) {
//       result.push(matrix[i][right])
//     }
//     right--
//     if (top <= bottom) {
//       for (let i = right; i >= left; i--) {
//         result.push(matrix[bottom][i])
//       }
//       bottom--
//     }
//     if (left <= right) {
//       for (let i = bottom; i >= top; i--) {
//         result.push(matrix[i][left])
//       }
//       left++
//     }
//   }
//   return result
// }
// console.log(spiralOrder(matrix));






