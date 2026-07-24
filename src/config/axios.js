

require("dotenv").config();
console.log(process.env.BASE_URL);

const axios = require("axios");
const { wrapper } = require("axios-cookiejar-support");
const { CookieJar } = require("tough-cookie");

const jar = new CookieJar();

const client = wrapper(
  axios.create({
    baseURL: process.env.BASE_URL,
    jar,
    withCredentials: true,
    timeout: 30000,
    headers: {
      "User-Agent": "Mozilla/5.0",
    },
  })
);

module.exports = client;