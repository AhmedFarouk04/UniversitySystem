const { check, body } = require("express-validator");
const validatorMiddleware = require("../../middlewares/validatorMiddleware");
const slugify = require("slugify");
const User = require("../../models/userModel");

exports.getUserValidator = [
  check("id").isMongoId().withMessage("Invalid User id format"),
  validatorMiddleware,
];

exports.createUserValidator = [
  check("Username")
    .notEmpty()
    .withMessage("Username Required")
    .isLength({ min: 3 })
    .withMessage("Too Short User Name")
    .isLength({ max: 32 })
    .withMessage("Too Long User Name")
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage("Username must contain only letters, numbers, and underscores")
    .custom((val, { req }) => {
      req.body.slug = slugify(val);
      return true;
    }),
  check("universityEmail").notEmpty().withMessage("universityEmail Required"),
  check("Phone").optional(),
  check("image").optional(),
  check("password")
    .notEmpty()
    .withMessage("password Required")
    .isLength({ min: 8 })
    .withMessage("Too Short password"),

  check("role").notEmpty().withMessage("role Required"),
  check("city").optional(),
  check("email")
    .notEmpty()
    .withMessage("Email required")
    .isEmail()
    .withMessage("Invalid email")
    .custom((val) =>
      User.findOne({ email: val }).then((user) => {
        if (user) {
          return Promise.reject("Email already exists");
        }
      })
    ),
  check("joinYear").isDate().optional(),

  validatorMiddleware,
];

exports.updateUserValidator = [
  check("id").isMongoId().withMessage("Invalid User id format"),
  body("Username").custom((val, { req }) => {
    req.body.slug = slugify(val);
    return true;
  }),
  validatorMiddleware,
];

exports.deleteUserValidator = [
  check("id").isMongoId().withMessage("Invalid User id format"),
  validatorMiddleware,
];
