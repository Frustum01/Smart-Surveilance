const express = require("express");
const multer = require("multer");
const Alert = require("../models/alert");
const { createAlert } = require("../controller/alertController");
const { uploadToIPFS } = require("../services/ipfsService");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }
        // 🔥 THIS IS WHERE IT EXECUTES
        const { weaponType, confidence } = req.body;
        const ipfsHash = await uploadToIPFS(req.file.path);
        const alert = await Alert.create({
            ipfsCID: ipfsHash,                     // ✅ correct field name
            eventType: "weapon_detected",           // ✅ required field
            ipfsUrl: `https://ipfs.io/ipfs/${ipfsHash}`,
            weaponType,
            confidence
        });


        res.status(201).json({
            success: true,
            message: "IPFS hash stored in MongoDB",
            alert,
            ipfsHash

        });

    }
    catch (err) {
        console.error("IPFS ERROR 👉", err.response?.data || err.message || err);
        res.status(500).json({
            error: err.response?.data || err.message || "IPFS upload failed"
        });
    }

});

module.exports = router;

