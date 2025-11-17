// Bài 1: Tạo một mảng scores chứa các giá trị điểm của học sinh: 
// 85, 90, 78. Hãy lọc ra các học sinh có điểm trên 80.
const scores = [85, 90, 78];
const scoresAbove80 = scores.filter(scores => scores > 80);
console.log(scoresAbove80);

// / Bài 2: Tạo một mảng ages chứa các giá trị tuổi: 
// 18, 21, 16, 25. Hãy lọc ra các tuổi lớn hơn hoặc bằng 18.
const ages = [18, 21, 16, 25];
const agesGreaterOrEqual18 = ages.filter(ages => ages >= 18);
console.log(agesGreaterOrEqual18);

// Bài 3: Tạo một mảng words chứa các từ: "apple", "banana", "cherry", "date". 
// Hãy lọc ra các từ có độ dài lớn hơn 5 ký tự
const words = ["apple", "banana", "cherry", "date"];
const wordsMoreThan5Characters = words.filter(words => words.length > 5);
console.log(wordsMoreThan5Characters);
