const axios = require("axios");

async function checkPaymentStatus(accessToken, gameId, userToken) {
    const response = await axios.post(
        "https://ecommerce.ethiotelecom.et/service/GamesHub__GameCenter/1.0.0/checkPaymentStatus",
        {
            gameId: gameId,
            token: userToken,
        },
        {
            headers: {
                "Content-Type": "application/json",
                "access-token": accessToken,
            },
        }
    );

    return response.data;
}

module.exports = { checkPaymentStatus };