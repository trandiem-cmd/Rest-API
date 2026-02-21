const express = require('express');
const router= express.Router();
const enrollments=require('../models/enrollment_model');

/*router.get(':/code',function(request,response){
    enrollments.show_enrollments(request.params.code,function(err,result){
        if(err){
            response.send(err);
        }
        else{ 
            response.json(result);
        }
    });
})*/

router.post('/',function(request,response){
    const id_course_offering = request.body.id_course_offering;
    const student_username = request.user.username;
    enrollments.enroll_to_course(id_course_offering,student_username,function(err,result){
        if(err){
            response.send(err);
        }
        else{
            response.json(result);
        }
    });
});

module.exports=router;
