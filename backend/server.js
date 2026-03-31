const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

const FILE = "./todos.json";

if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify([]));
}

// GET
app.get("/todos", (req, res) => {
    const data = fs.readFileSync(FILE);
    res.json(JSON.parse(data));
});

// POST
app.post("/todos", (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));

    const newTodo = {
        id: Date.now(),
        text: req.body.text,
        completed: false
    };

    data.push(newTodo);
    fs.writeFileSync(FILE, JSON.stringify(data));

    res.json(newTodo);
});

// DELETE
app.delete("/todos/:id", (req, res) => {
  console.log("DELETE HIT:", req.params.id);
    const id = parseInt(req.params.id);

    let todos = JSON.parse(fs.readFileSync(FILE));
    todos = todos.filter(todo => todo.id !== id);

    fs.writeFileSync(FILE, JSON.stringify(todos));

    res.json({ message: "Deleted Successfully!" });
});

//PUT
app.put("/todos/:id", (req, res) => {
    const id= parseInt(req.params.id);
    const {text,completed} =req.body;

    let todos=JSON.parse(fs.readFileSync(FILE));

    const index=todos.findIndex(todo => todo.id === id);

    if(index === -1){
        return res.status(404).json({message: "Todo not found"});
    }

    if(text !== undefined){
        todos[index].text = text;
    }

    if(completed !== undefined){
        todos[index].completed=completed;
    }

    fs.writeFileSync(FILE, JSON.stringify(todos));

    res.json(todos[index]);
});

app.listen(5000, () => console.log("Server running on port 5000"));