import express from "express";
import cors from "cors";
import { createServer } from "node:http";
import { Server } from "socket.io";

const app = express();
app.use(cors());

app.get("/force-status", (_, res) => {
  res.status(200).json({ message: "The force is strong" });
});

const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connect", (socket) => {
  console.log("User connected");

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });

  socket.on("getPokemonList", (listName: string) => {
    console.log("User requested a pokemonlist", listName);
    socket.emit("pokemonList", { type: listName, Pokemons: [] });
  });
});

server.listen(3000, () => {
  console.log("Server is up and running on port: 3000");
});
