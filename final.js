function totalFine(fare) {
  // Input validation
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }

  const charge = fare * 0.2;
  const serviceCharge = 30;
  const total = fare + charge + serviceCharge;
  return total;
}

// const result = totalFine(0);
// console.log(result);

function onlyCharacter(str) {
    // You have to write your code here
    if (typeof str !== "string") {
        return "Invalid";
    }

    return str.split(' ').join('').toUpperCase();
}

// let result = onlyCharacter("t r ue");
// console.log(result);

function bestTeam(player1, player2) {
    // You have to write your code here
    if (typeof player1 !== "object" || typeof player2 !== "object" || player1 === null || player2 === null
    ) {
        return "Invalid";
    }

    const total1 = player1.foul + player1.cardY + player1.cardR;
    const total2 = player2.foul + player2.cardY + player2.cardR;

    if (total1 < total2) {
        return player1.name;
    }
    else if (total2 < total1) {
        return player2.name;
    }
    else {
        return "Tie";
    }
}

// const resut = bestTeam(
//   { name: "Germany", foul: 12, cardY: 0, cardR: 0 },
//   { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }
// );
//     console.log(resut);

function isSame(arr1, arr2) {
    // You have to write your code here
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid"
    }

    if (arr1.length !== arr2.length) {
        return false;
    }

    for (let i = 0; i < arr1.length; i++){
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    return true
}

// let result = isSame([1, 2, 3], [1, 2, "disum disum"]);
// console.log(result);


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
