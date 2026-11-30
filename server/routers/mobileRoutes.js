const express = require("express");
const controller = require("../controllers/mobileController");

const router = express.Router();
router.post("/", controller.createMobile);
router.get("/", controller.getMobiles);
router.get("/:id", controller.getMobile);
router.put("/:id", controller.updateMobile);
router.delete("/:id", controller.deleteMobile);

module.exports = router;
