// Bài 1: Tạo một mảng scores chứa các giá trị điểm của học sinh: 
// 85, 90, 78. Hãy kiểm tra xem có điểm số nào lớn hơn 80 hay không.
const scores = [85, 90, 78];
const scoresLargerThan80 = scores.some(scores => scores > 80);
console.log(scoresLargerThan80);

// Bài 2: Tạo một mảng ages chứa các giá trị tuổi: 18, 21, 16, 25. 
// Hãy kiểm tra xem có tuổi nào dưới 18 hay không.
const ages = [18, 21, 16, 25];
const agesLessThan18 = ages.some(ages => ages < 18);
console.log(agesLessThan18);

// Bài 3: Tạo một mảng words chứa các từ: "apple", "banana", "cherry", "date". 
// Hãy kiểm tra xem có từ nào có độ dài lớn hơn 5 ký tự hay không.
const words = ["apple", "banana", "cherry", "date"];
const wordsMoreThan5Characters = words.some(words => words.length > 5);
console.log(wordsMoreThan5Characters);
