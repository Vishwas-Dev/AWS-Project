const express = require("express");
const ip = require("ip");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/ping", (req, res) => {
  return res.json({
    message: "pong",
    serverAddr: ip.address(),
  });
});

app.get('/heavy', (req, res) => {
    console.log("looping")
    for(let i = 0; i < 10000000000; i++) {}

    return res.json({
        message: 'heavy process started...',
        serverAddress: ip.address()
    });
})


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
