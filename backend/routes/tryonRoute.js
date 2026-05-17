import express from "express";
import multer from "multer";
import axios from "axios";
import fs from "fs";
import FormData from "form-data";

const router = express.Router();

/* ---------------- MULTER SETUP ---------------- */

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* ---------------- ROUTE ---------------- */

router.post(
  "/virtual-tryon",
  upload.fields([
    { name: "personImage", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      if (!req.files?.personImage) {
        return res.json({
          success: false,
          message: "Person image missing",
        });
      }

      const personPath = req.files.personImage[0].path;
      const clothUrl = req.body.clothImage;

      /* ---------------- STEP 1: DOWNLOAD CLOTH IMAGE ---------------- */

      const clothPath = "./uploads/cloth.jpg";

      const response = await axios.get(clothUrl, {
        responseType: "stream",
      });

      const writer = fs.createWriteStream(clothPath);

      response.data.pipe(writer);

      await new Promise((resolve, reject) => {
        writer.on("finish", resolve);
        writer.on("error", reject);
      });

      /* ---------------- STEP 2: SEND TO FITROOM ---------------- */

      const formData = new FormData();

      formData.append(
        "model_image",
        fs.createReadStream(personPath),
        { filename: "model.jpg" }
      );

      formData.append(
        "cloth_image",
        fs.createReadStream(clothPath),
        { filename: "cloth.jpg" }
      );

      formData.append("cloth_type", "upper");

      const apiResponse = await axios.post(
        "https://platform.fitroom.app/api/tryon/v2/tasks",
        formData,
        {
          headers: {
            ...formData.getHeaders(),
            "X-API-KEY": process.env.FITROOM_API_KEY,
          },
        }
      );

      /* ---------------- CLEANUP ---------------- */

      fs.unlinkSync(personPath);
      fs.unlinkSync(clothPath);

      /* ---------------- RESPONSE ---------------- */

      return res.json({
        success: true,
        task: apiResponse.data,
      });
    } catch (error) {
      console.log("ERROR:", error.response?.data || error.message);

      return res.json({
        success: false,
        message: "Virtual Try-On Failed",
      });
    }
  }
);

export default router;