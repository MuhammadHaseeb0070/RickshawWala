import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middlewares/errorHandler.js";
import userRoute from "./api/v1/routes/userRoute.js";
import customerRoute from "./api/v1/routes/customer.route.js";
import driverRoute from "./api/v1/routes/driver.route.js";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true
}));

app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({extended: true, limit: "16kb"}));
app.use(express.static("public"));
app.use(cookieParser());


app.use("/api/v1/auth",userRoute);
app.use("/api/v1/customer",customerRoute);
app.use("/api/v1/driver",driverRoute);




app.get('/healthcheck' ,(req,res)=>{
    res.status(200).json({
        message: "server is up and running!"
})
});

app.use(errorHandler);


export {app};