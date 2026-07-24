const urjaClient = require("./src/client/urjaClient");

(async () => {
  await urjaClient.login();

  const meters = await urjaClient.getMeters();

  console.log(JSON.stringify(meters, null, 2));
})();