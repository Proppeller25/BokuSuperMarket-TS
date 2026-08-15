const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

const productRoute = require('./Routes/ProductRoute')
const userRoute = require('./Routes/UserRoute')

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(cookieParser());
app.use(express.json());

app.use('/products', productRoute) //use the product route for all requests starting with /products
app.use('/users', userRoute) //use the user route for all requests starting with /users

app.get("/", (_req: any, res: any) => {
  res.json({
    message: "Hello from Express + TypeScript!",
  });
});

app.get("/health", (_req: any, res: any) => {
  res.json({ status: "ok" });
});

const connectDB = require('./Config/databaseConfig')
connectDB() // Connect to MongoDB

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}

module.exports = app;
