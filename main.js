document.getElementById("calcBtn").addEventListener("click", function() {
    const c1 = parseFloat(document.getElementById("course1").value);
    const c2 = parseFloat(document.getElementById("course2").value);
    const c3 = parseFloat(document.getElementById("course3").value);

    if (isNaN(c1) || isNaN(c2) || isNaN(c3)) {
        document.getElementById("result").textContent = "Enter valid numbers!";
        return;
    }

    const gpa = (c1 + c2 + c3) / 3 / 20;
    let classification = "";

    if (gpa >= 4.4) classification = "First Class";
    else if (gpa >= 3.6) classification = "Upper Second";
    else if (gpa >= 2.8) classification = "Lower Second";
    else classification = "Pass";

    document.getElementById("result").textContent = 
        `Your GPA is ${gpa.toFixed(2)} (${classification})`;

   

});
 document.getElementById("contactForm").addEventListener('submit', function(e) {
    e.preventDefault()});