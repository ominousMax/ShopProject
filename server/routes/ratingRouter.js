const Router = require("express");
const ratingController = require("../controllers/ratingController.js");
const checkRole = require("../middleware/checkRoleMiddleware.js");

const router = new Router();

router.post(`/`, checkRole('USER'),  ratingController.create);
router.get(`/`, ratingController.getAll);

module.exports = router;