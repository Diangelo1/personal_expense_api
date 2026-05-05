const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/expenses.json');

function readData() {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
}

function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = {
  findAll() {
    return readData();
  },

  findById(id) {
    return readData().find(e => e.id === id);
  },

  save(expense) {
    const data = readData();
    data.push(expense);
    writeData(data);
    return expense;
  },

  update(id, updatedData) {
    const data = readData();
    const index = data.findIndex(e => e.id === id);

    if (index === -1) return null;

    data[index] = { ...data[index], ...updatedData };
    writeData(data);

    return data[index];
  },

  delete(id) {
    const data = readData();
    const filtered = data.filter(e => e.id !== id);

    writeData(filtered);
  }
};