import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Sets cookie in clinet browser
export const setCookie = (req, res) => {
  res.cookie("Name", "Bishal Bhat");
  res.send("Cookie Set!");
};

// reads cookie from clinet browser
export const getCookie = (req, res) => {
  const value = req.cookies.Name;
  res.send("Cookie value is: " + value);
  console.log("Cookie Value: " + value);
};


// Uses Bcrypt to encrypt the user password
export const encryptPassword = (req, res) => {
  const plainPassword = "bishalBhat12313";
  bcrypt.hash(plainPassword, 10, function (err, hash) {
    // Store the encrypted password in database for future use
    console.log(hash);
    res.send("Hash is: " + hash);

    // Note: hash contains the encrypted text, and err contains error if occured during hashing.
  });
};

// Uses Bcrypt to decrypt the user password
export const decryptPassword = (req, res) => {
  const userInputPass = "bishaslBhat12313";
  const hash = "--write the hash that we got from encryption here--"; // this is the hash or encrypted text with whom we compare the user input pass
  bcrypt.compare(userInputPass, hash, function (err, result) {
    let value = result ? "Password Matched" : "Password didn't Matched"; // If result == true then, result = password matched else, result = password didn't macthed.
    res.send(value); // Sending response to browser if the password matched or not

    // Note: result contains the comparision result [true -> if matched, false -> if not matched], and err contains error if occured during comparision.
  });
};


// sets jsonWebToken in client browser for future authorixation and authentication
export const setJsonToken = (req, res) => {
  // This is the data object of whom we want to create a token.
  const data = {
    email: "bishalbhat3@gmail.com",
    name: "Bishal bhat",
  };
  const secretKey = "This-is-a-Secret-Key-used-4-encryption-of-data"; // This should be in .env file but for learning and simplicity, i have used it here.
  const token = jwt.sign(data, secretKey);
  res.cookie("token", token); // Setting the JWT token in client browser as cookie for future authentication and authorization
  console.log(token); // displaying the token...
  res.send("Token set to cookie"); // sending response to the client as token is set...
};

// reads jsonWebToken from client browser for authorixation and authentication
export const getJsonToken = (req, res) => {
  // We have stored the token in browser as cookie, so they come with every request in 'req' object.
  console.log("Token: ", req.cookies.token); // displaying the token before decrypting using "req.cookies"
  const secretKey = "This-is-a-Secret-Key-used-4-encryption-of-data"; // This should be in .env file but for learning and simplicity, i have used it here. This key was used to encrypt the data so, we must use it to decrypt as well.
  const data = jwt.verify(req.cookies.token, secretKey); // jwt.verify() decrypts the encrypted token. The first argument is tokem, and second argument is the secret key used to encrypt it.
  res.send(data);                                     // Displaying the decrypted token data to client in browser.
};
