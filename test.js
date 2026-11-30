// uso: node test.js
const fs = require("fs"), assert = require("assert");
const { rispondi, P } = new Function(["knowledge.js", "app.js"].map(f => fs.readFileSync(`${__dirname}/public/${f}`, "utf8")).join("\n") + "; return { rispondi, P: PERSONAGGI };")();
const di = nome => P.find(p => p.nomi[0] === nome);
for (const [q, atteso] of [
  ["Chi è Aragorn?", di("aragorn").chi],
  ["Quanti anni ha Legolas?", di("legolas").eta],
  ["Quali armi usa Gimli?", di("gimli").armi],
  ["Chi è Tom Bombadil?", di("tom bombadil").chi],
  ["Chi è il padre di Frodo?", di("frodo").famiglia],
  ["Frodo Baggins", di("frodo").chi],
]) assert.strictEqual(rispondi(q), atteso, q);
for (const q of ["Qual è il colore preferito di Frodo?", "Chi è Sauron?", ""]) assert.match(rispondi(q), /tacciono/, q);
console.log("ok");
