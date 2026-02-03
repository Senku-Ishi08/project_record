const ProjectRecord = artifacts.require("ProjectRecord");

module.exports = function(deployer) {
  deployer.deploy(ProjectRecord);
};
