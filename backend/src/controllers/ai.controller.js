const aiService = require('../services/ai.service.js');

/* module.exports.getResponse = async (req, res, next) => {
    const prompt = req.query.prompt;

    if (!prompt) {
        return res.status(400).send("prompt is required");
    }

    try {
        const response = await aiService(prompt);
        return res.send(response);
    } catch (error) {
        next(error);
    }
};
*/
module.exports.getReview = async (req, res) => {
    const code = req.body?.code;

    if (!code || typeof code !== "string" || !code.trim()) {
        return res.status(400).json({ error: "Code is required" });
    }

    try {
        const response = await aiService(code);
        return res.status(200).json({ review: response });
    } catch (error) {
        console.error("Code review failed:", error);
        return res.status(500).json({
            error: "Unable to generate code review",
            details: error.message,
        });
    }
};