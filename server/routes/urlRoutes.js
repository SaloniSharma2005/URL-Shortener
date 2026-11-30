const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();

const { nanoid } = require("nanoid");

const Url = require("../models/Url");


// CREATE SHORT URL
router.post("/shorten", authMiddleware, async (req, res) => {

    try {

        const { originalUrl } = req.body;

        const shortId = nanoid(6);

        const shortUrl = `${process.env.BASE_URL}/${shortId}`;

        const newUrl = await Url.create({
            originalUrl,
            shortId,
            shortUrl,
            user: req.user.id
        });

        res.status(201).json(newUrl);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// GET MY URLS
router.get("/myurls", authMiddleware, async (req, res) => {

    try {

        const urls = await Url.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.json(urls);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// GET ALL URLS
router.get("/all", async (req, res) => {

    try {

        const urls = await Url.find().sort({ createdAt: -1 });

        res.json(urls);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// DELETE URL
router.delete("/:id", async (req, res) => {

    try {

        await Url.findByIdAndDelete(req.params.id);

        res.json({
            message: "URL deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// REDIRECT URL
router.get("/:shortId", async (req, res) => {

    try {

        const url = await Url.findOne({
            shortId: req.params.shortId
        });

        if (!url) {
            return res.status(404).json({
                message: "URL not found"
            });
        }

        // Increase click count
        url.clicks++;

        await url.save();

        res.redirect(url.originalUrl);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});


module.exports = router;