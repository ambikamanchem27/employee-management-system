import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [empId, setEmpId] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [salary, setSalary] = useState("");
  const [joiningDate, setJoiningDate] = useState("");

  const [search, setSearch] = useState("");

  const [editIndex, setEditIndex] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [employees, setEmployees] = useState([]);

  useEffect(() => {

    const storedEmployees =
      JSON.parse(localStorage.getItem("employees"));

    if (storedEmployees) {
      setEmployees(storedEmployees);
    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );

  }, [employees]);

  const addEmployee = () => {

    if (
      name === "" ||
      email === "" ||
      empId === "" ||
      phone === "" ||
      department === "" ||
      designation === "" ||
      salary === "" ||
      joiningDate === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    if (!email.includes("@")) {
      alert("Invalid Email");
      return;
    }

    if (isNaN(salary)) {
      alert("Salary must be numeric");
      return;
    }

    const newEmployee = {
      id: empId,
      name: name,
      email: email,
      phone: phone,
      department: department,
      designation: designation,
      salary: salary,
      joiningDate: joiningDate
    };

    if (isEditing) {

      const updatedEmployees = [...employees];

      updatedEmployees[editIndex] = newEmployee;

      setEmployees(updatedEmployees);

      setIsEditing(false);

      setEditIndex(null);

    } else {

      setEmployees([...employees, newEmployee]);

    }

    setName("");
    setEmail("");
    setEmpId("");
    setPhone("");
    setDepartment("");
    setDesignation("");
    setSalary("");
    setJoiningDate("");

  };

  const deleteEmployee = (index) => {

    const confirmDelete =
      window.confirm("Are you sure?");

    if (!confirmDelete) return;

    const updatedEmployees = employees.filter(
      (emp, i) => i !== index
    );

    setEmployees(updatedEmployees);

  };

  const editEmployee = (index) => {

    const employee = employees[index];

    setEmpId(employee.id);
    setName(employee.name);
    setEmail(employee.email);
    setPhone(employee.phone);
    setDepartment(employee.department);
    setDesignation(employee.designation);
    setSalary(employee.salary);
    setJoiningDate(employee.joiningDate);

    setEditIndex(index);

    setIsEditing(true);

  };

  return (

    <div className="App">

      <div className="container">

        <h1>Employee Management System</h1>

        <input
          type="text"
          placeholder="Employee ID"
          value={empId}
          onChange={(e) => setEmpId(e.target.value)}
        />

        <input
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <input
          type="text"
          placeholder="Designation"
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
        />

        <input
          type="text"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <input
          type="date"
          value={joiningDate}
          onChange={(e) => setJoiningDate(e.target.value)}
        />

        <button onClick={addEmployee}>
          {isEditing ? "Update Employee" : "Add Employee"}
        </button>

        <h2>Employee List</h2>

        <p className="count">
          Total Employees: {employees.length}
        </p>

        <input
          type="text"
          placeholder="Search Employee"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {

          employees

          .filter((emp) =>
            emp.name.toLowerCase().includes(search.toLowerCase())
          )

          .map((emp, index) => (

            <div className="employee-card" key={index}>

              <div>

                <h3>{emp.name}</h3>

                <p>ID: {emp.id}</p>

                <p>Email: {emp.email}</p>

                <p>Phone: {emp.phone}</p>

                <p>Department: {emp.department}</p>

                <p>Designation: {emp.designation}</p>

                <p>Salary: ₹{emp.salary}</p>

                <p>Date of Joining: {emp.joiningDate}</p>

              </div>

              <div>

                <button
                  onClick={() => editEmployee(index)}
                  style={{
                    marginRight: "10px",
                    backgroundColor: "orange"
                  }}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteEmployee(index)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  );
}

export default App;