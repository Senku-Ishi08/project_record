module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 7545, // or 8545 depending on your Ganache setup
      network_id: "5777",
    }
  },
  
  compilers: {
    solc: {
      version: "0.8.19",
      settings: {
        optimizer: {
          enabled: false,
          runs: 200
        },
        evmVersion: "london" // Add this line - use "paris" or "london"
      }
    }
  }
};