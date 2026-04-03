const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const { getAll, update, remove } = require("../controllers/userController");

router.get("/", auth, role("admin"), getAll);
router.put("/:id", auth, role("admin"), update);
router.delete("/:id", auth, role("admin"), remove);

module.exports = router;
