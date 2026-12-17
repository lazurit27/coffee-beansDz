import { coffee } from "./mock/coffee";

async function main() {
  for (const { name, base_price, description } of coffee) {
    const res = await fetch("http://localhost:3000/api/coffee", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, base_price, description }),
    });
    console.log(name, res.status);
  }
}

main();