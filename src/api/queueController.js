import express from "express";

const router = express.Router();
let queues = {}; // { branchId: [slips...] }

// GET live queue
router.get("/display/:branchId", (req, res) => {
  const { branchId } = req.params;
  res.json(queues[branchId] || []);
});

// POST update queue
router.post("/update", (req, res) => {
  const { branchId, slip } = req.body;

  if (!queues[branchId]) queues[branchId] = [];
  queues[branchId].push(slip);

  // notify connected WebSocket clients
  req.app.get("broadcast")({ branchId, queue: queues[branchId] });

  res.json({ success: true, queue: queues[branchId] });
});

export default router;
