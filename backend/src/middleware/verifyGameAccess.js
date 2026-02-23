const path = require("path");
const { getAccessToken } = require("../services/oauthService");
const { checkPaymentStatus } = require("../services/paymentService");

async function verifyGameAccess(req, res, next) {
    try {
        const { gameName } = req.params;
        const userToken = req.query.token;

        if (!userToken) {
            return res.status(401).json({ message: "No user token provided" });
        }

        const accessToken = await getAccessToken();

        const paymentResult = await checkPaymentStatus(
            accessToken,
            process.env[gameName.toUpperCase() + "_ID"],
            userToken
        );

        if (
            paymentResult.resCode === "0" &&
            (paymentResult.result.paymentStatus === "Paid" ||
                paymentResult.result.paymentStatus === "Trial")
        ) {
            const gamePath = path.join(
                __dirname,
                "../../games",
                gameName,
                "index.html"
            );

            return res.sendFile(gamePath);
        }

        return res.status(403).json({
            message: "Game not purchased",
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
}

module.exports = verifyGameAccess;