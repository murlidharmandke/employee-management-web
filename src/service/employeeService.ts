import type { ApiResponse } from "../types/apiResponse";
import type { Employee } from "../types/employee";

export const getEmployees = async (): Promise<Employee[]> => {
  const response = await fetch("/api/employees");

  if (!response.ok) {
    throw new Error(`Employees API call failed: ${response.status}`);
  }

  const result = (await response.json()) as ApiResponse<Employee[]>;
  return result.data;
};

export const createEmployee = async (
  employee: Omit<Employee, "id">,
): Promise<Employee> => {
  const response = await fetch("/api/employees", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  });

  if (!response.ok) {
    throw new Error(`Create employee API call failed: ${response.status}`);
  }

  const result = (await response.json()) as ApiResponse<Employee>;
  return result.data;
};

export const updateEmployee = async (
  id: number,
  employee: Omit<Employee, "id">,
): Promise<Employee> => {
  const response = await fetch(`/api/employees/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(employee),
  });

  if (!response.ok) {
    throw new Error(`Update employee API call failed: ${response.status}`);
  }

  const result = (await response.json()) as ApiResponse<Employee>;
  return result.data;
};

export const deleteEmployee = async (id: number): Promise<void> => {
  const response = await fetch(`/api/employees/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Delete employee API call failed: ${response.status}`);
  }
};
