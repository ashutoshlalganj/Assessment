const router = require("express").Router();
const {
  register,
  login,
  getMe,
  refreshToken,
} = require("../controllers/authController");
const auth = require("../middleware/auth");

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refreshToken);
router.get("/me", auth, getMe);

module.exports = router;
