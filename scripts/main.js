// __TITLE__: the module's entry point. Foundry loads it from module.json -> esmodules.
const MODULE_ID = '__ID__';

Hooks.once('init', () => {
  console.log(`${MODULE_ID} | Initializing`);
});

Hooks.once('ready', () => {
  // Runs once the game is ready: settings, sockets and the world are available here.
});
