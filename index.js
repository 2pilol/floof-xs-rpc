const express = require("express");
const cors = require("cors");
const RPC = require("discord-rpc");

const app = express();

app.use(cors());
app.use(express.json());

const clientId = "1510395903658426459";

RPC.register(clientId);

const rpc = new RPC.Client({
    transport: "ipc"
});

rpc.on("ready", () => {
    console.log("RPC running, leave this window open while you play floof");

    rpc.setActivity({
        details: "Main Menu",
        state: "Finding lobbies",
        startTimestamp: new Date(),
        instance: false
    });
});

app.post("/update", (req, res) => {
    const gameData = req.body;

    rpc.setActivity({
        details: gameData.details || "null",
        state: gameData.state || "null",
        startTimestamp: new Date(gameData.date),
        instance: false
    });

    res.sendStatus(200);
});

app.listen(3000, () => {
    console.log("Listening on port 3000");
});

rpc.login({ clientId });