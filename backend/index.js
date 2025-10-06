require('dotenv').config()
const express = require('express')
const app = express()
const fs = require('fs')
const port = process.env.PORT
const http = require('http');

app.use(express.json());
app.use(express.urlencoded({extended:true}))

// const server = http.createServer((req , res) => {
//   res.end("hello guyzzz");
// })

// server.listen(3000);

// fs.writeFile("hey.txt","hello how are u ?",function(err){
//   if(err) console.log(err);
//   else console.log("done");
// })

// fs.appendFile("hey.txt"," I am fine",function(err){
//   if(err) console.log(err);
//   else console.log("done");
// })

// fs.rename("hey.txt" ,"hello.txt" , function(err){
//   if(err) console.log(err);
//   else console.log("done");
// })

// fs.copyFile("hello.txt" ,"./copy/copy.txt" , function(err){
//    if(err) console.log(err.message);
//   else console.log("file copied");
// })

// fs.unlink("./copy/copy.txt" , function(err){
//   if(err) console.log(err.message);
//   else console.log("file deleted succesfully");
// })

// fs.rmdir("./copy" , function(err){
//   if(err) console.log(err.message);
//   else console.log("folder deleted succesfully");
// })

// fs.mkdir("folder" ,{recursive : true},function(err){
//     if(err) console.log(err.message);
//   else console.log("folder created succesfully");
// } )

// fs.writeFile("./folder/newFile.txt" ,"i created new file inside folder", (err) => {
//  if(err) console.log(err.message);
//   else console.log("created file in folder succesfully");
// })

// fs.readFile('./folder/newFile.txt', 'utf8', (err, data) => {
//   if (err) {
//     console.error('Error reading file:', err);
//     return;
//   }
//   console.log('File content:', data);
// });

// fs.readdir("./folder" , (err , data) => {
//    if (err) {
//     console.error('Error reading folder:', err);
//     return;
//   }
//   console.log('folder content:', data);
// })

app.use((req,res,next) => {
  console.log("middleware Running");
  next();
  
})

app.use((req,res,next) => {
  console.log("middleware Running one more time");
  next();
  
})

app.get('/', (req,res) =>{
  res.send("hello guyzz welcome back to my channel");
})

app.get('/intro', (req,res) =>{
  res.send("i am sheriyans");
})

app.get('/about', (req,res, next) =>{
 return next(new Error("Something went wrong"))
})

app.use((err , req , res, next) => {
  console.error(err.stack)
  res.status(500).send("Something broke!")//message to be displayed on browser
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
