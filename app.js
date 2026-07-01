var express=require("express");
var app=express();
var mysql=require("mysql2");
var port=process.env.PORT || 8085;

var con= mysql.createConnection({
  host:"database-1.cjmamy44e1z1.eu-north-1.rds.amazonaws.com",
  user:"admin",
  password:"Ciit#2026",
  database:"collegedb"
});

app.get("/students",(req,res)=>{
  con.connect(function(err){
    if(err) throw err;
    con.query("select * from students",(err,result)=>{
      if(err) throw err;
      return res.send(result);
    })
  })
})

app.listen(port,function(){
  console.log("Server is running on port "+port);
});