const dotenv=require('dotenv');
dotenv.config();
const express=require('express');
const app=express();
const PORT=3000;
const userRouter=require('./routes/users');
const loginRouter=require('./routes/login');
const courseRouter=require('./routes/courses');
const gradesRouter=require('./routes/grades');
const enrollmentRouter=require('./routes/enrollments');
const jwt = require('jsonwebtoken');
app.use(express.json());


app.get('/',function(request,response){
    response.send('Univeristy API');
});
app.use('/login',loginRouter);
app.use(authenticateToken);
app.use('/users',userRouter);
app.use('/courses',courseRouter);
app.use('/grades',gradesRouter);
app.use('/enrollments',enrollmentRouter);

app.listen(PORT, function(){
    console.log('server is running in port: '+ PORT);
});
// Middleware function that verifies JWT token and blocks unauthorized requests
function authenticateToken(request, response, next) {
    const authHeader = request.headers['authorization'];
    // Extract token by removing "Bearer " prefix from "Bearer "
    const token = authHeader && authHeader.split(' ')[1];
    if (token == null) return response.sendStatus(401);         
    jwt.verify(token, process.env.SECRET_TOKEN, function(err, user) {
      if (err) {
        return response.sendStatus(403);
      }
      request.user = user;
      return next();
    })
  }
module.exports=app;
