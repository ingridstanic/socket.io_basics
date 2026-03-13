import type { PokemonResponse } from "./models/pokemonResponse";
import "./style.css";
import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

socket.on("connect", () => {
  if (socket.connected) {
    socket.emit("getPokemonList", "Fire");
  }
});

socket.on("pokemonList", (list: PokemonResponse) => {
  console.log("Pokemonlist from server", list);
});
