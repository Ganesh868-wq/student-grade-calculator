function calculateGrade() {
  let maths = Number(document.getElementById("maths").value);
  let physics = Number(document.getElementById("physics").value);
  let chemistry = Number(document.getElementById("chemistry").value);

  let total = maths + physics + chemistry;
  let percentage = total / 3;

  let grade;

  if (percentage >= 90) {
    grade = "A+";
  } else if (percentage >= 80) {
    grade = "A";
  } else if (percentage >= 70) {
    grade = "B";
  } else if (percentage >= 60) {
    grade = "C";
  } else {
    grade = "F";
  }

  document.getElementById("result").innerHTML =
    `Total: ${total}<br>
     Percentage: ${percentage.toFixed(2)}%<br>
     Grade: ${grade}`;
}