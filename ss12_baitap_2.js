// // // // //Bài 1:
let c = Number(prompt("Nhập độ C: "));
let f = c * 1.8 + 32;
alert("Độ f là : " + f.toFixed(1));

// // // // //Bài 2:
let meters = Number(prompt("Nhập mét: "));
let feet = meters * 3.2808;
alert(meters + " mét = " + feet.toFixed(1) + " feet");

// // // // //Bài 3 :
let a3 = Number(prompt("Nhập cạnh hình vuông : "));
if (a3 > 0) {
let s3 = a3 * a3;

    alert(" Diện tích là : " + s3);

} else {
    alert("Nhập lại cạnh hình vuông với giá trị lớn hơn 0")

}

// // // // //Bài 4:

let a4 = Number(prompt("Nhập cạnh a hình chữ nhật muốn tính diện tích: "));
let b4 = Number(prompt("Nhập cạnh b hình chữ nhật muốn tính diện tích:  "));
if (Number.isNaN(a4) || Number.isNaN(b4) || Number <= 0) { alert("Nhập lại! Cạnh a và b phải là số lớn hơn 0")

} else { let s4 = a4 * b4;
    alert("Diện tích hình chữ nhật là: " + s4);

}

// // // //Bài 5 :
let a5 = Number(prompt("Nhập cạnh a của tam giác: "));
let b5 = Number(prompt("Nhập cạnh b của tam giac: "));
if (Number.isNaN(a5) || Number.isNaN(b5) || Number <= 0) {alert("Nhập lại! Cạnh a và b phải là số lớn hơn 0")

} else { let s5 = a5 * b5 / 2;
    alert("Diện tích tam giác vuông là: " + s5);

}

// // //Bài 6 :
let a6 = Number(prompt("Nhập số a: "));
let b6 = Number(prompt("Nhập số b: "));
if (a6 === 0 && b6 === 0) {
    alert("Phương trình vô số nghiệm");

} else if (a6 === 0 && b6 !== 0) {
    alert("Phương trình vô nghiệm")

}
else {
    let x6 = -b6 / a6;
    alert("Phương trình có 1 nghiệm x= " + x6.toFixed(1));
}

// //Bài 7 :
let a7 = Number(prompt("Nhập a: "));
let b7 = Number(prompt("Nhập b: "));
let c7 = Number(prompt("Nhập c: "));

if (a7 === 0) {
    if (b7 === 0 && c7 === 0) {
        alert("Phương trình có vô số nghiệm");
    } else if (b7 === 0 && c7 !== 0) {
        alert("Phương trình vô nghiệm");
    } else {
        let x7 = -c7 / b7;
        alert("Phương trình có một nghiệm x = " + x7);
    }
} else {
    let delta = b7 * b7 - 4 * a7 * c7;

    if (delta < 0) {
        alert("Phương trình vô nghiệm");
    } else if (delta === 0) {
        let x7 = -b7 / (2 * a7);
        alert("Phương trình có nghiệm kép x1 = x2 = " + x7);
    } else {
        let x71 = (-b7 + Math.sqrt(delta)) / (2 * a7);
        let x72 = (-b7 - Math.sqrt(delta)) / (2 * a7);
        alert("Phương trình có 2 nghiệm phân biệt x1 = " + x71 + " và x2 = " + x72);
    }
}

//Bài 8:
let age = Number(prompt("Nhập vào 1 số: "));
if (!Number.isInteger(age)) {
    alert("Tuổi phải là số nguyên")

} else if (age <= 0) {
    alert("Tuổi phải lớn hơn 0")

} else if (age > 120) {
    alert("Tuổi phải nhỏ hơn 120")

} else {
    alert(age + " Là tuổi của 1 người ")

}
