import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  Button,
  Grid,
  GridColumn,
  HorizontalLayout,
  Notification,
  NumberField,
  TextField,
  VerticalLayout,
} from "@vaadin/react-components";
import { EmployeeService } from "Frontend/generated/endpoints.js";
import type Employee from "Frontend/generated/com/example/vaadin_hilla/employee/Employee.js";

type EmployeeForm = {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  position: string;
  salary: string;
};

const emptyForm: EmployeeForm = {
  firstName: "",
  lastName: "",
  email: "",
  position: "",
  salary: "0",
};

export default function EmployeesView() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [form, setForm] = useState<EmployeeForm>(emptyForm);
  const [busy, setBusy] = useState(false);

  async function loadEmployees() {
    try {
      const data = await EmployeeService.listEmployees();
      setEmployees((data ?? []).filter((employee): employee is Employee => employee !== undefined));
    } catch (error) {
      showError("Could not load employees", error);
    }
  }

  useEffect(() => {
    void loadEmployees();
  }, []);

  function updateField<K extends keyof EmployeeForm>(field: K, value: EmployeeForm[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function selectEmployee(employee: Employee | null | undefined) {
    if (!employee) {
      return;
    }
    setForm({
      id: employee.id,
      firstName: employee.firstName ?? "",
      lastName: employee.lastName ?? "",
      email: employee.email ?? "",
      position: employee.position ?? "",
      salary: employee.salary != null ? String(employee.salary) : "0",
    });
  }

  function toPayload(): Employee {
    return {
      id: form.id,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      position: form.position.trim(),
      salary: Number(form.salary) || 0,
    };
  }

  function isValid(): boolean {
    if (!form.firstName.trim() || !form.lastName.trim()) {
      Notification.show("First name and last name are required", { theme: "error" });
      return false;
    }
    return true;
  }

  async function handleAdd() {
    if (!isValid()) {
      return;
    }
    setBusy(true);
    try {
      await EmployeeService.addEmployee(toPayload());
      Notification.show("Employee added", { theme: "success" });
      setForm(emptyForm);
      await loadEmployees();
    } catch (error) {
      showError("Could not add employee", error);
    } finally {
      setBusy(false);
    }
  }

  async function handleUpdate() {
    if (form.id === undefined) {
      Notification.show("Select an employee first", { theme: "error" });
      return;
    }
    if (!isValid()) {
      return;
    }
    setBusy(true);
    try {
      await EmployeeService.updateEmployee(toPayload());
      Notification.show("Employee updated", { theme: "success" });
      await loadEmployees();
    } catch (error) {
      showError("Could not update employee", error);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    if (form.id === undefined) {
      Notification.show("Select an employee first", { theme: "error" });
      return;
    }
    const name = `${form.firstName} ${form.lastName}`.trim();
    if (!window.confirm(`Delete ${name || "this employee"}?`)) {
      return;
    }
    setBusy(true);
    try {
      await EmployeeService.deleteEmployee(form.id);
      Notification.show("Employee deleted", { theme: "success" });
      setForm(emptyForm);
      await loadEmployees();
    } catch (error) {
      showError("Could not delete employee", error);
    } finally {
      setBusy(false);
    }
  }

  return (
    <VerticalLayout theme="padding spacing" style={{ height: "100%", boxSizing: "border-box" }}>
      <HorizontalLayout theme="spacing" style={{ alignItems: "baseline", justifyContent: "space-between" }}>
        <h1 style={{ margin: 0 }}>Employees</h1>
        <Link to="/">← Back to Home</Link>
      </HorizontalLayout>

      <Grid
        items={employees}
        onActiveItemChanged={(event) => selectEmployee(event.detail.value)}
        style={{ flexGrow: 1, minHeight: "14rem" }}
      >
        <GridColumn path="id" header="ID" autoWidth />
        <GridColumn path="firstName" header="First name" />
        <GridColumn path="lastName" header="Last name" />
        <GridColumn path="email" header="Email" />
        <GridColumn path="position" header="Position" />
        <GridColumn path="salary" header="Salary" />
      </Grid>

      <HorizontalLayout theme="spacing" style={{ flexWrap: "wrap", alignItems: "end" }}>
        <TextField
          label="First name"
          value={form.firstName}
          onValueChanged={(event) => updateField("firstName", event.detail.value)}
        />
        <TextField
          label="Last name"
          value={form.lastName}
          onValueChanged={(event) => updateField("lastName", event.detail.value)}
        />
        <TextField
          label="Email"
          value={form.email}
          onValueChanged={(event) => updateField("email", event.detail.value)}
        />
        <TextField
          label="Position"
          value={form.position}
          onValueChanged={(event) => updateField("position", event.detail.value)}
        />
        <NumberField
          label="Salary"
          value={form.salary}
          onValueChanged={(event) => updateField("salary", event.detail.value)}
        />
      </HorizontalLayout>

      <HorizontalLayout theme="spacing">
        <Button theme="primary" onClick={handleAdd} disabled={busy}>
          Add
        </Button>
        <Button onClick={handleUpdate} disabled={busy || form.id === undefined}>
          Update
        </Button>
        <Button theme="error" onClick={handleDelete} disabled={busy || form.id === undefined}>
          Delete
        </Button>
        <Button theme="tertiary" onClick={() => setForm(emptyForm)} disabled={busy}>
          Clear
        </Button>
      </HorizontalLayout>
    </VerticalLayout>
  );
}

function showError(message: string, error: unknown) {
  const detail = error instanceof Error ? error.message : String(error);
  Notification.show(`${message}: ${detail}`, { theme: "error" });
}
