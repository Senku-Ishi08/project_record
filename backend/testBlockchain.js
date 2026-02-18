const { addProjectOnChain } = require('./utils/blockchain');

async function run() {
  const project = {
    _id: 'test123',
    hash: Date.now().toString(16),
    status: 'Green'
  };

  try {
    const txHash = await addProjectOnChain(project);
    console.log('TX hash:', txHash);
  } catch (err) {
    console.error('Blockchain test failed:', err.message || err);
  }
}

run();
