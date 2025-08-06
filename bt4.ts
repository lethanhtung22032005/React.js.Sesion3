let strNumber: string = "2";
let numNumber: number = 2;

// So sánh lỏng (==): chỉ so sánh giá trị, không so sánh kiểu
console.log(strNumber == numNumber); // true vì "2" được ép kiểu thành số 2 trước khi so sánh

// So sánh chặt (===): so sánh cả giá trị và kiểu dữ liệu
console.log(strNumber === numNumber); // false vì string khác kiểu number
