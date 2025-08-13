const Router = require("express");
const router = new Router();
const userRouter = require("./userRouter.js");
const itemRouter = require("./itemRouter.js");
const brandRouter = require("./brandRouter.js");
const typeRouter = require("./typeRouter.js");
const ratingRouter = require("./ratingRouter.js")


router.use(`/user`, userRouter);
router.use(`/item`, itemRouter);
router.use(`/brand`, brandRouter);
router.use(`/type`, typeRouter);
router.use(`/rating`, ratingRouter);

module.exports = router;