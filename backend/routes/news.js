const express = require("express");
const NewsController = require("../controllers/NewsController");
const { body } = require("express-validator");
const HandleValidationRequest = require("../validations/HandleValidationRequest");

const router = express.Router();

router.get("" ,NewsController.index);

router.post(
  "",
  [
    body("title").notEmpty(),
    body("description").notEmpty(),
    body("author").notEmpty(),
    body("type").notEmpty(),
  ],
  HandleValidationRequest,
  NewsController.create
);

router.get("/:id", NewsController.show);

router.delete("/:id", NewsController.delete);

router.patch("/:id", 
  [
    body("title").notEmpty(),
    body("description").notEmpty(),
    body("author").notEmpty(),
    body("type").notEmpty(),
  ],
  HandleValidationRequest,
  NewsController.update);

module.exports = router;
