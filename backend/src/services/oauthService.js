const axios = require("axios");

async function getAccessToken() {
    const response = await axios.post(
        "https://ecommerce.ethiotelecom.et/baas/auth/v1.0/oauth2/token",
        new URLSearchParams({
            grant_type: "client_credentials",
            client_id: process.env.CLIENT_ID,
            client_secret: process.env.CLIENT_SECRET,
        }),
        {
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
        }
    );

    return response.data.access_token;
}

module.exports = { getAccessToken };