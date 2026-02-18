// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract ProjectRecord {
    struct Project {
        string id;
        string hash;
        string status;
        string projectStage;
        uint256 timestamp;
        uint256 amount; // Track ETH received
        address uploader; // Track who uploaded
    }

    Project[] public projects;
    address public owner;
    uint256 public totalFunds;

    event ProjectAdded(string indexed id, uint256 amount, address uploader);
    event FundsWithdrawn(address indexed to, uint256 amount);

    constructor() {
        owner = msg.sender;
    }

    function addProject(string memory _id, string memory _hash, string memory _status, string memory _projectStage) public payable {
        require(msg.value > 0, "Must send ETH with project");
        
        projects.push(Project(_id, _hash, _status, _projectStage, block.timestamp, msg.value, msg.sender));
        totalFunds += msg.value;
        
        emit ProjectAdded(_id, msg.value, msg.sender);
    }

    function getProject(uint _index) public view returns (Project memory) {
        return projects[_index];
    }

    function totalProjects() public view returns (uint) {
        return projects.length;
    }

    function withdraw() public {
        require(msg.sender == owner, "Only owner can withdraw");
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        
        (bool success, ) = owner.call{value: balance}("");
        require(success, "Withdrawal failed");
        
        emit FundsWithdrawn(owner, balance);
    }

    receive() external payable {}
}
