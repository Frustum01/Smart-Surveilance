const Alert = require("../models/alert");
const { uploadToIPFS } = require("../services/ipfsService");

exports.createAlert = async (req, res) => {
  try {
    const { weaponType, confidence, cameraId } = req.body;
    const imagePath = req.file.path;

    // 1. Upload image to IPFS
    const cid = await uploadToIPFS(imagePath);

    // 2. Save metadata in MongoDB
    const alert = await Alert.create({
      eventType: "weapon_detected",
      weaponType,
      confidence,
      ipfsCID: cid,
      ipfsUrl: `https://ipfs.io/ipfs/${cid}`,
      
    });

    res.status(201).json(alert);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
