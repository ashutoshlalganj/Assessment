const router = require("express").Router();
const auth = require("../middleware/auth");
const ctrl = require("../controllers/transactionController");

router.post("/", auth, ctrl.create);
router.get("/", auth, ctrl.getAll);
router.get("/:id", auth, ctrl.getOne);
router.put("/:id", auth, ctrl.update);
router.delete("/:id", auth, ctrl.delete);

module.exports = router;
