import { useEffect, useState } from "react";
import {
  deleteEmployee,
  getEmployees,
} from "./service/employeeService";
import type { Employee } from "./types/employee";
import "./App.css";
import EmployeeForm from "./components/EmployeeForm";

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [error, setError] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee>();

  const handleDelete = async (id: number) => {
    try {
      await deleteEmployee(id);
      setEmployees((currentEmployees) =>
        currentEmployees.filter((employee) => employee.id !== id),
      );
      if (editingEmployee?.id === id) {
        setEditingEmployee(undefined);
        setIsFormOpen(false);
      }
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Unable to delete employee",
      );
    }
  };

  useEffect(() => {
    getEmployees()
      .then(setEmployees)
      .catch((reason: unknown) => {
        setError(
          reason instanceof Error
            ? reason.message
            : "Unable to fetch employees",
        );
      });
  }, []);

  return (
    <main>
      <div className="main">
        <h1>Employees</h1>
        {error && <p>{error}</p>}
        <div className="tableForm">
          <table border={1}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.salary}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingEmployee(employee);
                        setIsFormOpen(true);
                      }}
                    >
                      Edit
                    </button>
                    <button type="button" onClick={() => handleDelete(employee.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="form">
            {!isFormOpen && (
              <button type="button" onClick={() => setIsFormOpen(true)}>
                Add Employee
              </button>
            )}
            {isFormOpen && (
              <EmployeeForm
                key={editingEmployee?.id ?? "new"}
                initialEmployee={editingEmployee}
                onEmployeeCreated={(employee) => {
                  setEmployees((currentEmployees) => [
                    ...currentEmployees,
                    employee,
                  ]);
                  setIsFormOpen(false);
                }}
                onEmployeeUpdated={(employee) => {
                  setEmployees((currentEmployees) =>
                    currentEmployees.map((currentEmployee) =>
                      currentEmployee.id === employee.id
                        ? employee
                        : currentEmployee,
                    ),
                  );
                  setEditingEmployee(undefined);
                  setIsFormOpen(false);
                }}
                onCancel={() => {
                  setEditingEmployee(undefined);
                  setIsFormOpen(false);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
