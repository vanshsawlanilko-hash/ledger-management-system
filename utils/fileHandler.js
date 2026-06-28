const fs = require("fs").promises;

async function readData() {

  const rawData =
    await fs.readFile("data.json", "utf-8");

  return JSON.parse(rawData);

}

async function writeData(data) {

  await fs.writeFile(
    "data.json",
    JSON.stringify(data, null, 2)
  );

}

module.exports = {
  readData,
  writeData
};