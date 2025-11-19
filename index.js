const express=require("express");
const db=require("./db.js");
const { error } = require("console");
const { ServerResponse } = require("http");
const app=express();
app.use(express.json());

app.post('/addnew',(req,res)=>{
    const sql="insert into student(name,class,roll,fathersname) values(?,?,?,?)";
    db.query(sql,[req.body.name, req.body.class, req.body.roll, req.body.fathersname],(error,result)=>{
        if (error) {
            res.json({message:"student data not added"});
            console.log(error);
        }else{
            res.status(201).json({
                message:"student data added succesfully",
                data:{
                   name: req.body.name,
                   class: req.body.class,
                   roll: req.body.roll,
                   fathersname: req.body.fathersname
                }
            });
        }
    });

})

app.get('/seenview',(req,res)=>{
    const sql="select * from student";
    db.query(sql,(error,result)=>{
        if (error) {
            res.json({message:"student data not get"});
        }else{
            res.status(200).json({message:"student data get succesfully",
                result:result
            });
        }
    });
});

app.delete('/getdelete/:id',(req,res)=>{
    const id=Number(req.params.id);
    const sql="delete from student where id=?";
    db.query(sql,[id],(error,result)=>{
        if (error) {
            res.json({message:"studenty data deleted"});
        }else{
            res.status(200).json({message:"student data deleted succesfully",result
            });
        }
    })
})


// app.put('/newupdate/:id',(req,res)=>{
//     const id=Number(req.params.id);
//     const sql="update student set name=?,class=?,roll=?,fathersname=? where id=?"
//     const {name,roll,fathersname}=req.body;
//     db.query(sql,[name,roll,fathersname,id],(error,result)=>{
//         if (error) {
//             console.log("user data not found");
//             res.status(500).json({
//                 message:"database error",
//                 error:error
//             });
//         }
//         else{
//             res.status(200).json({
//                 message:"user data updated succesfully",
//                 data:{name,roll,fathersname}
                
//             });
//         }
//         }); 

// });
app.put('/newupdate/:id', (req, res) => {
    const id = Number(req.params.id);

    const sql = "UPDATE student SET name=?, class=?, roll=?, fathersname=? WHERE id=?";
    const { name, roll, fathersname, class: className} = req.body;

    db.query(sql, [name, className, roll, fathersname, id], (error, result) => {

        if (error) {
            console.log("database error:", error);
            return res.status(500).json({
                message: "database error",
                error: error
            });
        }

        res.status(200).json({
            message: "user data updated successfully",
            data: { name:name, class: className, roll:roll, fathersname:fathersname }
        });
    });

});

app.listen(3000,(error)=>{
    if(error){
        console.log("server is not running .....");
    }else{
        console.log("server is running .....");
    }
});