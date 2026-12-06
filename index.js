//~ Assignment2
//~ A. Part1: Node Internals
// ? 1 ===========================================================================
// The Event Loop is responsible for handling asynchronous operations and scheduling their callbacks for execution.

// ? 2 ===========================================================================
// Libuv is a library used by Node.js to handle asynchronous operations. It provides the Event Loop and Thread Pool.

// ? 3 ===========================================================================

// Node.js uses Libuv, the Event Loop, and the Thread Pool to handle asynchronous operations without blocking the Main Thread.

// ? 4 ===========================================================================
// Call Stack: Executes functions.
//  Event Queue: Stores callbacks waiting for execution.
// Event Loop: Checks the Call Stack and schedules callbacks when it is empty.
// ? 5 ===========================================================================
// The Node.js Thread Pool is a group of threads used by Libuv to execute certain operations in the background.
//  Its size can be configured using UV_THREADPOOL_SIZE
 // ? 6 ===========================================================================

// Node.js handles Blocking operations by executing them on the Main Thread, which prevents other code from running until the operation finishes.
//  For Non-Blocking operations, Node.js uses Libuv and the OS to handle them asynchronously, allowing the Main Thread to continue executing other code.


// ~ B. Part 2: Simple CRUD Operations Using Express.js:
// ?  ===========================================================================


const express = require("express");
const fs = require("node:fs/promises");
const path = require("node:path");

const pathUser = path.resolve("users.json");

const app = express();
const PORT = 3000;

app.use(express.json());
// ? 1 ===========================================================================

app.post("/user", async (req, res, next) => {

    const users = JSON.parse(
        await fs.readFile(pathUser, "utf8")
    );

    const { name, age, email, password } = req.body;

    const emailExists = users.find(
        (user) => user.email === email
    );

    if (emailExists) {
        return res.status(400).json({
            message: "Email already exists"
        });
    }

    const user = {
        id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
        name,
        age,
        email,
        password
    };

    users.push(user);

    await fs.writeFile(
        pathUser,
        JSON.stringify(users, null, 2)
    );

    res.status(201).json({
        message: "User added successfully",
        user
    });

});

// ? 2 ===========================================================================



app.patch("/user/:id", async (req, res, next) => {

    const { id } = req.params;

    const users = JSON.parse(
        await fs.readFile(pathUser, "utf8")
    );

    const user = users.find(
        (user) => user.id === Number(id)
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const { name, age, email } = req.body;

    if (name !== undefined) user.name = name;
    if (age !== undefined) user.age = age;
    if (email !== undefined) user.email = email;

    await fs.writeFile(
        pathUser,
        JSON.stringify(users, null, 2)
    );

    res.status(200).json({
        message: "User updated successfully",
        user
    });

});



// ? 3 ===========================================================================

app.delete("/user/:id", async (req, res, next) => {

    const { id } = req.params;

    const users = JSON.parse(
        await fs.readFile(pathUser, "utf8")
    );

    const user = users.find(
        (user) => user.id === Number(id)
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const updatedUsers = users.filter(
        (user) => user.id !== Number(id)
    );

    await fs.writeFile(
        pathUser,
        JSON.stringify(updatedUsers, null, 2)
    );

    res.status(200).json({
        message: "User deleted successfully",
        user
    });

});

// ? 4 ===========================================================================


app.get("/user/getByName", async (req, res, next) => {

    const { name } = req.query;

    const users = JSON.parse(
        await fs.readFile(pathUser, "utf8")
    );

    const user = users.find(
        (user) => user.name === name
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.status(200).json({
        message: "User found successfully",
        user
    });

});
// ? 5 ===========================================================================


app.get("/user", async (req, res, next) => {

    const users = JSON.parse(
        await fs.readFile(pathUser, "utf8")
    );

    res.status(200).json({
        message: "Users retrieved successfully",
        users
    });

});

// ? 6 ===========================================================================



app.get("/user/filter", async (req, res, next) => {

    const { minAge } = req.query;

    const users = JSON.parse(
        await fs.readFile(pathUser, "utf8")
    );

    const filteredUsers = users.filter(
        (user) => user.age >= Number(minAge)
    );

    res.status(200).json({
        message: "Users filtered successfully",
        users: filteredUsers
    });

});

// ? 7 ===========================================================================


app.get("/user/:id", async (req, res, next) => {

    const { id } = req.params;

    const users = JSON.parse(
        await fs.readFile(pathUser, "utf8")
    );

    const user = users.find(
        (user) => user.id === Number(id)
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.status(200).json({
        message: "User found successfully",
        user
    });

});








app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        message: "Internal Server Error",
        error: err.message
    });
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

