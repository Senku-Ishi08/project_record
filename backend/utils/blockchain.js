// Interact with ProjectRecord.sol using Web3
const { web3, contract, defaultAccount } = require('../config/blockchainConfig');

const addProjectOnChain = async (project) => {
  try {
    // Determine from-account: prefer configured defaultAccount (private key), else fall back to provider accounts
    let fromAccount = defaultAccount;
    if (!fromAccount) {
      const accounts = await web3.eth.getAccounts();
      if (!accounts || accounts.length === 0) {
        throw new Error('No Ethereum accounts available. Check your Web3 provider.');
      }
      fromAccount = accounts[0];
    }

    // Ensure values are strings
    const projectId = String(project._id);
    const hash = String(project.hash || 'N/A');
    const status = String(project.status || 'Green');
    const projectStage = String(project.projectStage || 'Ongoing');

    // Send 0.1 ETH per project (converted to Wei)
    const valueInWei = web3.utils.toWei('0.1', 'ether');

    console.log('📝 Recording on blockchain:', { projectId, hash, status, projectStage, value: '0.1 ETH', from: fromAccount });

    const tx = await contract.methods.addProject(projectId, hash, status, projectStage).send({ 
      from: fromAccount,
      gas: 3000000,
      value: valueInWei // Send ETH with the transaction
    });

    console.log('✅ Transaction successful:', tx.transactionHash);
    console.log('💰 Amount deducted from Ganache:', '0.1 ETH');
    return tx.transactionHash;
  } catch (error) {
    console.error('❌ Blockchain error:', error.message);
    throw new Error(`Blockchain recording failed: ${error.message}`);
  }
};

module.exports = { addProjectOnChain };
