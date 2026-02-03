// Blockchain/Web3 configuration
const { Web3 } = require('web3');
const ProjectRecord = require('../../build/contracts/ProjectRecord.json');

const web3 = new Web3('http://127.0.0.1:7545'); // Ganache default RPC

const contractAddress = process.env.CONTRACT_ADDRESS;
if (!contractAddress) throw new Error("Set CONTRACT_ADDRESS in .env");

const contract = new web3.eth.Contract(ProjectRecord.abi, contractAddress);

module.exports = { web3, contract };
