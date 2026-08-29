function isValidDate(dateString) {

  if (typeof dateString !== "string") {
    return false;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return false;
  }

  return !Number.isNaN(Date.parse(dateString));

}

module.exports = {
  isValidDate
};
