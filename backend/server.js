require("./database/db");
require("./database/initDB");
const app = require("./app");

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});