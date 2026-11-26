// ==================== DỮ LIỆU ====================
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
            GDCD: { score: 6.6, evaluation: "Đ" },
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
            GDCD: { score: 6.7, evaluation: "Đ" },
        }
    }

    // Thêm các học sinh còn lại của đề vào đây
];


// ==================== TÍNH ĐIỂM TBHK ====================

students.forEach(student => {
    // Lấy danh sách các môn
    const subjects = Object.values(student.scores);

    // Cộng tất cả điểm
    const total = subjects.reduce((sum, subject) => {
        return sum + subject.score;
    }, 0);

    // Tính điểm trung bình
    student.avg = total / subjects.length;
});

// ==================== CÂU 1 ====================
// 3 học sinh có TBHK cao nhất

const top3 = [...students]
    .sort((a, b) => b.avg - a.avg)
    .slice(0, 3);

console.log("1. Top 3 học sinh:");

top3.forEach(student => {
    console.log(student.name, student.avg.toFixed(2));
});


// ==================== CÂU 2 ====================
// Học sinh có TBHK thấp nhất

const lowest = [...students]
    .sort((a, b) => a.avg - b.avg)[0];

console.log(
    "2. Học sinh thấp nhất:",
    lowest.name,
    lowest.avg.toFixed(2)
);


// ==================== CÂU 3 ====================
// Điểm trung bình HK của cả lớp

const classAvg =
    students.reduce((sum, student) => {
        return sum + student.avg;
    }, 0) / students.length;

console.log(
    "3. Điểm trung bình cả lớp:",
    classAvg.toFixed(2)
);


// ==================== CÂU 4 ====================
// Xếp loại học lực

console.log("4. Xếp loại học lực:");

students.forEach(student => {

    let rank;

    if (student.avg >= 8) {
        rank = "Giỏi";
    }
    else if (student.avg >= 6.5) {
        rank = "Khá";
    }
    else {
        rank = "Trung Bình";
    }

    console.log(
        student.name,
        "-",
        student.avg.toFixed(2),
        "-",
        rank
    );
});


// ==================== CÂU 5 ====================
// Lọc học sinh có TBHK >= 7

const studentsOver7 = students
    .filter(student => student.avg >= 7)
    .map(student => student.name);

console.log(
    "5. Học sinh có TBHK >= 7:",
    studentsOver7
);