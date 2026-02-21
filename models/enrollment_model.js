const db=require('../database');

const enrollments={
    enroll_to_course(id,username,callback){
        return db.query("INSERT INTO course_enrollments(id_course_offering,student_username) VALUES(?,?)",[
            id,
            username
        ],callback);
    },
    /*show_enrollments(course_code,callback){
        return db.query("SELECT username, CONCAT(fname,'',lname) as student, name as course_name from users inner join course_enrollments on users.username = course_enrollments.student_username inner join course_offering ON course_offering.id_course_offering=course_enrollments.id_course_offering inner join courses on courses.course_code=course_offering.course_code where id_course_offering=?;")
    }*/

}
module.exports=enrollments;