const express = require ('express');
const checkDatabaseConnection = require('./src/utils/dbHealthCheck');
const {userRoutes,todoRoutes} = "./routes";



const app = express();
const PORT = process.env.PORT || 4587;

app.use(express.json());

app.use("/users",userRoutes);
app.use("/todos",todoRoutes);

(async ()=>{
    const isDbConnected = await checkDatabaseConnection();
    if (!isDbConnected){
        console.log("Server not Started due to DB connection failure");
        process.exit(1)
    }
    app.listen(PORT,()=>{
        console.log(`Server is listening on port:${PORT}`);

    });
})();
