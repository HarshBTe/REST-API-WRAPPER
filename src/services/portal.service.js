const urjaClient = require("../client/urjaClient");

class PortalService {
  async login() {
    return await urjaClient.login();
  }

  async getMeters(page = 1, q = "") {
    return await urjaClient.getMeters(page, q);
  }

  async getMeterGeo(meterId) {
    return await urjaClient.getMeterGeo(meterId);
}

async getMeterConsumption(meterId) {
  return await urjaClient.getMeterConsumption(meterId);
}
}

module.exports = new PortalService();