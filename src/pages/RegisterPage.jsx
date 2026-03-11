import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/AuthService';

const RegisterPage = () => {

const [form,setForm] = useState({
username:"",
email:"",
password:"",
confirmPassword:"",
role:"customer"
});

const [errors,setErrors] = useState({});
const [success,setSuccess] = useState(false);

const navigate = useNavigate();

const validate = () => {

const errs = {};

if(!form.username.trim()){
errs.username = "Username required";
}

if(!form.email.trim()){
errs.email = "Email required";
}

else if(!/\S+@\S+\.\S+/.test(form.email)){
errs.email = "Invalid email";
}

if(!form.password){
errs.password = "Password required";
}

else if(form.password.length < 6){
errs.password = "Minimum 6 characters";
}

if(form.password !== form.confirmPassword){
errs.confirmPassword = "Passwords do not match";
}

return errs;

};

const handleSubmit = async (e) => {

e.preventDefault();

const errs = validate();

setErrors(errs);

if(Object.keys(errs).length > 0){
return;
}

try{

await AuthService.register(form);

setSuccess(true);

setTimeout(()=>{
navigate("/login");
},1500);

}catch(err){

setErrors({general:"User already exists"});

}

};

const update = (field,value)=>{
setForm(prev=>({
...prev,
[field]:value
}));
};

return (

<div className="register-page">

<div className="auth-card">

<h2>Create Account</h2>
<p className="subtitle">Join FoodFleet today</p>

{success && (
<div className="success-message">
Registration successful! Redirecting...
</div>
)}

{errors.general && (
<div className="form-error" style={{textAlign:'center',marginBottom:'1rem'}}>
{errors.general}
</div>
)}

<form onSubmit={handleSubmit}>

<div className="form-group">
<label>Username</label>
<input
type="text"
placeholder="Choose a username"
value={form.username}
onChange={(e)=>update("username",e.target.value)}
/>
{errors.username && <div className="form-error">{errors.username}</div>}
</div>

<div className="form-group">
<label>Email</label>
<input
type="email"
placeholder="Enter your email"
value={form.email}
onChange={(e)=>update("email",e.target.value)}
/>
{errors.email && <div className="form-error">{errors.email}</div>}
</div>

<div className="form-group">
<label>Password</label>
<input
type="password"
placeholder="Create password"
value={form.password}
onChange={(e)=>update("password",e.target.value)}
/>
{errors.password && <div className="form-error">{errors.password}</div>}
</div>

<div className="form-group">
<label>Confirm Password</label>
<input
type="password"
placeholder="Confirm password"
value={form.confirmPassword}
onChange={(e)=>update("confirmPassword",e.target.value)}
/>
{errors.confirmPassword && <div className="form-error">{errors.confirmPassword}</div>}
</div>

<div className="form-group">

<label>Register as</label>

<select
value={form.role}
onChange={(e)=>update("role",e.target.value)}
>

<option value="customer">Customer</option>
<option value="restaurant">Restaurant</option>
<option value="driver">Driver</option>

</select>

</div>

<button type="submit" className="btn-primary">
Create Account
</button>

</form>

<p className="auth-link">
Already have an account? <Link to="/login">Sign In</Link>
</p>

</div>

</div>

);

};

export default RegisterPage;