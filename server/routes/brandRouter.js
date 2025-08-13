const Router = require("express");
const brandController = require("../controllers/brandControler.js")
const checkRole = require("../middleware/checkRoleMiddleware.js");
const router = new Router();

router.post(`/`, checkRole(`ADMIN`), brandController.create);
router.get(`/`, brandController.getAll);

module.exports = router;