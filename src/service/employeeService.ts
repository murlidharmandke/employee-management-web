import type { ApiResponse } from "../types/apiResponse";
import type { Employee } from "../types/employee";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";
const EMPLOYEE_API_URL = `${API_BASE_URL}/api/employees`;

export const getEmployees = async (): Promise<Employee[]> => {
  const response = await fetch(EMPLOYEE_API_URL);

  if (!response.ok) {
    throw new Error(`Employees API call failed: ${response.status}`);
  }

  const result = (await response.json()) as ApiResponse<Employee[]>;
  return result.data;
};

export const createEmployee = async (
  employee: Omit<Employee, "id">,
): Promise<Employee> => {
  const response = await fetch(EMPLOYEE_API_URL, {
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
  const response = await fetch(`${EMPLOYEE_API_URL}/${id}`, {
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
  const response = await fetch(`${EMPLOYEE_API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Delete employee API call failed: ${response.status}`);
  }
};
