// Bài 1: Tạo một mảng scores chứa các giá trị điểm của học sinh: 
// 85, 90, 78. Hãy tìm điểm số đầu tiên lớn hơn 80.
const scores = [85, 90, 78];
const scoreLargerThan80 = scores.find(scores => scores > 80);
console.log(scoreLargerThan80);

// Bài 2: Tạo một mảng ages chứa các giá trị tuổi: 
// 18, 21, 16, 25. Hãy tìm tuổi đầu tiên lớn hơn 20.
const ages = [18, 21, 16, 25];
const agesLargerThan20 = ages.find(ages => ages > 20);
console.log(agesLargerThan20);

// Bài 3: Tạo một mảng words chứa các từ: "apple", "banana", "cherry", "date". 
// Hãy tìm từ đầu tiên có độ dài lớn hơn 5 ký tự.
const words = ["apple", "banana", "cherry", "date"];
const wordsMoreThan5Characters = words.find(words => words.length > 5);
console.log(wordsMoreThan5Characters);

