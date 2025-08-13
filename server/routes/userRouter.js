const Router = require("express");
const userController = require("../controllers/userController.js");
const authMiddleware = require("../middleware/authMiddleware.js");

const router = new Router();

router.post(`/registration`, userController.registration);
router.post(`/login`, userController.login);
router.get(`/authorization`, authMiddleware, userController.authorization);

module.exports = router;