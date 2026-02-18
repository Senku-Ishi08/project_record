// Blockchain/Web3 configuration
// Import Web3 with compatibility for different package export shapes
let Web3 = require('web3');
// Some bundlers/export styles expose the constructor as `.default` or `.Web3`
if (Web3 && Web3.default) Web3 = Web3.default;
if (Web3 && Web3.Web3) Web3 = Web3.Web3;
const ProjectRecord = require('../../build/contracts/ProjectRecord.json');

const providerUrl = process.env.GANACHE_RPC || 'http://127.0.0.1:7545'; // Ganache default RPC
const web3 = new Web3(providerUrl);

const contractAddress = process.env.CONTRACT_ADDRESS;
if (!contractAddress) throw new Error("Set CONTRACT_ADDRESS in .env");

// If a private key is provided, add it to the web3 wallet so transactions can be signed locally
let defaultAccount = null;
if (process.env.GANACHE_PRIVATE_KEY) {
	try {
		const account = web3.eth.accounts.privateKeyToAccount(process.env.GANACHE_PRIVATE_KEY.startsWith('0x') ? process.env.GANACHE_PRIVATE_KEY : '0x' + process.env.GANACHE_PRIVATE_KEY);
		web3.eth.accounts.wallet.add(account);
		web3.eth.defaultAccount = account.address;
		defaultAccount = account.address;
		console.log('Using private key account for blockchain transactions:', defaultAccount);
	} catch (err) {
		console.warn('Failed to load private key into web3 wallet:', err.message);
	}
}

const contract = new web3.eth.Contract(ProjectRecord.abi, contractAddress);

module.exports = { web3, contract, defaultAccount };
