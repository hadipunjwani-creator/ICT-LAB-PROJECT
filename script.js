let students = [
  {id: "38100", name: "M.MAHBEER", cls:"ASRM"},
  {id: "38101", name: "PARIHAAN", cls: "ASRM"},
  {id: "38102", name: "AMMAR", cls: "ASRM"},
  {id: "38103", name: "FAISAL KARIM", cls: "ASRM"},
  {id: "38104", name: "HAMZA", cls: "ASRM"},
  {id: "38105", name: "MASOOMA", cls: "ASRM"},
  {id: "38106", name: "CHAUDRY", cls: "ASRM"},
  {id: "38107", name: "ARSHIYA", cls:"ASRM"},
  {id: "38108", name: "HADI", cls: "ASRM"},
  {id: "38109", name: "LUBABA", cls: "ASRM"},
  {id: "38110", name: "SARAH", cls: "ASRM"}
];

let presentList = [];

function findStudent(id) {
  for (let i = 0; i < students.length; i++) {
    if (students[i].id == id) {
      return students[i];
    }
  }
  return null;
}

function isPresent(id) {
  for (let i = 0; i < presentList.length; i++) {
    if (presentList[i] == id) {
      return true;
    }
  }
  return false;
}

function markAttendance() {
  let id = document.getElementById("studentId").value;
  let message = document.getElementById("message");

  if (id == "") {
    message.innerHTML = "Please enter a Student ID";
    message.style.color = "orange";
  } else if (findStudent(id) == null) {
    message.innerHTML = "No student found with ID " + id;
    message.style.color = "red";
  } else if (isPresent(id)) {
    message.innerHTML = findStudent(id).name + " is already marked present";
    message.style.color = "orange";
  } else {
    presentList.push(id);
    message.innerHTML = findStudent(id).name + " marked present";
    message.style.color = "green";
    document.getElementById("studentId").value = "";
    showData();
  }
}

function addStudent() {
  let id = document.getElementById("newId").value;
  let name = document.getElementById("newName").value;
  let cls = document.getElementById("newClass").value;
  let message = document.getElementById("addMessage");

  if (id == "" || name == "" || cls == "") {
    message.innerHTML = "Please fill all fields";
    message.style.color = "orange";
  } else if (findStudent(id) != null) {
    message.innerHTML = "This ID already exists";
    message.style.color = "red";
  } else {
    students.push({id: id, name: name, cls: cls});
    message.innerHTML = name + " added";
    message.style.color = "green";
    document.getElementById("newId").value = "";
    document.getElementById("newName").value = "";
    document.getElementById("newClass").value = "";
    showData();
  }
}

function deleteStudent(id) {
  let newStudents = [];
  for (let i = 0; i < students.length; i++) {
    if (students[i].id != id) {
      newStudents.push(students[i]);
    }
  }
  students = newStudents;

  let newPresent = [];
  for (let i = 0; i < presentList.length; i++) {
    if (presentList[i] != id) {
      newPresent.push(presentList[i]);
    }
  }
  presentList = newPresent;

  showData();
}

function resetAttendance() {
  presentList = [];
  document.getElementById("message").innerHTML = "";
  showData();
}

function showData() {
  let attendanceRows = "<tr><th>ID</th><th>Name</th><th>Class</th><th>Status</th></tr>";
  let studentRows = "<tr><th>ID</th><th>Name</th><th>Class</th><th>Action</th></tr>";

  for (let i = 0; i < students.length; i++) {
    let s = students[i];

    if (isPresent(s.id)) {
      attendanceRows = attendanceRows + "<tr><td>" + s.id + "</td><td>" + s.name + "</td><td>" + s.cls + "</td><td class='present'>Present</td></tr>";
    } else {
      attendanceRows = attendanceRows + "<tr><td>" + s.id + "</td><td>" + s.name + "</td><td>" + s.cls + "</td><td class='absent'>Absent</td></tr>";
    }

    studentRows = studentRows + "<tr><td>" + s.id + "</td><td>" + s.name + "</td><td>" + s.cls + "</td><td><button class='red' onclick=\"deleteStudent('" + s.id + "')\">Delete</button></td></tr>";
  }

  document.getElementById("attendanceTable").innerHTML = attendanceRows;
  document.getElementById("studentTable").innerHTML = studentRows;

  document.getElementById("total").innerHTML = students.length;
  document.getElementById("present").innerHTML = presentList.length;
  document.getElementById("absent").innerHTML = students.length - presentList.length;
}

showData();