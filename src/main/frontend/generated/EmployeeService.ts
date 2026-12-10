import { EndpointRequestInit as EndpointRequestInit_1 } from "@vaadin/hilla-frontend";
import type Employee_1 from "./com/example/vaadin_hilla/employee/Employee.js";
import client_1 from "./connect-client.default.js";
async function addEmployee_1(employee: Employee_1 | undefined, init?: EndpointRequestInit_1): Promise<Employee_1 | undefined> { return client_1.call("EmployeeService", "addEmployee", { employee }, init); }
async function deleteEmployee_1(id: number, init?: EndpointRequestInit_1): Promise<void> { return client_1.call("EmployeeService", "deleteEmployee", { id }, init); }
async function listEmployees_1(init?: EndpointRequestInit_1): Promise<Array<Employee_1 | undefined> | undefined> { return client_1.call("EmployeeService", "listEmployees", {}, init); }
async function updateEmployee_1(employee: Employee_1 | undefined, init?: EndpointRequestInit_1): Promise<Employee_1 | undefined> { return client_1.call("EmployeeService", "updateEmployee", { employee }, init); }
export { addEmployee_1 as addEmployee, deleteEmployee_1 as deleteEmployee, listEmployees_1 as listEmployees, updateEmployee_1 as updateEmployee };
