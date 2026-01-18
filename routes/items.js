import express from "express";
import fs from "fs";

const router = express.Router();
const DATA_FILE = "./data/items.json";

router.get("/items", (req, res) => {
    const items = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
    res.json(items);
});

router.get("/items/:id", (req, res) => {
    const items = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
    const item = items.find(i => i.id === Number(req.params.id));
    res.json(item);
});

router.post("/items", (req, res) => {
    const items = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
    const newItem = { id: Date.now(), ...req.body };
    items.push(newItem);
    fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
    res.status(201).json(newItem);
});

export default router;
