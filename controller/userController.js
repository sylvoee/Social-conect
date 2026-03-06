let userModel = require('../Model/userSchema');
const bcrypt = require('bcrypt');
const saltRounds = 10;



module.exports = register = async (req, res) => {

 if( Object.keys(req.body).length < 1 ){// If there is an unusual data
    res.send("Not JSON data");
 }else{
    // if the data is Json
    //validation
let {email, lName, fName, password, confirmPassword} = req.body ;
//Error array - All validation error goes here
let err = {};
let regex = /^[a-zA-Z]{2,30}/
if(!regex.test(fName)) err.fNameErr = "Invalid first name";
if(!regex.test(lName)) err.lNameErr = "Invalid last name" ;
if(!email.toString().includes("@")) err.emailErr = "Invalid email";
if(!email.toString().includes(".")) err.emailErr = "Invalid email";
if(password.toString() !== confirmPassword){
//err
err.passwordErr = "password must be same as confirm password";
}
if(password.toString() == email){
//err
err.passwordErr = "passsword can't be same as email";
}
if(password.toString() < 8){
//err
err.passwordErr = "password must be over seven characters";
}

// check the databse to see if the email alreasy exist
let data = await userModel.findOne({email}).exec() ;
if(data){
   err.exist = "Email already exist" ; 
}


 // throw error if there is error
if(Object.keys(err).length > 0){
//throw error
 res.send(err);
}else{

// hash password
password = bcrypt.hashSync(password, saltRounds);
// console.log(hashPassword);

//insert data into database if success
let aUser = await userModel({
    lName ,
    fName,
    email,
    password 
});
// save
try {
    aUser.save() ;
    res.send("Register successfull");
} catch (error) {
    res.send("Unable to save data");
}


}

 }


}



// login controller

module.exports = login = async(req, res) => {
 if(Object.keys(req.body).length < 1){
        res.send("Wrong data")
 }else{
 
 // 1 input from user
  let{email,password} = req.body ;
  // 2 search database using email provided
  try{
   let aUser = await userModel.findOne({email}).exec();
   if(aUser){
    
    // 3 decrypt
    let match = await bcrypt.compare(password, aUser.password)
    
 //4 compare password
 if(match){
     // login success
     res.send({msg : "login successful", user : aUser});
 }else{
    // invalid email/password
    res.send("invalid credentials")
 }

 }else{
    res.send("user not registered") ;
   }
  }
  catch(err){
   console.log(err)
}
 }
};