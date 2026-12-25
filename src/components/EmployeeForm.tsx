import { useEffect, useState, type FormEvent } from "react";
import {
  createEmployee,
  updateEmployee,
} from "../service/employeeService";
import type { Employee } from "../types/employee";

type EmployeeFormProps = {
  initialEmployee?: Employee;
  onEmployeeCreated?: (employee: Employee) => void;
  onEmployeeUpdated?: (employee: Employee) => void;
  onCancel: () => void;
};

const initialForm = {
  name: "",
  email: "",
  salary: "",
};

function EmployeeForm({
  initialEmployee,
  onEmployeeCreated,
  onEmployeeUpdated,
  onCancel,
}: EmployeeFormProps) {
  const [employeeForm, setEmployeeForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setEmployeeForm(
      initialEmployee
        ? {
            name: initialEmployee.name,
            email: initialEmployee.email,
            salary: String(initialEmployee.salary),
          }
        : initialForm,
    );
  }, [initialEmployee]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const employeeData = {
        name: employeeForm.name,
        email: employeeForm.email,
        salary: Number(employeeForm.salary),
      };

      if (initialEmployee) {
        const employee = await updateEmployee(initialEmployee.id, employeeData);
        onEmployeeUpdated?.(employee);
      } else {
        const employee = await createEmployee(employeeData);
        onEmployeeCreated?.(employee);
      }
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Unable to create employee",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        name="name"
        placeholder="Enter name"
        value={employeeForm.name}
        onChange={(event) =>
          setEmployeeForm((form) => ({ ...form, name: event.target.value }))
        }
        required
      />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="Enter email"
        value={employeeForm.email}
        onChange={(event) =>
          setEmployeeForm((form) => ({ ...form, email: event.target.value }))
        }
        required
      />

      <label htmlFor="salary">Salary</label>
      <input
        id="salary"
        name="salary"
        type="number"
        min="0"
        step="0.01"
        placeholder="Enter salary"
        value={employeeForm.salary}
        onChange={(event) =>
          setEmployeeForm((form) => ({ ...form, salary: event.target.value }))
        }
        required
      />

      {error && <p className="form-error">{error}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting
          ? "Submitting..."
          : initialEmployee
            ? "Update Employee"
            : "Submit"}
      </button>
      <button type="button" onClick={onCancel} disabled={isSubmitting}>
        Cancel
      </button>
    </form>
  );
}

export default EmployeeForm;
