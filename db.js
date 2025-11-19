const { error } = require("console");
const mysql=require("mysql");
const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"school"
});
db.connect((error)=>{
    if (error) {
       console.log("server database not connected") ;
    }else{
        console.log("database connected succesfully");
    }
});
module.exports=db;