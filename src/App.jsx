import {useState} from "react";

function App() {
  const [id, setId] = useState("");
  const [employees, setEmployees] = useState([]);
  const [employeName, setEmployeName] = useState("");
  const[employeRole, setEmployeRole] = useState("");
  const[employeEmail, setEmployeEmail] = useState("");
  const[address, setAddress] = useState("");


const saveEmployee = () => {
    //  console.log("Button Clicked");

      const employee = {
        employeName,
        employeRole,
        employeEmail,
        address
    };

    // console.log(employee);

    fetch("http://localhost:8083/api/employe",{
      method: "POST",
      headers: {
        "Content-Type" : "application/json"
      },
      body:JSON.stringify(employee)
    })

    .then((response) => {
    console.log(response);
     getAllEmployees();
     clearForm();
})
.catch((error) => {
    console.log(error);
});

}



const deleteEmployee = (id) => {

   fetch("http://localhost:8083/api/employe/" + id, {
    method: "DELETE"
  })
  .then((response) => {
    console.log(response);
     getAllEmployees();
     
  })
  .catch((error) => {
    console.log(error);
  });

}

const updateEmployee = () => {
    //  console.log("Button Clicked");

      const employee = {
        employeName,
        employeRole,
        employeEmail,
        address
    };

    // console.log(employee);

    fetch("http://localhost:8083/api/employe/" + id ,{
      method: "PUT",
      headers: {
        "Content-Type" : "application/json"
      },
      body:JSON.stringify(employee)
    })

    .then((response) => {
    console.log(response);
     getAllEmployees();
     clearForm();
})
.catch((error) => {
    console.log(error);
});

}








const getAllEmployees = () => {

  fetch("http://localhost:8083/api/employe")
    .then((response) => response.json())
    .then((data) => {
      setEmployees(data);
    })
    .catch((error) => {
      console.log(error);
    });

}

const editEmployee = (employee) => {

  setId(employee.id);
  setEmployeName(employee.employeName);
  setEmployeRole(employee.employeRole);
  setEmployeEmail(employee.employeEmail);
  setAddress(employee.address);

}

const clearForm = () => {

  setId("");
  setEmployeName("");
  setEmployeRole("");
  setEmployeEmail("");
  setAddress("");

}



  return (
   <>
   <h2>Employee Form</h2>
 

  <input type="text" 
  placeholder="Enter Employee Name" 
  value={employeName}
  onChange={(e) => setEmployeName(e.target.value)}
  /> 
<br /><br />



   <input type="text" placeholder="Enter Employee Role"
   value={employeRole}
  onChange={(e) => setEmployeRole(e.target.value)}
   /> 
  <br /><br />

    <input type="email" placeholder="Enter Employee Email"
    value={employeEmail}
  onChange={(e) => setEmployeEmail(e.target.value)}
    /> 
    <br /><br />

     <input type="Address" placeholder="Enter Employee Address"
     value={address}
  onChange={(e) => setAddress(e.target.value)}
     
     />   
     <br /><br />

    
 
    <button onClick={saveEmployee}
     style={{
    backgroundColor: "Blue",
    color: "white",
    border: "none",
    padding: "5px 10px",
    marginRight: "10px",
    cursor: "pointer"
  }}
    
    >Save Data</button>
    
  
    <button onClick={getAllEmployees} 
    style={{
    backgroundColor: "Orange",
    color: "white",
    border: "none",
    padding: "5px 10px",
    marginRight: "10px",
    cursor: "pointer"
  }}
    
    >Get All Employees</button>
     <button onClick={updateEmployee}
     style={{
    backgroundColor: "blue",
    color: "white",
    border: "none",
    padding: "5px 10px",
    marginRight: "10px",
    cursor: "pointer"
  }}
     
     >Update Employe</button>



<hr />

<h2>Employee List</h2>

<table border="1">
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Role</th>
      <th>Email</th>
      <th>Address</th>
       <th>Edit</th>
        <th>Delete</th>

    </tr>
  </thead>

  <tbody>

    {employees.map((employee) => (

      <tr key={employee.id}>
        <td>{employee.id}</td>
        <td>{employee.employeName}</td>
        <td>{employee.employeRole}</td>
        <td>{employee.employeEmail}</td>
        <td>{employee.address}</td>


        <td>

<button onClick={() => editEmployee(employee)}
    style={{
    backgroundColor: "green",
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer"
  }}
  
  >
Edit
</button>

</td>

<td>
  <button onClick={() => deleteEmployee(employee.id)}
     style={{
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer"
  }}
    >
    Delete
  </button>
</td>

      </tr>

    ))}

  </tbody>

</table>


   </>
  )
}

export default App
