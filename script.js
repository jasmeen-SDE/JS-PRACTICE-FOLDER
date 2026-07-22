let data = "";

function showData() {

    let student = document.getElementsByClassName("student");

    let name = student[0].value;
    let age = student[1].value;
    let grade = student[2].value;

    data +=
        "Name: " + name + "<br>" +
        "Age: " + age + "<br>" +
        "Grade: " + grade + "<br><hr>";

    document.getElementById("result").innerHTML = data;

    // Clear input fields
    student[0].value = "";
    student[1].value = "";
    student[2].value = "";
}

document.getElementsByTagName("button")[0].addEventListener("click", showData);
















