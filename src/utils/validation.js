const validator = require("validator");
const validateSignUpData = (req) => {
  try {
    const { firstName, lastName, emailId, password } = req.body;
    if (!firstName || !lastName) {
      throw new Error("Name is not valid");
    } else if (!validator.isEmail(emailId)) {
      throw new Error("Email id is not valid");
    } else if (!validator.isStrongPassword(password)) {
      throw new Error("Please enter a strong password");
    }
  } catch (err) {
    console.log(err, "Error");
  }
};

const validateProfileEditData = (req) => {
  const allowedEditFields = [
    "firstName",
    "lastName",
    "about",
    "skills",
    "gender",
  ];
  const isEditAllowed = Object.keys(req.body).every((field) =>
    allowedEditFields.includes(field),
  );
  return isEditAllowed;
};

module.exports = {
  validateSignUpData,
  validateProfileEditData,
};
