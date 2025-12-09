//// 1-masala
// function upperCaseKeys(obj: Record<string, any>): Record<string, any> {
//     const result: Record<string, any> = {};
//     for (const key in obj) {
//         if (obj.hasOwnProperty(key)) {
//             result[key.toUpperCase()] = obj[key];
//         }
//     }
//     return result;
// }
// const data = { name: "Ali", age: 25, country: "Uzbekistan" };
// const upperCasedData = upperCaseKeys(data);
// console.log(upperCasedData);
// //2-masal
// function fizzBuzz(n: number): string[] {
//     const result: string[] = [];
//     for (let i = 1; i <= n; i++) {
//         if (i % 3 === 0 && i % 5 === 0) {
//             result.push("FizzBuzz");
//         } else if (i % 3 === 0) {
//             result.push("Fizz");
//         } else if (i % 5 === 0) {
//             result.push("Buzz");
//         } else {
//             result.push(i.toString());
//         }
//     }
//     return result;
// }
// console.log(fizzBuzz(15));
// //3-masala
// function getPermutations(str: string): string[] {
//     const results: string[] = [];
//     const p = (c: string, r: string) => {
//         if (r.length === 0) {
//             results.push(c);
//         } else {
//             for (let i = 0; i < r.length; i++) {
//                 const nextc = c + r[i];
//                 const nextr = r.slice(0, i) + r.slice(i + 1);
//                p(nextc, nextr);
//             }
//         }
//     };
//    p("", str);
//     return results;
// }
// console.log(getPermutations("abc"));
//6-masala
// function compressString(str: string): string {
//     let compressed = '';
//     let count = 1;
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === str[i + 1]) {
//             count++;
//         } else {
//             compressed += str[i];
//             if (count > 1) {
//                 compressed += count;
//             }
//             count = 1;
//         }
//     }
//     return compressed;
// }
// console.log(compressString("aaabbbccccdd")); 
// console.log(compressString("hhhello"));     
// console.log(compressString("aabcccccaaa")); 
//8-masala
function groupAnagrams(words) {
    var anagramMap = {};
    for (var _i = 0, words_1 = words; _i < words_1.length; _i++) {
        var word = words_1[_i];
        // Harflarni tartiblash va stringga aylantirish
        var sortedWord = word.split('').sort().join('');
        // Harflar bo'yicha guruhlash
        if (!anagramMap[sortedWord]) {
            anagramMap[sortedWord] = [];
        }
        anagramMap[sortedWord].push(word);
    }
    // Natijani arrayga aylantirish
    return Object.values(anagramMap);
}
// Misol
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
