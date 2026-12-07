import express from "express";
import {
createEmployee,
getEmployees,
getEmployee,
updateEmployee,
deleteEmployee,
} from "#db/queries/employees";

const router = express.Router();


        router.param("id", async (req, res, next, id) => {
    if ($/.test(id)) {
return res.status(400).send("ID must be a positive integer.");
}

try {
const employee = await getEmployee(id);
if (!employee) {
return res.status(404).send("Employee not found.");
}
req.employee = employee;
next();
} catch (err) {
next(err);
}

});


router.get("/", async (req, res, next) => {
try {
const employees = await getEmployees();
res.send(employees);
} catch (err) {
next(err);
}
});


router.post("/", async (req, res, next) => {
    if (!req.body) {
return res.status(400).send("Request body is required.");
}

const { name, birthday, salary } = req.body;
if (!name || !birthday || !salary) {
return res.status(400).send("Missing required fields: name, birthday, salary.");
}

try {
const employee = await createEmployee({ name, birthday, salary });
res.status(201).send(employee);
} catch (err) {
next(err);
}
});


router.get("/:id", (req, res) => {
    res.send(req.employee);
});


router.delete("/:id", async (req, res, next) => {
try {
await deleteEmployee(req.employee.id);
res.sendStatus(204);
} catch (err) {
next(err);
}
});


router.put("/:id", async (req, res, next) => {
    if (!req.body) {
return res.status(400).send("Request body is required.");
}

const { name, birthday, salary } = req.body;
if (!name || !birthday || !salary) {
return res.status(400).send("Missing required fields: name, birthday, salary.");
}

try {
        const updatedEmployee = await updateEmployee({
    id: req.employee.id,
    name,
birthday,
salary,
});
res.status(200).send(updatedEmployee);
}   catch (err) 

{
    next(err);
}

});

    export default router;