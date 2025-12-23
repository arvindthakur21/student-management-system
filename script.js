let students = [];

function addStudent() {
    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const marks = document.getElementById("marks").value;

    if (name === "" || roll === "" || marks === "") {
        alert("Please fill all fields");
        return;
    }

    const result = marks >= 40 ? "Pass" : "Fail";

    const student = {
        name: name,
        roll: roll,
        marks: marks,
        result: result
    };

    students.push(student);
    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("marks").value = "";
}

function displayStudents() {
    let table = "";

    students.forEach((student, index) => {
        table += `
            <tr>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.marks}</td>
                <td>${student.result}</td>
                <td>
                    <button onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("studentTable").innerHTML = table;
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}
