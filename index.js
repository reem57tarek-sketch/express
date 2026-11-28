const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    console.log(req.method, req.url);

    // =========================
    // 1. POST /user
    // Add a new user
    // =========================

    if (req.method === "POST" && req.url === "/user") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const newUser = JSON.parse(body);

            fs.readFile("users.json", "utf8", (err, data) => {

                if (err) {
                    return res.end("Error reading file");
                }

                const users = JSON.parse(data);

                for (let id in users) {

                    if (users[id].email === newUser.email) {
                        return res.end("Email already exists");
                    }

                }

                const newId = Object.keys(users).length + 1;

                users[newId] = newUser;

                fs.writeFile(
                    "users.json",
                    JSON.stringify(users, null, 2),
                    (err) => {

                        if (err) {
                            return res.end("Error writing file");
                        }

                        res.end("User added successfully");
                    }
                );
            });
        });
    }


    // =========================
    // 2. PATCH /user/:id
    // Update user
    // =========================

    else if (
        req.method === "PATCH" &&
        req.url.startsWith("/user/")
    ) {

        const id = req.url.split("/")[2];

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const updatedData = JSON.parse(body);

            fs.readFile("users.json", "utf8", (err, data) => {

                if (err) {
                    return res.end("Error reading file");
                }

                const users = JSON.parse(data);

                if (!users[id]) {
                    return res.end("User not found");
                }

                if (updatedData.name) {
                    users[id].name = updatedData.name;
                }

                if (updatedData.age) {
                    users[id].age = updatedData.age;
                }

                if (updatedData.email) {
                    users[id].email = updatedData.email;
                }

                fs.writeFile(
                    "users.json",
                    JSON.stringify(users, null, 2),
                    (err) => {

                        if (err) {
                            return res.end("Error writing file");
                        }

                        res.end("User updated successfully");
                    }
                );
            });
        });
    }


    // =========================
    // 3. DELETE /user/:id
    // Delete user
    // =========================

    else if (
        req.method === "DELETE" &&
        req.url.startsWith("/user/")
    ) {

        const id = req.url.split("/")[2];

        fs.readFile("users.json", "utf8", (err, data) => {

            if (err) {
                return res.end("Error reading file");
            }

            const users = JSON.parse(data);

            if (!users[id]) {
                return res.end("User not found");
            }

            delete users[id];

            fs.writeFile(
                "users.json",
                JSON.stringify(users, null, 2),
                (err) => {

                    if (err) {
                        return res.end("Error writing file");
                    }

                    res.end("User deleted successfully");
                }
            );
        });
    }
    // =========================
// 4. GET /user/getByName
// Get user by name
// =========================

   else if (
    req.method === "GET" &&
    req.url.startsWith("/user/getByName")
) {

    const url = new URL(req.url, `http://${req.headers.host}`);
    const name = url.searchParams.get("name");

    fs.readFile("users.json", "utf8", (err, data) => {

        if (err) {
            return res.end("Error reading file");
        }

        const users = JSON.parse(data);

        for (let id in users) {

            if (users[id].name === name) {

                const user = {
                    id: Number(id),
                    ...users[id]
                };

                res.writeHead(200, {
                    "Content-Type": "application/json"
                });

                return res.end(JSON.stringify(user));
            }
        }

        res.end("User name not found");
    });
}
// =========================
// 5. GET /user
// Get all users
// =========================

else if (req.method === "GET" && req.url === "/user") {

    fs.readFile("users.json", "utf8", (err, data) => {

        if (err) {
            return res.end("Error reading file");
        }

        const users = JSON.parse(data);

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(users));
    });
}
// =========================
// 6. GET /user/filter
// Filter users by minimum age
// =========================

else if (
    req.method === "GET" &&
    req.url.startsWith("/user/filter")
) {

    const url = new URL(req.url, `http://${req.headers.host}`);
    const minAge = Number(url.searchParams.get("minAge"));

    fs.readFile("users.json", "utf8", (err, data) => {

        if (err) {
            return res.end("Error reading file");
        }

        const users = JSON.parse(data);

        const filteredUsers = {};

        for (let id in users) {

            if (users[id].age >= minAge) {
                filteredUsers[id] = users[id];
            }
        }

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(filteredUsers));
    });
}

// =========================
// 7. GET /user/:id
// Get user by ID
// =========================

else if (
    req.method === "GET" &&
    req.url.startsWith("/user/")
) {

    const id = req.url.split("/")[2];

    fs.readFile("users.json", "utf8", (err, data) => {

        if (err) {
            return res.end("Error reading file");
        }

        const users = JSON.parse(data);

        if (!users[id]) {
            return res.end("User not found");
        }

        const user = {
            id: Number(id),
            ...users[id]
        };

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(user));
    });
}

    // =========================
    // Route not found
    // =========================

    else {
        res.end("Route not found");
    }

});


server.listen(3000, () => {
    console.log("Server is running on port 3000");
});

   







