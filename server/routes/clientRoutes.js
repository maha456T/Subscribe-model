const express = require("express");
const router = express.Router();

const {
  getClients,
  addClient,
  deleteClient,
  updateClient,
} = require("../controllers/clientController");

router.get("/", getClients);

router.post("/", addClient);
router.delete("/:id", deleteClient);
router.put("/:id", updateClient);

module.exports = router;