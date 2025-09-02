// server.js

require('dotenv').config(); // ✅ Add this line at the very top

const app = require('./src/app');

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});