function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid";
    }
    if (marks.length === 0) {
        return {
            finalScore: 0,
            pass: 0,
            fail: 0
        };
    }
    
    let totalMarks = 0;
    let passMarks = 0;
    let failMarks = 0;
    for (let i = 0; i < marks.length; i++) {
        let mark = marks[i];
        totalMarks += mark;

        if (mark >= 40) {
            passMarks++;
        }
        else {
            failMarks++;
        }
    }

    let averageMark = Math.round(totalMarks / marks.length);
     return {
       finalScore: averageMark,
       pass: passMarks,
       fail: failMarks,
     };
}

// let aftermath = resultReport(100);
// console.log(aftermath);