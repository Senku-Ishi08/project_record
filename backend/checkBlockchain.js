const { web3, contract, defaultAccount } = require('./config/blockchainConfig');

async function runChecks() {
  try {
    const provider = web3.currentProvider && web3.currentProvider.host ? web3.currentProvider.host : web3.currentProvider && web3.currentProvider.connection && web3.currentProvider.connection.url ? web3.currentProvider.connection.url : 'unknown';

    const from = defaultAccount || (await web3.eth.getAccounts())[0];
    console.log('Provider:', provider);
    console.log('Using from account:', from);

    const balanceWei = await web3.eth.getBalance(from);
    const balanceEth = web3.utils.fromWei(balanceWei, 'ether');
    console.log('Account balance (ETH):', balanceEth);

    // Contract state
    const owner = await contract.methods.owner().call();
    console.log('Contract owner:', owner);

    const totalProjects = await contract.methods.totalProjects().call();
    console.log('Total projects in contract:', totalProjects);

    // Prepare a sample project
    const projectId = 'diag_' + Date.now().toString(16);
    const hash = Date.now().toString(16);
    const status = 'Green';
    const valueInWei = web3.utils.toWei('0.1', 'ether');

    console.log('Attempting estimateGas for addProject with value 0.1 ETH...');
    try {
      const gasEstimate = await contract.methods.addProject(projectId, hash, status).estimateGas({ from, value: valueInWei });
      console.log('Gas estimate for addProject:', gasEstimate);
    } catch (err) {
      console.error('estimateGas failed (likely revert):', err.message || err);
    }

    console.log('\nNow trying a static call (no state change) to detect revert reason...');
    try {
      const callResult = await contract.methods.addProject(projectId, hash, status).call({ from, value: valueInWei });
      console.log('Static call result (non-state-changing):', callResult);
    } catch (err) {
      console.error('Static call failed (revert reason if available):', err.message || err);
    }

    console.log('\nDiagnostics complete.');
  } catch (err) {
    console.error('Diagnostics error:', err.message || err);
  }
}

runChecks();
