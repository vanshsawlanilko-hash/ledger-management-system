const path = require("path");
const fs = require("fs").promises;

let queue = Promise.resolve();

async function readData() {

  const rawData =
    await fs.readFile(
      path.join(__dirname, "../../data.json"),
      "utf-8"
    );

  return JSON.parse(rawData);

}

async function writeData(data) {

  await fs.writeFile(
    path.join(__dirname, "../../data.json"),
    JSON.stringify(data, null, 2)
  );

}

// Serializes read-modify-write cycles so concurrent requests
// can't read the same snapshot and overwrite each other's changes.
async function updateData(mutator) {

  const task = queue.then(async () => {

    const data = await readData();

    const result = await mutator(data);

    await writeData(data);

    return result;

  });

  queue = task.catch(() => {});

  return task;

}

function nextId(items) {

  return items.reduce(
    (max, item) => Math.max(max, item.id),
    0
  ) + 1;

}

module.exports = {
  readData,
  writeData,
  updateData,
  nextId
};