import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthService from '../services/AuthService';

const LoginPage = () => {

const [email,setEmail] = useState('');
const [password,setPassword] = useState('');
const [role,setRole] = useState('customer');
const [showPassword,setShowPassword] = useState(false);
const [error,setError] = useState('');

const { setUser } = useAuth();
const navigate = useNavigate();

const handleSubmit = async (e) => {

e.preventDefault();

setError('');

if(!email || !password){
setError("Please fill all fields");
return;
}

try{

const user = await AuthService.login({
email,
password,
role
});

setUser(user);

if(user.role === "customer"){
navigate("/restaurants");
}
else if(user.role === "restaurant"){
navigate("/restaurant-orders");
}
else{
navigate("/deliveries");
}

}catch(err){

setError("Invalid email, password, or role");

}

};

return (

<div className="login-page">

<div className="auth-card">

<h2>Welcome Back</h2>
<p className="subtitle">Sign in to your FoodFleet account</p>

{error && (
<div className="form-error" style={{textAlign:'center',marginBottom:'1rem'}}>
{error}
</div>
)}

<form onSubmit={handleSubmit}>

<div className="form-group">
<label>Email</label>
<input
type="email"
placeholder="Enter your email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>
</div>

<div className="form-group">

<label>Password</label>

<div className="password-field">

<input
type={showPassword ? "text" : "password"}
placeholder="Enter password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button
type="button"
className="password-toggle"
onClick={()=>setShowPassword(!showPassword)}
>
{showPassword ? "🙈" : "👁️"}
</button>

</div>

</div>

<div className="form-group">

<label>Login as</label>

<select
value={role}
onChange={(e)=>setRole(e.target.value)}
>

<option value="customer">🛒 Customer</option>
<option value="restaurant">🍽️ Restaurant</option>
<option value="driver">🚗 Driver</option>

</select>

</div>

<button type="submit" className="btn-primary">
Sign In
</button>

</form>

<p className="auth-link">
Don't have an account? <Link to="/register">Sign Up</Link>
</p>

</div>

</div>

);

};

export default LoginPage;