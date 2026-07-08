function login(username, password) {
  if (username === "admin" && password === "123456") {
    console.log("Login successful");
  } else {
    console.log("Invalid credentials");
  }
}
export default login;
