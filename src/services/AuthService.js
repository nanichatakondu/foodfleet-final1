const USERS_KEY = "foodfleet_users";
const CURRENT_USER = "foodfleet_current_user";

const AuthService = {

register: async (userData) => {

const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];

/* CHECK IF EMAIL ALREADY EXISTS */

const exists = users.find(u => u.email === userData.email);

if (exists) {
throw new Error("User already exists");
}

/* SAVE USER */

const newUser = {
username: userData.username,
email: userData.email,
password: userData.password,
role: userData.role
};

users.push(newUser);

localStorage.setItem(USERS_KEY, JSON.stringify(users));

return newUser;

},


login: async ({ email, password, role }) => {

const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];

/* FIND USER */

const user = users.find(
u =>
u.email === email &&
u.password === password &&
u.role === role
);

if (!user) {
throw new Error("Invalid credentials");
}

/* SAVE CURRENT USER */

localStorage.setItem(CURRENT_USER, JSON.stringify(user));

return user;

},


logout: () => {

localStorage.removeItem(CURRENT_USER);

},


getCurrentUser: () => {

const user = localStorage.getItem(CURRENT_USER);

return user ? JSON.parse(user) : null;

}

};

export default AuthService;