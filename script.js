// Dữ liệu học sinh
const students = [
    {
        name: "An",

        scores: {
            Toan: { score: 7.4, evaluation: "Đ" },
            NguVan: { score: 8.9, evaluation: "Đ" },
            NgoaiNgu: { score: 8.5, evaluation: "Đ" },
            VatLy: { score: 9.0, evaluation: "Đ" },
            HoaHoc: { score: 3.9, evaluation: "KĐ" },
            SinhHoc: { score: 5.0, evaluation: "Đ" },
            LichSu: { score: 8.3, evaluation: "Đ" },
            DiaLy: { score: 9.4, evaluation: "Đ" },
            GDCD: { score: 6.6, evaluation: "Đ" }
        }
    },

    {
        name: "Binh",

        scores: {
            Toan: { score: 3.4, evaluation: "KĐ" },
            NguVan: { score: 5.9, evaluation: "Đ" },
            NgoaiNgu: { score: 5.4, evaluation: "Đ" },
            VatLy: { score: 7.4, evaluation: "Đ" },
            HoaHoc: { score: 9.3, evaluation: "Đ" },
            SinhHoc: { score: 8.6, evaluation: "Đ" },
            LichSu: { score: 5.2, evaluation: "Đ" },
            DiaLy: { score: 7.1, evaluation: "Đ" },
            GDCD: { score: 6.7, evaluation: "Đ" }
        }
    },

    {
        name: "Chi",

        scores: {
            Toan: { score: 8 },
            NguVan: { score: 8 },
            NgoaiNgu: { score: 9 },
            VatLy: { score: 8 },
            HoaHoc: { score: 7 },
            SinhHoc: { score: 8 },
            LichSu: { score: 9 },
            DiaLy: { score: 8 },
            GDCD: { score: 9 }
        }
    },

    {
        name: "Dung",

        scores: {
            Toan: { score: 6 },
            NguVan: { score: 6 },
            NgoaiNgu: { score: 7 },
            VatLy: { score: 6 },
            HoaHoc: { score: 5 },
            SinhHoc: { score: 6 },
            LichSu: { score: 7 },
            DiaLy: { score: 6 },
            GDCD: { score: 7 }
        }
    },

    {
        name: "Ha",

        scores: {
            Toan: { score: 9 },
            NguVan: { score: 9 },
            NgoaiNgu: { score: 9 },
            VatLy: { score: 8 },
            HoaHoc: { score: 9 },
            SinhHoc: { score: 8 },
            LichSu: { score: 9 },
            DiaLy: { score: 9 },
            GDCD: { score: 10 }
        }
    },

    {
        name: "Hung",

        scores: {
            Toan: { score: 5 },
            NguVan: { score: 6 },
            NgoaiNgu: { score: 5 },
            VatLy: { score: 5 },
            HoaHoc: { score: 6 },
            SinhHoc: { score: 5 },
            LichSu: { score: 6 },
            DiaLy: { score: 5 },
            GDCD: { score: 6 }
        }
    },

    {
        name: "Lan",

        scores: {
            Toan: { score: 7 },
            NguVan: { score: 8 },
            NgoaiNgu: { score: 7 },
            VatLy: { score: 7 },
            HoaHoc: { score: 8 },
            SinhHoc: { score: 7 },
            LichSu: { score: 8 },
            DiaLy: { score: 7 },
            GDCD: { score: 8 }
        }
    },

    {
        name: "Minh",

        scores: {
            Toan: { score: 9 },
            NguVan: { score: 8 },
            NgoaiNgu: { score: 9 },
            VatLy: { score: 9 },
            HoaHoc: { score: 8 },
            SinhHoc: { score: 9 },
            LichSu: { score: 8 },
            DiaLy: { score: 9 },
            GDCD: { score: 9 }
        }
    },

    {
        name: "Nam",

        scores: {
            Toan: { score: 6 },
            NguVan: { score: 7 },
            NgoaiNgu: { score: 6 },
            VatLy: { score: 7 },
            HoaHoc: { score: 6 },
            SinhHoc: { score: 7 },
            LichSu: { score: 6 },
            DiaLy: { score: 7 },
            GDCD: { score: 6 }
        }
    },

    {
        name: "Phuong",

        scores: {
            Toan: { score: 8 },
            NguVan: { score: 9 },
            NgoaiNgu: { score: 8 },
            VatLy: { score: 8 },
            HoaHoc: { score: 8 },
            SinhHoc: { score: 9 },
            LichSu: { score: 8 },
            DiaLy: { score: 9 },
            GDCD: { score: 8 }
        }
    }
];


// ============================
// TÍNH TBHK CHO TỪNG HỌC SINH
// ============================

students.forEach(student => {

    const subjects = Object.values(student.scores);

    const total = subjects.reduce((sum, subject) => {
        return sum + subject.score;
    }, 0);

    student.avg = total / subjects.length;
});


// CÂU 1: TOP 3 HỌC SINH có TBHK cao nhất

const top3 = [...students]
    .sort((a, b) => b.avg - a.avg)
    .slice(0, 3);


let top3HTML = "";

top3.forEach(student => {

    top3HTML += `
        <p>
            ${student.name}: ${student.avg.toFixed(2)}
        </p>
    `;

});

document.getElementById("top3").innerHTML = top3HTML;


// CÂU 2: HỌC SINH THẤP NHẤT

const lowest = [...students]
    .sort((a, b) => a.avg - b.avg)[0];


document.getElementById("lowest").innerHTML = `
    <p>
        ${lowest.name}: ${lowest.avg.toFixed(2)}
    </p>
`;

// CÂU 3: TBHK CỦA LỚP

const classAverage =
    students.reduce((sum, student) => {
        return sum + student.avg;
    }, 0) / students.length;


document.getElementById("class-average").innerHTML = `
    <p>
        ${classAverage.toFixed(2)}
    </p>
`;


// CÂU 4: XẾP LOẠI HỌC LỰC

let rankHTML = "";

students.forEach(student => {

    let rank;

    if (student.avg >= 8) {

        rank = "Giỏi";

    } else if (student.avg >= 6.5) {

        rank = "Khá";

    } else {

        rank = "Trung Bình";
    }


    rankHTML += `
        <p>
            ${student.name}
            - ${student.avg.toFixed(2)}
            - ${rank}
        </p>
    `;

});

document.getElementById("rank").innerHTML = rankHTML;


// ============================
// CÂU 5
// HỌC SINH TBHK >= 7
// ============================

const studentsOver7 = students.filter(student => {
    return student.avg >= 7;
});


let over7HTML = "";


studentsOver7.forEach(student => {

    over7HTML += `
        <p>${student.name}</p>
    `;

});


document.getElementById("over7").innerHTML = over7HTML;