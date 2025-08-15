import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const PARTY_DURATION = 15 * 60;
const AVATARS = [
  "👨‍🦱", "👩‍🦰", "🧔", "👩‍🎤", "🧑‍💻", "🧑‍🚀", "🧑‍🎨"
];

const BIN_ID = "689f07b343b1c97be91ee34c";
const API_KEY = "$2a$10$0DS7zEgFMQ6j4Hln.oEHz.0DPGkaKjsxLIewfE6Vpjh9WzuyDO52W";
const HEADERS = {
  "Content-Type": "application/json",
  "X-Master-Key": API_KEY
};
const ENDPOINT = `https://api.jsonbin.io/v3/b/${BIN_ID}`;

const availableHours = Array.from({ length: 12 }, (_, i) => i + 9)
  .map(h => [`${h.toString().padStart(2, "0")}:00`, `${h.toString().padStart(2, "0")}:15`, `${h.toString().padStart(2, "0")}:30`, `${h.toString().padStart(2, "0")}:45`])
  .flat();

export default function BilliardBooking() {
  // ... (contenu inchangé)
}
