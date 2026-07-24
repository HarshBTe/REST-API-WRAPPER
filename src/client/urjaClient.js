const client = require("../config/axios");
require("dotenv").config();

class UrjaClient {
  constructor() {
    this.loggedIn = false;
  }



async login() {
  try {
   

   const form = new URLSearchParams({
  email: process.env.URJA_USERNAME,
  password: process.env.URJA_PASSWORD,
});

    

    const response = await client.post(
      "/login",
      form,
      {
        timeout: 30000,
        responseType: "text",
        validateStatus: () => true,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36",
          Origin: process.env.BASE_URL,
          Referer: `${process.env.BASE_URL}/login`,
          "x-sveltekit-action": "true",
        },
      }
    );

    console.log("========== LOGIN RESPONSE ==========");
    console.log("Status:", response.status);
    console.log("Headers:", response.headers);
    console.log("Body:", response.data);

    if (response.status !== 200 && response.status !== 303) {
      throw new Error("Login failed");
    }

    this.loggedIn = true;
    return true;

  } catch (err) {
    console.error("LOGIN ERROR:", err.message);

    if (err.response) {
      console.log("Status:", err.response.status);
      console.log("Headers:", err.response.headers);
      console.log("Body:", err.response.data);
    }

    throw err;
  }
}

async ensureLoggedIn() {
  if (!this.loggedIn) {
    await this.login();
  }
}

  async getMeters(page = 1, q = "") {

    await this.ensureLoggedIn();

    const response = await client.get("/portal/meters/search", {
        params: {
            q,
            page,
        },
    });

    return response.data;
}


async getMeterGeo(meterId) {
  await this.ensureLoggedIn();

  const response = await client.get(
    `/portal/meters/${meterId}/geo`
  );

  return response.data;
}

async getMeterConsumption(meterId) {
  await this.ensureLoggedIn();

  const response = await client.get(
    `/portal/meters/${meterId}/energy`
  );

  return response.data;
}

}

module.exports = new UrjaClient();