export const mockErc20Artifact = {
  "_format": "hh-sol-artifact-1",
  "contractName": "MockERC20",
  "sourceName": "contracts/MockErc20.sol",
  "abi": [
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "name_",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "symbol_",
          "type": "string"
        },
        {
          "internalType": "uint8",
          "name": "decimals_",
          "type": "uint8"
        },
        {
          "internalType": "uint256",
          "name": "initialSupply",
          "type": "uint256"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "spender",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "allowance",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "needed",
          "type": "uint256"
        }
      ],
      "name": "ERC20InsufficientAllowance",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "sender",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "balance",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "needed",
          "type": "uint256"
        }
      ],
      "name": "ERC20InsufficientBalance",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "approver",
          "type": "address"
        }
      ],
      "name": "ERC20InvalidApprover",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "receiver",
          "type": "address"
        }
      ],
      "name": "ERC20InvalidReceiver",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "sender",
          "type": "address"
        }
      ],
      "name": "ERC20InvalidSender",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "spender",
          "type": "address"
        }
      ],
      "name": "ERC20InvalidSpender",
      "type": "error"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "owner",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "spender",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "value",
          "type": "uint256"
        }
      ],
      "name": "Approval",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "from",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "to",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "value",
          "type": "uint256"
        }
      ],
      "name": "Transfer",
      "type": "event"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "owner",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "spender",
          "type": "address"
        }
      ],
      "name": "allowance",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "spender",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "value",
          "type": "uint256"
        }
      ],
      "name": "approve",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
      ],
      "name": "balanceOf",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "decimals",
      "outputs": [
        {
          "internalType": "uint8",
          "name": "",
          "type": "uint8"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "name",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "symbol",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "totalSupply",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "to",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "value",
          "type": "uint256"
        }
      ],
      "name": "transfer",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "from",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "to",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "value",
          "type": "uint256"
        }
      ],
      "name": "transferFrom",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ],
  "bytecode": "0x6080604052346103d057610abf80380380610019816103d5565b9283398101906080818303126103d05780516001600160401b0381116103d057826100459183016103fa565b602082015190926001600160401b0382116103d0576100659183016103fa565b9060408101519060ff82168092036103d0576060015183519091906001600160401b0381116102d957600354600181811c911680156103c6575b60208210146102b957601f8111610361575b50602094601f82116001146102fa579481929394956000926102ef575b50508160011b916000199060031b1c1916176003555b82516001600160401b0381116102d957600454600181811c911680156102cf575b60208210146102b957601f8111610254575b506020601f82116001146101ed57819293946000926101e2575b50508160011b916000199060031b1c1916176004555b60ff19600554161760055533156101cc576002548181018091116101b657600255600033815280602052604081208281540190556040519182527fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef60203393a360405161065990816104668239f35b634e487b7160e01b600052601160045260246000fd5b63ec442f0560e01b600052600060045260246000fd5b015190503880610131565b601f198216906004600052806000209160005b81811061023c57509583600195969710610223575b505050811b01600455610147565b015160001960f88460031b161c19169055388080610215565b9192602060018192868b015181550194019201610200565b60046000527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b601f830160051c810191602084106102af575b601f0160051c01905b8181106102a35750610117565b60008155600101610296565b909150819061028d565b634e487b7160e01b600052602260045260246000fd5b90607f1690610105565b634e487b7160e01b600052604160045260246000fd5b0151905038806100ce565b601f198216956003600052806000209160005b88811061034957508360019596979810610330575b505050811b016003556100e4565b015160001960f88460031b161c19169055388080610322565b9192602060018192868501518155019401920161030d565b60036000527fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b601f830160051c810191602084106103bc575b601f0160051c01905b8181106103b057506100b1565b600081556001016103a3565b909150819061039a565b90607f169061009f565b600080fd5b6040519190601f01601f191682016001600160401b038111838210176102d957604052565b81601f820112156103d0578051906001600160401b0382116102d957610429601f8301601f19166020016103d5565b92828452602083830101116103d05760005b82811061045057505060206000918301015290565b8060208092840101518282870101520161043b56fe608080604052600436101561001357600080fd5b60003560e01c90816306fdde031461041657508063095ea7b31461039057806318160ddd1461037257806323b872dd14610285578063313ce5671461026457806370a082311461022a57806395d89b4114610109578063a9059cbb146100d85763dd62ed3e1461008257600080fd5b346100d35760403660031901126100d35761009b610532565b6100a3610548565b6001600160a01b039182166000908152600160209081526040808320949093168252928352819020549051908152f35b600080fd5b346100d35760403660031901126100d3576100fe6100f4610532565b602435903361055e565b602060405160018152f35b346100d35760003660031901126100d35760405160006004548060011c90600181168015610220575b60208310811461020c578285529081156101f05750600114610199575b50819003601f01601f191681019067ffffffffffffffff8211818310176101835761017f829182604052826104e9565b0390f35b634e487b7160e01b600052604160045260246000fd5b600460009081529091507f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b5b8282106101da5750602091508201018261014f565b60018160209254838588010152019101906101c5565b90506020925060ff191682840152151560051b8201018261014f565b634e487b7160e01b84526022600452602484fd5b91607f1691610132565b346100d35760203660031901126100d3576001600160a01b0361024b610532565b1660005260006020526020604060002054604051908152f35b346100d35760003660031901126100d357602060ff60055416604051908152f35b346100d35760603660031901126100d35761029e610532565b6102a6610548565b6001600160a01b03821660008181526001602090815260408083203384529091529020549092604435929160001981106102e6575b506100fe935061055e565b83811061035557841561033f573315610329576100fe946000526001602052604060002060018060a01b03331660005260205283604060002091039055846102db565b634a1406b160e11b600052600060045260246000fd5b63e602df0560e01b600052600060045260246000fd5b8390637dc7a0d960e11b6000523360045260245260445260646000fd5b346100d35760003660031901126100d3576020600254604051908152f35b346100d35760403660031901126100d3576103a9610532565b60243590331561033f576001600160a01b031690811561032957336000526001602052604060002082600052602052806040600020556040519081527f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560203392a3602060405160018152f35b346100d35760003660031901126100d35760006003548060011c906001811680156104df575b60208310811461020c578285529081156101f057506001146104885750819003601f01601f191681019067ffffffffffffffff8211818310176101835761017f829182604052826104e9565b600360009081529091507fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b5b8282106104c95750602091508201018261014f565b60018160209254838588010152019101906104b4565b91607f169161043c565b91909160208152825180602083015260005b81811061051c575060409293506000838284010152601f8019910116010190565b80602080928701015160408286010152016104fb565b600435906001600160a01b03821682036100d357565b602435906001600160a01b03821682036100d357565b6001600160a01b031690811561060d576001600160a01b03169182156105f75760008281528060205260408120548281106105dd5791604082827fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef958760209652828652038282205586815280845220818154019055604051908152a3565b916064928463391434e360e21b8452600452602452604452fd5b63ec442f0560e01b600052600060045260246000fd5b634b637e8f60e11b600052600060045260246000fdfea26469706673582212209743006f8e9c05b3949f54062f311eeccdb378698d9c96c27b7706c71c25491564736f6c634300081c0033",
  "deployedBytecode": "0x608080604052600436101561001357600080fd5b60003560e01c90816306fdde031461041657508063095ea7b31461039057806318160ddd1461037257806323b872dd14610285578063313ce5671461026457806370a082311461022a57806395d89b4114610109578063a9059cbb146100d85763dd62ed3e1461008257600080fd5b346100d35760403660031901126100d35761009b610532565b6100a3610548565b6001600160a01b039182166000908152600160209081526040808320949093168252928352819020549051908152f35b600080fd5b346100d35760403660031901126100d3576100fe6100f4610532565b602435903361055e565b602060405160018152f35b346100d35760003660031901126100d35760405160006004548060011c90600181168015610220575b60208310811461020c578285529081156101f05750600114610199575b50819003601f01601f191681019067ffffffffffffffff8211818310176101835761017f829182604052826104e9565b0390f35b634e487b7160e01b600052604160045260246000fd5b600460009081529091507f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b5b8282106101da5750602091508201018261014f565b60018160209254838588010152019101906101c5565b90506020925060ff191682840152151560051b8201018261014f565b634e487b7160e01b84526022600452602484fd5b91607f1691610132565b346100d35760203660031901126100d3576001600160a01b0361024b610532565b1660005260006020526020604060002054604051908152f35b346100d35760003660031901126100d357602060ff60055416604051908152f35b346100d35760603660031901126100d35761029e610532565b6102a6610548565b6001600160a01b03821660008181526001602090815260408083203384529091529020549092604435929160001981106102e6575b506100fe935061055e565b83811061035557841561033f573315610329576100fe946000526001602052604060002060018060a01b03331660005260205283604060002091039055846102db565b634a1406b160e11b600052600060045260246000fd5b63e602df0560e01b600052600060045260246000fd5b8390637dc7a0d960e11b6000523360045260245260445260646000fd5b346100d35760003660031901126100d3576020600254604051908152f35b346100d35760403660031901126100d3576103a9610532565b60243590331561033f576001600160a01b031690811561032957336000526001602052604060002082600052602052806040600020556040519081527f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b92560203392a3602060405160018152f35b346100d35760003660031901126100d35760006003548060011c906001811680156104df575b60208310811461020c578285529081156101f057506001146104885750819003601f01601f191681019067ffffffffffffffff8211818310176101835761017f829182604052826104e9565b600360009081529091507fc2575a0e9e593c00f959f8c92f12db2869c3395a3b0502d05e2516446f71f85b5b8282106104c95750602091508201018261014f565b60018160209254838588010152019101906104b4565b91607f169161043c565b91909160208152825180602083015260005b81811061051c575060409293506000838284010152601f8019910116010190565b80602080928701015160408286010152016104fb565b600435906001600160a01b03821682036100d357565b602435906001600160a01b03821682036100d357565b6001600160a01b031690811561060d576001600160a01b03169182156105f75760008281528060205260408120548281106105dd5791604082827fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef958760209652828652038282205586815280845220818154019055604051908152a3565b916064928463391434e360e21b8452600452602452604452fd5b63ec442f0560e01b600052600060045260246000fd5b634b637e8f60e11b600052600060045260246000fdfea26469706673582212209743006f8e9c05b3949f54062f311eeccdb378698d9c96c27b7706c71c25491564736f6c634300081c0033",
  "linkReferences": {},
  "deployedLinkReferences": {}
}
export const OrderbookArtifact = {
  "_format": "hh-sol-artifact-1",
  "contractName": "Orderbook",
  "sourceName": "contracts/Orderbook.sol",
  "abi": [
    {
      "inputs": [],
      "name": "AccessControlBadConfirmation",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        },
        {
          "internalType": "bytes32",
          "name": "neededRole",
          "type": "bytes32"
        }
      ],
      "name": "AccessControlUnauthorizedAccount",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "target",
          "type": "address"
        }
      ],
      "name": "AddressEmptyCode",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "implementation",
          "type": "address"
        }
      ],
      "name": "ERC1967InvalidImplementation",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "ERC1967NonPayable",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "FailedCall",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "InvalidInitialization",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "NotInitializing",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "UUPSUnauthorizedCallContext",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "slot",
          "type": "bytes32"
        }
      ],
      "name": "UUPSUnsupportedProxiableUUID",
      "type": "error"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "uint64",
          "name": "version",
          "type": "uint64"
        }
      ],
      "name": "Initialized",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "id",
          "type": "uint256"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "user",
          "type": "address"
        }
      ],
      "name": "OrderCancelled",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "buyId",
          "type": "uint256"
        },
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "sellId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "price",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "OrderMatched",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "id",
          "type": "uint256"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "user",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "base",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "quote",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "bool",
          "name": "isBuy",
          "type": "bool"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "price",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "OrderPlaced",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "previousAdminRole",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "newAdminRole",
          "type": "bytes32"
        }
      ],
      "name": "RoleAdminChanged",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "account",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "sender",
          "type": "address"
        }
      ],
      "name": "RoleGranted",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "account",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "sender",
          "type": "address"
        }
      ],
      "name": "RoleRevoked",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "implementation",
          "type": "address"
        }
      ],
      "name": "Upgraded",
      "type": "event"
    },
    {
      "inputs": [],
      "name": "DEFAULT_ADMIN_ROLE",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "UPGRADER_ROLE",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "UPGRADE_INTERFACE_VERSION",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "orderId",
          "type": "uint256"
        }
      ],
      "name": "cancelOrder",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "feeManager",
      "outputs": [
        {
          "internalType": "contract IFeeManager",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        }
      ],
      "name": "getRoleAdmin",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
      ],
      "name": "grantRole",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
      ],
      "name": "hasRole",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_vault",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "_feeManager",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "admin",
          "type": "address"
        }
      ],
      "name": "initialize",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "buyId",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "sellId",
          "type": "uint256"
        }
      ],
      "name": "matchOrders",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "nextOrderId",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "orders",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "id",
          "type": "uint256"
        },
        {
          "internalType": "address",
          "name": "user",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "base",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "quote",
          "type": "address"
        },
        {
          "internalType": "bool",
          "name": "isBuy",
          "type": "bool"
        },
        {
          "internalType": "uint256",
          "name": "price",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "filled",
          "type": "uint256"
        },
        {
          "internalType": "bool",
          "name": "active",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "base",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "quote",
          "type": "address"
        },
        {
          "internalType": "bool",
          "name": "isBuy",
          "type": "bool"
        },
        {
          "internalType": "uint256",
          "name": "price",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "placeOrder",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "proxiableUUID",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "callerConfirmation",
          "type": "address"
        }
      ],
      "name": "renounceRole",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
      ],
      "name": "revokeRole",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes4",
          "name": "interfaceId",
          "type": "bytes4"
        }
      ],
      "name": "supportsInterface",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "newImplementation",
          "type": "address"
        },
        {
          "internalType": "bytes",
          "name": "data",
          "type": "bytes"
        }
      ],
      "name": "upgradeToAndCall",
      "outputs": [],
      "stateMutability": "payable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "vault",
      "outputs": [
        {
          "internalType": "contract IVault",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    }
  ],
  "bytecode": "0x60a08060405234602957306080526116c3908161002f82396080518181816108590152610b200152f35b600080fdfe608080604052600436101561001357600080fd5b600090813560e01c90816301ffc9a714611135575080631756353d14610e07578063248a9ca314610de05780632a58b33014610dc25780632f2ff15d14610d9057806336568abe14610d4b5780634f1ef28614610aa5578063514fcac7146108ae57806352d1902d1461084657806391d14854146107ed578063a217fddf146107d1578063a85c38ef1461072f578063ad3cb1cc146106b5578063c0c53b8b14610506578063c51ddf46146101aa578063d0fb020314610181578063d547741f14610146578063f72c0d8b1461011d5763fbfa77cf146100f257600080fd5b3461011a578060031936011261011a576002546040516001600160a01b039091168152602090f35b80fd5b503461011a578060031936011261011a57602060405160008051602061160e8339815191528152f35b503461011a57604036600319011261011a5761017d60043561016661118a565b906101786101738261123d565b611293565b6114be565b5080f35b503461011a578060031936011261011a576003546040516001600160a01b039091168152602090f35b503461011a5760a036600319011261011a576101c46111a5565b6101cc61118a565b9060443580151580820361050257606435906084359283156104cc57821561049757156104315785670de0b6b3a76400006102078486611280565b600254919004906001600160a01b0316803b1561042d5761024391839189836040518096819582946307750c9f60e41b8452336004850161125e565b03925af1801561042257610409575b50505b60015460405161012081018181106001600160401b038211176103f557906007916040528281528860208201338152604083019860018060a01b031698898152606084019a60018060a01b03169a8b81526080850188815260a08601928a845260c08701948c8652604060e08901978089526101008a019b60018d52815280602052209751885560018060a01b03905116600188019060018060a01b031660018060a01b031982541617905560018060a01b03905116600287019060018060a01b031660018060a01b0319825416179055600386019160018060a01b039060018060a01b039051161660018060a01b031983541617825551151581549060ff60a01b9060a01b169060ff60a01b1916179055516004840155516005830155516006820155019051151560ff80198354169116179055600154946040519485526020850152604084015260608301526080820152817f5cd0df470ba8e8572cc9dabb9e1d0098966b977df977b62cd0768a8bc3ce00a960a03393a360001981146103e15760010160015580f35b634e487b7160e01b82526011600452602482fd5b634e487b7160e01b89526041600452602489fd5b81610413916111bb565b61041e578538610252565b8580fd5b6040513d84823e3d90fd5b8280fd5b60025486906001600160a01b0316803b15610493578160405180926307750c9f60e41b82528183816104688b8d336004850161125e565b03925af180156104225761047e575b5050610255565b81610488916111bb565b61041e578538610477565b5080fd5b60405162461bcd60e51b815260206004820152600d60248201526c496e76616c696420707269636560981b6044820152606490fd5b60405162461bcd60e51b815260206004820152600e60248201526d125b9d985b1a5908185b5bdd5b9d60921b6044820152606490fd5b8480fd5b503461011a57606036600319011261011a576105206111a5565b61052861118a565b604435916001600160a01b03831683036106b15760008051602061166e833981519152549260ff8460401c1615936001600160401b038116801590816106a9575b600114908161069f575b159081610696575b506106875767ffffffffffffffff19811660011760008051602061166e833981519152556105ca91908561065a575b506105b361155e565b6105bb61155e565b6105c4816112dd565b5061137d565b50600280546001600160a01b039283166001600160a01b03199182161790915560038054939092169216919091179055600180556106055780f35b60ff60401b1960008051602061166e833981519152541660008051602061166e833981519152557fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2602060405160018152a180f35b68ffffffffffffffffff1916680100000000000000011760008051602061166e83398151915255386105aa565b63f92ee8a960e01b8652600486fd5b9050153861057b565b303b159150610573565b869150610569565b8380fd5b503461011a578060031936011261011a5760408051916106d582846111bb565b60058352640352e302e360dc1b6020840152815192839160208352815191826020850152815b838110610718575050828201840152601f01601f19168101030190f35b6020828201810151888301880152879550016106fb565b503461011a57602036600319011261011a576040610120916004358152806020522080549060018060a01b036001820154169060018060a01b03600282015416600382015460ff600484015491600585015493826007600688015497015416966040519889526020890152604088015260018060a01b038116606088015260a01c161515608086015260a085015260c084015260e08301521515610100820152f35b503461011a578060031936011261011a57602090604051908152f35b503461011a57604036600319011261011a57604061080961118a565b91600435815260008051602061164e833981519152602052209060018060a01b0316600052602052602060ff604060002054166040519015158152f35b503461011a578060031936011261011a577f00000000000000000000000000000000000000000000000000000000000000006001600160a01b0316300361089f57602060405160008051602061162e8339815191528152f35b63703e46dd60e11b8152600490fd5b503461011a57602036600319011261011a5760043580825260208290526040822060018101546001600160a01b03163303610a6f57600781019081549160ff831615610a3757849260ff1916905561090f600582015460068301549061120d565b600382019160ff835460a01c166000146109cb57670de0b6b3a764000091600461093b92015490611280565b60025492546001600160a01b039384169316919004823b156106b15761097b928492836040518096819582946359508f8f60e01b8452336004850161125e565b03925af18015610422576109b6575b50505b33907fc0362da6f2ff36b382b34aec0814f6b3cdf89f5ef282a1d1f114d0c0b036d5968380a380f35b816109c0916111bb565b61049357813861098a565b600280549101546001600160a01b0391821693501690823b156106b157610a0c928492836040518096819582946359508f8f60e01b8452336004850161125e565b03925af1801561042257610a22575b505061098d565b81610a2c916111bb565b610493578138610a1b565b60405162461bcd60e51b815260206004820152601060248201526f416c726561647920696e61637469766560801b6044820152606490fd5b60405162461bcd60e51b815260206004820152600e60248201526d2737ba103cb7bab91037b93232b960911b6044820152606490fd5b50604036600319011261011a57610aba6111a5565b602435906001600160401b03821161042d573660238301121561042d5781600401359083610ae7836111f2565b93610af560405195866111bb565b8385526020850193366024828401011161042d57806024602093018637850101526001600160a01b037f000000000000000000000000000000000000000000000000000000000000000016308114908115610d28575b50610d195760008051602061160e833981519152845260008051602061164e83398151915260209081526040808620336000908152925290205460ff1615610cf4576040516352d1902d60e01b81526001600160a01b0382169390602081600481885afa869181610cbc575b50610bd057634c9c8ce360e01b86526004859052602486fd5b938460008051602061162e833981519152879603610caa5750823b15610c985760008051602061162e83398151915280546001600160a01b031916821790558491907fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b8380a2805115610c7d5761017d9382915190845af43d15610c75573d91610c59836111f2565b92610c6760405194856111bb565b83523d85602085013e61158c565b60609161158c565b5050505034610c895780f35b63b398979f60e01b8152600490fd5b634c9c8ce360e01b8552600452602484fd5b632a87526960e21b8652600452602485fd5b9091506020813d602011610cec575b81610cd8602093836111bb565b81010312610ce857519038610bb7565b8680fd5b3d9150610ccb565b63e2517d3f60e01b84523360045260008051602061160e833981519152602452604484fd5b63703e46dd60e11b8452600484fd5b60008051602061162e833981519152546001600160a01b03161415905038610b4b565b503461011a57604036600319011261011a57610d6561118a565b336001600160a01b03821603610d815761017d906004356114be565b63334bd91960e11b8252600482fd5b503461011a57604036600319011261011a5761017d600435610db061118a565b90610dbd6101738261123d565b611427565b503461011a578060031936011261011a576020600154604051908152f35b503461011a57602036600319011261011a576020610dff60043561123d565b604051908152f35b503461011a57604036600319011261011a57600435602435908083528260205260408320828452836020526040842090600781019060ff82541680611127575b156110f1576003810190815460ff8160a01c16806110df575b156110ac57600282019060018060a01b0382541660018060a01b03600288015416149081611091575b501561105c57600482015494600481015480961061102c578260058a9401958654966006830191610ebc8354809a61120d565b916005860193610ee8855494610ed860068a019687549061120d565b808210156110235750809c611230565b8155610ef58b8554611230565b845554905414611015575b5054905414611004575b6002546001928301549190920154925494546003546001600160a01b03968716969485169490811693928116929181169116803b1561041e5760e49386926040519889978896631424465560e01b885260048801526024870152604486015260648501528960848501528860a485015260c48401525af18015610ff957610fc0575b507f82877c5945532f956e6718f78f5606b7b5d8efef5e22121a3d9bf4e708873edd9160409182519182526020820152a380f35b9185610ff0604093977f82877c5945532f956e6718f78f5606b7b5d8efef5e22121a3d9bf4e708873edd956111bb565b95915091610f8c565b6040513d88823e3d90fd5b60078201805460ff19169055610f0a565b805460ff1916905538610f00565b9050809c611230565b60405162461bcd60e51b815260206004820152600860248201526709cde40dac2e8c6d60c31b6044820152606490fd5b60405162461bcd60e51b815260206004820152600d60248201526c0a0c2d2e440dad2e6dac2e8c6d609b1b6044820152606490fd5b60038701546001600160a01b03918216911614905038610e89565b60405162461bcd60e51b815260206004820152600b60248201526a57726f6e6720736964657360a81b6044820152606490fd5b5060ff600386015460a01c1615610e60565b60405162461bcd60e51b815260206004820152600e60248201526d24b730b1ba34bb329037b93232b960911b6044820152606490fd5b5060ff600784015416610e47565b9050346104935760203660031901126104935760043563ffffffff60e01b811680910361042d5760209250637965db0b60e01b8114908115611179575b5015158152f35b6301ffc9a760e01b14905038611172565b602435906001600160a01b03821682036111a057565b600080fd5b600435906001600160a01b03821682036111a057565b90601f801991011681019081106001600160401b038211176111dc57604052565b634e487b7160e01b600052604160045260246000fd5b6001600160401b0381116111dc57601f01601f191660200190565b9190820391821161121a57565b634e487b7160e01b600052601160045260246000fd5b9190820180921161121a57565b60005260008051602061164e83398151915260205260016040600020015490565b6001600160a01b03918216815291166020820152604081019190915260600190565b8181029291811591840414171561121a57565b600081815260008051602061164e8339815191526020908152604080832033845290915290205460ff16156112c55750565b63e2517d3f60e01b6000523360045260245260446000fd5b6001600160a01b03811660009081527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d602052604090205460ff16611377576001600160a01b031660008181527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d60205260408120805460ff191660011790553391906000805160206115ee8339815191528180a4600190565b50600090565b6001600160a01b03811660009081527fab71e3f32666744d246edff3f96e4bdafee2e9867098cdd118a979a7464786a8602052604090205460ff16611377576001600160a01b031660008181527fab71e3f32666744d246edff3f96e4bdafee2e9867098cdd118a979a7464786a860205260408120805460ff1916600117905533919060008051602061160e833981519152906000805160206115ee8339815191529080a4600190565b600081815260008051602061164e833981519152602090815260408083206001600160a01b038616845290915290205460ff166114b757600081815260008051602061164e833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19166001179055339291906000805160206115ee8339815191529080a4600190565b5050600090565b600081815260008051602061164e833981519152602090815260408083206001600160a01b038616845290915290205460ff16156114b757600081815260008051602061164e833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19169055339291907ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b9080a4600190565b60ff60008051602061166e8339815191525460401c161561157b57565b631afcd79f60e31b60005260046000fd5b906115b257508051156115a157602081519101fd5b63d6bda27560e01b60005260046000fd5b815115806115e4575b6115c3575090565b639996b31560e01b60009081526001600160a01b0391909116600452602490fd5b50803b156115bb56fe2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d189ab7a9244df0848122154315af71fe140f3db0fe014031783b0946b8c9d2e3360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc02dd7bc7dec4dceedda775e58dd541e08a116c6c53815c0bd028192f7b626800f0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a00a26469706673582212201657e2ec005a920175f7a0f5fbfb0aac0747d9b47e16f66308ca84780935533e64736f6c634300081c0033",
  "deployedBytecode": "0x608080604052600436101561001357600080fd5b600090813560e01c90816301ffc9a714611135575080631756353d14610e07578063248a9ca314610de05780632a58b33014610dc25780632f2ff15d14610d9057806336568abe14610d4b5780634f1ef28614610aa5578063514fcac7146108ae57806352d1902d1461084657806391d14854146107ed578063a217fddf146107d1578063a85c38ef1461072f578063ad3cb1cc146106b5578063c0c53b8b14610506578063c51ddf46146101aa578063d0fb020314610181578063d547741f14610146578063f72c0d8b1461011d5763fbfa77cf146100f257600080fd5b3461011a578060031936011261011a576002546040516001600160a01b039091168152602090f35b80fd5b503461011a578060031936011261011a57602060405160008051602061160e8339815191528152f35b503461011a57604036600319011261011a5761017d60043561016661118a565b906101786101738261123d565b611293565b6114be565b5080f35b503461011a578060031936011261011a576003546040516001600160a01b039091168152602090f35b503461011a5760a036600319011261011a576101c46111a5565b6101cc61118a565b9060443580151580820361050257606435906084359283156104cc57821561049757156104315785670de0b6b3a76400006102078486611280565b600254919004906001600160a01b0316803b1561042d5761024391839189836040518096819582946307750c9f60e41b8452336004850161125e565b03925af1801561042257610409575b50505b60015460405161012081018181106001600160401b038211176103f557906007916040528281528860208201338152604083019860018060a01b031698898152606084019a60018060a01b03169a8b81526080850188815260a08601928a845260c08701948c8652604060e08901978089526101008a019b60018d52815280602052209751885560018060a01b03905116600188019060018060a01b031660018060a01b031982541617905560018060a01b03905116600287019060018060a01b031660018060a01b0319825416179055600386019160018060a01b039060018060a01b039051161660018060a01b031983541617825551151581549060ff60a01b9060a01b169060ff60a01b1916179055516004840155516005830155516006820155019051151560ff80198354169116179055600154946040519485526020850152604084015260608301526080820152817f5cd0df470ba8e8572cc9dabb9e1d0098966b977df977b62cd0768a8bc3ce00a960a03393a360001981146103e15760010160015580f35b634e487b7160e01b82526011600452602482fd5b634e487b7160e01b89526041600452602489fd5b81610413916111bb565b61041e578538610252565b8580fd5b6040513d84823e3d90fd5b8280fd5b60025486906001600160a01b0316803b15610493578160405180926307750c9f60e41b82528183816104688b8d336004850161125e565b03925af180156104225761047e575b5050610255565b81610488916111bb565b61041e578538610477565b5080fd5b60405162461bcd60e51b815260206004820152600d60248201526c496e76616c696420707269636560981b6044820152606490fd5b60405162461bcd60e51b815260206004820152600e60248201526d125b9d985b1a5908185b5bdd5b9d60921b6044820152606490fd5b8480fd5b503461011a57606036600319011261011a576105206111a5565b61052861118a565b604435916001600160a01b03831683036106b15760008051602061166e833981519152549260ff8460401c1615936001600160401b038116801590816106a9575b600114908161069f575b159081610696575b506106875767ffffffffffffffff19811660011760008051602061166e833981519152556105ca91908561065a575b506105b361155e565b6105bb61155e565b6105c4816112dd565b5061137d565b50600280546001600160a01b039283166001600160a01b03199182161790915560038054939092169216919091179055600180556106055780f35b60ff60401b1960008051602061166e833981519152541660008051602061166e833981519152557fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2602060405160018152a180f35b68ffffffffffffffffff1916680100000000000000011760008051602061166e83398151915255386105aa565b63f92ee8a960e01b8652600486fd5b9050153861057b565b303b159150610573565b869150610569565b8380fd5b503461011a578060031936011261011a5760408051916106d582846111bb565b60058352640352e302e360dc1b6020840152815192839160208352815191826020850152815b838110610718575050828201840152601f01601f19168101030190f35b6020828201810151888301880152879550016106fb565b503461011a57602036600319011261011a576040610120916004358152806020522080549060018060a01b036001820154169060018060a01b03600282015416600382015460ff600484015491600585015493826007600688015497015416966040519889526020890152604088015260018060a01b038116606088015260a01c161515608086015260a085015260c084015260e08301521515610100820152f35b503461011a578060031936011261011a57602090604051908152f35b503461011a57604036600319011261011a57604061080961118a565b91600435815260008051602061164e833981519152602052209060018060a01b0316600052602052602060ff604060002054166040519015158152f35b503461011a578060031936011261011a577f00000000000000000000000000000000000000000000000000000000000000006001600160a01b0316300361089f57602060405160008051602061162e8339815191528152f35b63703e46dd60e11b8152600490fd5b503461011a57602036600319011261011a5760043580825260208290526040822060018101546001600160a01b03163303610a6f57600781019081549160ff831615610a3757849260ff1916905561090f600582015460068301549061120d565b600382019160ff835460a01c166000146109cb57670de0b6b3a764000091600461093b92015490611280565b60025492546001600160a01b039384169316919004823b156106b15761097b928492836040518096819582946359508f8f60e01b8452336004850161125e565b03925af18015610422576109b6575b50505b33907fc0362da6f2ff36b382b34aec0814f6b3cdf89f5ef282a1d1f114d0c0b036d5968380a380f35b816109c0916111bb565b61049357813861098a565b600280549101546001600160a01b0391821693501690823b156106b157610a0c928492836040518096819582946359508f8f60e01b8452336004850161125e565b03925af1801561042257610a22575b505061098d565b81610a2c916111bb565b610493578138610a1b565b60405162461bcd60e51b815260206004820152601060248201526f416c726561647920696e61637469766560801b6044820152606490fd5b60405162461bcd60e51b815260206004820152600e60248201526d2737ba103cb7bab91037b93232b960911b6044820152606490fd5b50604036600319011261011a57610aba6111a5565b602435906001600160401b03821161042d573660238301121561042d5781600401359083610ae7836111f2565b93610af560405195866111bb565b8385526020850193366024828401011161042d57806024602093018637850101526001600160a01b037f000000000000000000000000000000000000000000000000000000000000000016308114908115610d28575b50610d195760008051602061160e833981519152845260008051602061164e83398151915260209081526040808620336000908152925290205460ff1615610cf4576040516352d1902d60e01b81526001600160a01b0382169390602081600481885afa869181610cbc575b50610bd057634c9c8ce360e01b86526004859052602486fd5b938460008051602061162e833981519152879603610caa5750823b15610c985760008051602061162e83398151915280546001600160a01b031916821790558491907fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b8380a2805115610c7d5761017d9382915190845af43d15610c75573d91610c59836111f2565b92610c6760405194856111bb565b83523d85602085013e61158c565b60609161158c565b5050505034610c895780f35b63b398979f60e01b8152600490fd5b634c9c8ce360e01b8552600452602484fd5b632a87526960e21b8652600452602485fd5b9091506020813d602011610cec575b81610cd8602093836111bb565b81010312610ce857519038610bb7565b8680fd5b3d9150610ccb565b63e2517d3f60e01b84523360045260008051602061160e833981519152602452604484fd5b63703e46dd60e11b8452600484fd5b60008051602061162e833981519152546001600160a01b03161415905038610b4b565b503461011a57604036600319011261011a57610d6561118a565b336001600160a01b03821603610d815761017d906004356114be565b63334bd91960e11b8252600482fd5b503461011a57604036600319011261011a5761017d600435610db061118a565b90610dbd6101738261123d565b611427565b503461011a578060031936011261011a576020600154604051908152f35b503461011a57602036600319011261011a576020610dff60043561123d565b604051908152f35b503461011a57604036600319011261011a57600435602435908083528260205260408320828452836020526040842090600781019060ff82541680611127575b156110f1576003810190815460ff8160a01c16806110df575b156110ac57600282019060018060a01b0382541660018060a01b03600288015416149081611091575b501561105c57600482015494600481015480961061102c578260058a9401958654966006830191610ebc8354809a61120d565b916005860193610ee8855494610ed860068a019687549061120d565b808210156110235750809c611230565b8155610ef58b8554611230565b845554905414611015575b5054905414611004575b6002546001928301549190920154925494546003546001600160a01b03968716969485169490811693928116929181169116803b1561041e5760e49386926040519889978896631424465560e01b885260048801526024870152604486015260648501528960848501528860a485015260c48401525af18015610ff957610fc0575b507f82877c5945532f956e6718f78f5606b7b5d8efef5e22121a3d9bf4e708873edd9160409182519182526020820152a380f35b9185610ff0604093977f82877c5945532f956e6718f78f5606b7b5d8efef5e22121a3d9bf4e708873edd956111bb565b95915091610f8c565b6040513d88823e3d90fd5b60078201805460ff19169055610f0a565b805460ff1916905538610f00565b9050809c611230565b60405162461bcd60e51b815260206004820152600860248201526709cde40dac2e8c6d60c31b6044820152606490fd5b60405162461bcd60e51b815260206004820152600d60248201526c0a0c2d2e440dad2e6dac2e8c6d609b1b6044820152606490fd5b60038701546001600160a01b03918216911614905038610e89565b60405162461bcd60e51b815260206004820152600b60248201526a57726f6e6720736964657360a81b6044820152606490fd5b5060ff600386015460a01c1615610e60565b60405162461bcd60e51b815260206004820152600e60248201526d24b730b1ba34bb329037b93232b960911b6044820152606490fd5b5060ff600784015416610e47565b9050346104935760203660031901126104935760043563ffffffff60e01b811680910361042d5760209250637965db0b60e01b8114908115611179575b5015158152f35b6301ffc9a760e01b14905038611172565b602435906001600160a01b03821682036111a057565b600080fd5b600435906001600160a01b03821682036111a057565b90601f801991011681019081106001600160401b038211176111dc57604052565b634e487b7160e01b600052604160045260246000fd5b6001600160401b0381116111dc57601f01601f191660200190565b9190820391821161121a57565b634e487b7160e01b600052601160045260246000fd5b9190820180921161121a57565b60005260008051602061164e83398151915260205260016040600020015490565b6001600160a01b03918216815291166020820152604081019190915260600190565b8181029291811591840414171561121a57565b600081815260008051602061164e8339815191526020908152604080832033845290915290205460ff16156112c55750565b63e2517d3f60e01b6000523360045260245260446000fd5b6001600160a01b03811660009081527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d602052604090205460ff16611377576001600160a01b031660008181527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d60205260408120805460ff191660011790553391906000805160206115ee8339815191528180a4600190565b50600090565b6001600160a01b03811660009081527fab71e3f32666744d246edff3f96e4bdafee2e9867098cdd118a979a7464786a8602052604090205460ff16611377576001600160a01b031660008181527fab71e3f32666744d246edff3f96e4bdafee2e9867098cdd118a979a7464786a860205260408120805460ff1916600117905533919060008051602061160e833981519152906000805160206115ee8339815191529080a4600190565b600081815260008051602061164e833981519152602090815260408083206001600160a01b038616845290915290205460ff166114b757600081815260008051602061164e833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19166001179055339291906000805160206115ee8339815191529080a4600190565b5050600090565b600081815260008051602061164e833981519152602090815260408083206001600160a01b038616845290915290205460ff16156114b757600081815260008051602061164e833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19169055339291907ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b9080a4600190565b60ff60008051602061166e8339815191525460401c161561157b57565b631afcd79f60e31b60005260046000fd5b906115b257508051156115a157602081519101fd5b63d6bda27560e01b60005260046000fd5b815115806115e4575b6115c3575090565b639996b31560e01b60009081526001600160a01b0391909116600452602490fd5b50803b156115bb56fe2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d189ab7a9244df0848122154315af71fe140f3db0fe014031783b0946b8c9d2e3360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc02dd7bc7dec4dceedda775e58dd541e08a116c6c53815c0bd028192f7b626800f0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a00a26469706673582212201657e2ec005a920175f7a0f5fbfb0aac0747d9b47e16f66308ca84780935533e64736f6c634300081c0033",
  "linkReferences": {},
  "deployedLinkReferences": {}
}

export const PairRegistryArtifact = {
  "_format": "hh-sol-artifact-1",
  "contractName": "PairRegistry",
  "sourceName": "contracts/PairRegistry.sol",
  "abi": [
    {
      "inputs": [],
      "name": "AccessControlBadConfirmation",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        },
        {
          "internalType": "bytes32",
          "name": "neededRole",
          "type": "bytes32"
        }
      ],
      "name": "AccessControlUnauthorizedAccount",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "target",
          "type": "address"
        }
      ],
      "name": "AddressEmptyCode",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "implementation",
          "type": "address"
        }
      ],
      "name": "ERC1967InvalidImplementation",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "ERC1967NonPayable",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "FailedCall",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "InvalidInitialization",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "NotInitializing",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "UUPSUnauthorizedCallContext",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "slot",
          "type": "bytes32"
        }
      ],
      "name": "UUPSUnsupportedProxiableUUID",
      "type": "error"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "uint64",
          "name": "version",
          "type": "uint64"
        }
      ],
      "name": "Initialized",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "pairId",
          "type": "bytes32"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "base",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "quote",
          "type": "address"
        }
      ],
      "name": "PairAdded",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "pairId",
          "type": "bytes32"
        }
      ],
      "name": "PairDeactivated",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "previousAdminRole",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "newAdminRole",
          "type": "bytes32"
        }
      ],
      "name": "RoleAdminChanged",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "account",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "sender",
          "type": "address"
        }
      ],
      "name": "RoleGranted",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "account",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "sender",
          "type": "address"
        }
      ],
      "name": "RoleRevoked",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "implementation",
          "type": "address"
        }
      ],
      "name": "Upgraded",
      "type": "event"
    },
    {
      "inputs": [],
      "name": "DEFAULT_ADMIN_ROLE",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "PAIR_MANAGER_ROLE",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "UPGRADER_ROLE",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "UPGRADE_INTERFACE_VERSION",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "base",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "quote",
          "type": "address"
        }
      ],
      "name": "addPair",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "pairId",
          "type": "bytes32"
        }
      ],
      "name": "deactivatePair",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "pairId",
          "type": "bytes32"
        }
      ],
      "name": "getPair",
      "outputs": [
        {
          "components": [
            {
              "internalType": "address",
              "name": "base",
              "type": "address"
            },
            {
              "internalType": "address",
              "name": "quote",
              "type": "address"
            },
            {
              "internalType": "bool",
              "name": "active",
              "type": "bool"
            }
          ],
          "internalType": "struct PairRegistry.Pair",
          "name": "",
          "type": "tuple"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        }
      ],
      "name": "getRoleAdmin",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
      ],
      "name": "grantRole",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
      ],
      "name": "hasRole",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "admin",
          "type": "address"
        }
      ],
      "name": "initialize",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "pairIds",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "name": "pairs",
      "outputs": [
        {
          "internalType": "address",
          "name": "base",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "quote",
          "type": "address"
        },
        {
          "internalType": "bool",
          "name": "active",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "proxiableUUID",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "callerConfirmation",
          "type": "address"
        }
      ],
      "name": "renounceRole",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
      ],
      "name": "revokeRole",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes4",
          "name": "interfaceId",
          "type": "bytes4"
        }
      ],
      "name": "supportsInterface",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "newImplementation",
          "type": "address"
        },
        {
          "internalType": "bytes",
          "name": "data",
          "type": "bytes"
        }
      ],
      "name": "upgradeToAndCall",
      "outputs": [],
      "stateMutability": "payable",
      "type": "function"
    }
  ],
  "bytecode": "0x60a08060405234602957306080526111fc908161002f8239608051818181610741015261083d0152f35b600080fdfe608080604052600436101561001357600080fd5b60003560e01c90816301ffc9a714610b945750806316f3125414610ae2578063248a9ca314610abc5780632f2ff15d14610a8b57806336568abe14610a455780634f1ef286146107c15780635227ffdf1461079857806352d1902d1461072e578063673e0481146106da57806391d1485414610680578063979a4dbd14610648578063a217fddf1461062c578063ad3cb1cc146105b0578063b6f3e08714610343578063b8e5303d146102ae578063c4d66de81461014b578063d547741f146101135763f72c0d8b146100e557600080fd5b3461010e57600036600319011261010e5760206040516000805160206110e78339815191528152f35b600080fd5b3461010e57604036600319011261010e57610149600435610132610be7565b9061014461013f82610c9b565b610d0a565b610f97565b005b3461010e57602036600319011261010e57610164610bfd565b6000805160206111a78339815191525460ff8160401c1615916001600160401b038216801590816102a6575b600114908161029c575b159081610293575b506102825767ffffffffffffffff1982166001176000805160206111a7833981519152556101fa9183610255575b506101d9611037565b6101e1611037565b6101ea81610d54565b506101f481610df4565b50610e7a565b5061020157005b60ff60401b196000805160206111a783398151915254166000805160206111a7833981519152557fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2602060405160018152a1005b68ffffffffffffffffff191668010000000000000001176000805160206111a783398151915255836101d0565b63f92ee8a960e01b60005260046000fd5b905015846101a2565b303b15915061019a565b849150610190565b3461010e57602036600319011261010e576000604080516102ce81610c13565b82815282602082015201526004356000526000602052606060406000206040516102f781610c13565b81546001600160a01b0390811680835260019390930154808216602080850191825260a09290921c60ff1615156040948501908152845195865290519092169084015251151590820152f35b3461010e57604036600319011261010e5761035c610bfd565b610364610be7565b9061036d610cbc565b6001600160a01b038116908115158061059e575b15610568576001600160a01b03831692828414610523576040516001600160601b0319606093841b8116602083019081529290931b909216603483015260288252906103ce604882610c2e565b5190209081600052600060205260ff60016040600020015460a01c166104e8576040516103fa81610c13565b8181526020808201858152600160408085018281526000888152948590529320935184546001600160a01b0319166001600160a01b039182161785559151938101805493516001600160a81b0319909416949092169390931791151560a01b60ff60a01b169190911790555492600160401b8410156104d257604083927fa696bed63f44f4cdb01a2bddcf16e7b22979444d35594ad592e19bb74116b5ea926104ab87600160209901600155610c6a565b81549060031b9087821b91600019901b1916179055825191825286820152a2604051908152f35b634e487b7160e01b600052604160045260246000fd5b60405162461bcd60e51b81526020600482015260136024820152725061697220616c72656164792065786973747360681b6044820152606490fd5b60405162461bcd60e51b815260206004820152601d60248201527f4261736520616e642071756f74652063616e6e6f742062652073616d650000006044820152606490fd5b60405162461bcd60e51b815260206004820152600e60248201526d496e76616c696420746f6b656e7360901b6044820152606490fd5b506001600160a01b0383161515610381565b3461010e57600036600319011261010e5760408051906105d08183610c2e565b60058252640352e302e360dc1b6020830152805180926020825280519081602084015260005b8281106106155750506000828201840152601f01601f19168101030190f35b6020828201810151878301870152869450016105f6565b3461010e57600036600319011261010e57602060405160008152f35b3461010e57602036600319011261010e5760043560015481101561010e57610671602091610c6a565b90549060031b1c604051908152f35b3461010e57604036600319011261010e57610699610be7565b60043560005260008051602061112783398151915260205260406000209060018060a01b0316600052602052602060ff604060002054166040519015158152f35b3461010e57602036600319011261010e5760043560005260006020526060604060002060ff6001808060a01b0383541692015460405192835260018060a01b038116602084015260a01c1615156040820152f35b3461010e57600036600319011261010e577f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031630036107875760206040516000805160206111078339815191528152f35b63703e46dd60e11b60005260046000fd5b3461010e57600036600319011261010e5760206040516000805160206111478339815191528152f35b604036600319011261010e576107d5610bfd565b602435906001600160401b03821161010e573660238301121561010e5781600401359061080182610c4f565b9161080f6040519384610c2e565b8083526020830193366024838301011161010e57816000926024602093018737840101526001600160a01b037f000000000000000000000000000000000000000000000000000000000000000016308114908115610a22575b5061078757336000908152600080516020611167833981519152602052604090205460ff16156109fb576040516352d1902d60e01b81526001600160a01b0382169390602081600481885afa600091816109c7575b506108d75784634c9c8ce360e01b60005260045260246000fd5b806000805160206111078339815191528692036109b35750823b1561099f5760008051602061110783398151915280546001600160a01b031916821790557fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b600080a28251156109845760008091610149945190845af43d1561097c573d9161095f83610c4f565b9261096d6040519485610c2e565b83523d6000602085013e611065565b606091611065565b5050503461098e57005b63b398979f60e01b60005260046000fd5b634c9c8ce360e01b60005260045260246000fd5b632a87526960e21b60005260045260246000fd5b9091506020813d6020116109f3575b816109e360209383610c2e565b8101031261010e575190866108bd565b3d91506109d6565b63e2517d3f60e01b600052336004526000805160206110e783398151915260245260446000fd5b600080516020611107833981519152546001600160a01b03161415905084610868565b3461010e57604036600319011261010e57610a5e610be7565b336001600160a01b03821603610a7a5761014990600435610f97565b63334bd91960e11b60005260046000fd5b3461010e57604036600319011261010e57610149600435610aaa610be7565b90610ab761013f82610c9b565b610f00565b3461010e57602036600319011261010e576020610ada600435610c9b565b604051908152f35b3461010e57602036600319011261010e57600435610afe610cbc565b80600052600060205260ff60016040600020015460a01c1615610b5d576000818152602081905260408120600101805460ff60a01b191690557fe95580eec9b6d1cb67a787ba69978f54e065b40d6024b69fabdd59822c95c4459080a2005b60405162461bcd60e51b815260206004820152600f60248201526e50616972206e6f742061637469766560881b6044820152606490fd5b3461010e57602036600319011261010e576004359063ffffffff60e01b821680920361010e57602091637965db0b60e01b8114908115610bd6575b5015158152f35b6301ffc9a760e01b14905083610bcf565b602435906001600160a01b038216820361010e57565b600435906001600160a01b038216820361010e57565b606081019081106001600160401b038211176104d257604052565b90601f801991011681019081106001600160401b038211176104d257604052565b6001600160401b0381116104d257601f01601f191660200190565b600154811015610c8557600160005260206000200190600090565b634e487b7160e01b600052603260045260246000fd5b60005260008051602061112783398151915260205260016040600020015490565b336000908152600080516020611187833981519152602052604090205460ff1615610ce357565b63e2517d3f60e01b6000523360045260008051602061114783398151915260245260446000fd5b60008181526000805160206111278339815191526020908152604080832033845290915290205460ff1615610d3c5750565b63e2517d3f60e01b6000523360045260245260446000fd5b6001600160a01b03811660009081527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d602052604090205460ff16610dee576001600160a01b031660008181527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d60205260408120805460ff191660011790553391906000805160206110c78339815191528180a4600190565b50600090565b6001600160a01b0381166000908152600080516020611167833981519152602052604090205460ff16610dee576001600160a01b0316600081815260008051602061116783398151915260205260408120805460ff191660011790553391906000805160206110e7833981519152906000805160206110c78339815191529080a4600190565b6001600160a01b0381166000908152600080516020611187833981519152602052604090205460ff16610dee576001600160a01b0316600081815260008051602061118783398151915260205260408120805460ff19166001179055339190600080516020611147833981519152906000805160206110c78339815191529080a4600190565b6000818152600080516020611127833981519152602090815260408083206001600160a01b038616845290915290205460ff16610f90576000818152600080516020611127833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19166001179055339291906000805160206110c78339815191529080a4600190565b5050600090565b6000818152600080516020611127833981519152602090815260408083206001600160a01b038616845290915290205460ff1615610f90576000818152600080516020611127833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19169055339291907ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b9080a4600190565b60ff6000805160206111a78339815191525460401c161561105457565b631afcd79f60e31b60005260046000fd5b9061108b575080511561107a57602081519101fd5b63d6bda27560e01b60005260046000fd5b815115806110bd575b61109c575090565b639996b31560e01b60009081526001600160a01b0391909116600452602490fd5b50803b1561109456fe2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d189ab7a9244df0848122154315af71fe140f3db0fe014031783b0946b8c9d2e3360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc02dd7bc7dec4dceedda775e58dd541e08a116c6c53815c0bd028192f7b626800bfc33180c082fc651e2363d121dadc3cff82859f0158d8d093f14dcc08f070efab71e3f32666744d246edff3f96e4bdafee2e9867098cdd118a979a7464786a81f54dec5d15e3e8ef033ad3de335f9d2850adea45707e6adbd8b564c39b0d4c7f0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a00a264697066735822122045c32517cd599bd20aaf3858343f2877c740335bbc5eb9e9fc186bc15faab6aa64736f6c634300081c0033",
  "deployedBytecode": "0x608080604052600436101561001357600080fd5b60003560e01c90816301ffc9a714610b945750806316f3125414610ae2578063248a9ca314610abc5780632f2ff15d14610a8b57806336568abe14610a455780634f1ef286146107c15780635227ffdf1461079857806352d1902d1461072e578063673e0481146106da57806391d1485414610680578063979a4dbd14610648578063a217fddf1461062c578063ad3cb1cc146105b0578063b6f3e08714610343578063b8e5303d146102ae578063c4d66de81461014b578063d547741f146101135763f72c0d8b146100e557600080fd5b3461010e57600036600319011261010e5760206040516000805160206110e78339815191528152f35b600080fd5b3461010e57604036600319011261010e57610149600435610132610be7565b9061014461013f82610c9b565b610d0a565b610f97565b005b3461010e57602036600319011261010e57610164610bfd565b6000805160206111a78339815191525460ff8160401c1615916001600160401b038216801590816102a6575b600114908161029c575b159081610293575b506102825767ffffffffffffffff1982166001176000805160206111a7833981519152556101fa9183610255575b506101d9611037565b6101e1611037565b6101ea81610d54565b506101f481610df4565b50610e7a565b5061020157005b60ff60401b196000805160206111a783398151915254166000805160206111a7833981519152557fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2602060405160018152a1005b68ffffffffffffffffff191668010000000000000001176000805160206111a783398151915255836101d0565b63f92ee8a960e01b60005260046000fd5b905015846101a2565b303b15915061019a565b849150610190565b3461010e57602036600319011261010e576000604080516102ce81610c13565b82815282602082015201526004356000526000602052606060406000206040516102f781610c13565b81546001600160a01b0390811680835260019390930154808216602080850191825260a09290921c60ff1615156040948501908152845195865290519092169084015251151590820152f35b3461010e57604036600319011261010e5761035c610bfd565b610364610be7565b9061036d610cbc565b6001600160a01b038116908115158061059e575b15610568576001600160a01b03831692828414610523576040516001600160601b0319606093841b8116602083019081529290931b909216603483015260288252906103ce604882610c2e565b5190209081600052600060205260ff60016040600020015460a01c166104e8576040516103fa81610c13565b8181526020808201858152600160408085018281526000888152948590529320935184546001600160a01b0319166001600160a01b039182161785559151938101805493516001600160a81b0319909416949092169390931791151560a01b60ff60a01b169190911790555492600160401b8410156104d257604083927fa696bed63f44f4cdb01a2bddcf16e7b22979444d35594ad592e19bb74116b5ea926104ab87600160209901600155610c6a565b81549060031b9087821b91600019901b1916179055825191825286820152a2604051908152f35b634e487b7160e01b600052604160045260246000fd5b60405162461bcd60e51b81526020600482015260136024820152725061697220616c72656164792065786973747360681b6044820152606490fd5b60405162461bcd60e51b815260206004820152601d60248201527f4261736520616e642071756f74652063616e6e6f742062652073616d650000006044820152606490fd5b60405162461bcd60e51b815260206004820152600e60248201526d496e76616c696420746f6b656e7360901b6044820152606490fd5b506001600160a01b0383161515610381565b3461010e57600036600319011261010e5760408051906105d08183610c2e565b60058252640352e302e360dc1b6020830152805180926020825280519081602084015260005b8281106106155750506000828201840152601f01601f19168101030190f35b6020828201810151878301870152869450016105f6565b3461010e57600036600319011261010e57602060405160008152f35b3461010e57602036600319011261010e5760043560015481101561010e57610671602091610c6a565b90549060031b1c604051908152f35b3461010e57604036600319011261010e57610699610be7565b60043560005260008051602061112783398151915260205260406000209060018060a01b0316600052602052602060ff604060002054166040519015158152f35b3461010e57602036600319011261010e5760043560005260006020526060604060002060ff6001808060a01b0383541692015460405192835260018060a01b038116602084015260a01c1615156040820152f35b3461010e57600036600319011261010e577f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031630036107875760206040516000805160206111078339815191528152f35b63703e46dd60e11b60005260046000fd5b3461010e57600036600319011261010e5760206040516000805160206111478339815191528152f35b604036600319011261010e576107d5610bfd565b602435906001600160401b03821161010e573660238301121561010e5781600401359061080182610c4f565b9161080f6040519384610c2e565b8083526020830193366024838301011161010e57816000926024602093018737840101526001600160a01b037f000000000000000000000000000000000000000000000000000000000000000016308114908115610a22575b5061078757336000908152600080516020611167833981519152602052604090205460ff16156109fb576040516352d1902d60e01b81526001600160a01b0382169390602081600481885afa600091816109c7575b506108d75784634c9c8ce360e01b60005260045260246000fd5b806000805160206111078339815191528692036109b35750823b1561099f5760008051602061110783398151915280546001600160a01b031916821790557fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b600080a28251156109845760008091610149945190845af43d1561097c573d9161095f83610c4f565b9261096d6040519485610c2e565b83523d6000602085013e611065565b606091611065565b5050503461098e57005b63b398979f60e01b60005260046000fd5b634c9c8ce360e01b60005260045260246000fd5b632a87526960e21b60005260045260246000fd5b9091506020813d6020116109f3575b816109e360209383610c2e565b8101031261010e575190866108bd565b3d91506109d6565b63e2517d3f60e01b600052336004526000805160206110e783398151915260245260446000fd5b600080516020611107833981519152546001600160a01b03161415905084610868565b3461010e57604036600319011261010e57610a5e610be7565b336001600160a01b03821603610a7a5761014990600435610f97565b63334bd91960e11b60005260046000fd5b3461010e57604036600319011261010e57610149600435610aaa610be7565b90610ab761013f82610c9b565b610f00565b3461010e57602036600319011261010e576020610ada600435610c9b565b604051908152f35b3461010e57602036600319011261010e57600435610afe610cbc565b80600052600060205260ff60016040600020015460a01c1615610b5d576000818152602081905260408120600101805460ff60a01b191690557fe95580eec9b6d1cb67a787ba69978f54e065b40d6024b69fabdd59822c95c4459080a2005b60405162461bcd60e51b815260206004820152600f60248201526e50616972206e6f742061637469766560881b6044820152606490fd5b3461010e57602036600319011261010e576004359063ffffffff60e01b821680920361010e57602091637965db0b60e01b8114908115610bd6575b5015158152f35b6301ffc9a760e01b14905083610bcf565b602435906001600160a01b038216820361010e57565b600435906001600160a01b038216820361010e57565b606081019081106001600160401b038211176104d257604052565b90601f801991011681019081106001600160401b038211176104d257604052565b6001600160401b0381116104d257601f01601f191660200190565b600154811015610c8557600160005260206000200190600090565b634e487b7160e01b600052603260045260246000fd5b60005260008051602061112783398151915260205260016040600020015490565b336000908152600080516020611187833981519152602052604090205460ff1615610ce357565b63e2517d3f60e01b6000523360045260008051602061114783398151915260245260446000fd5b60008181526000805160206111278339815191526020908152604080832033845290915290205460ff1615610d3c5750565b63e2517d3f60e01b6000523360045260245260446000fd5b6001600160a01b03811660009081527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d602052604090205460ff16610dee576001600160a01b031660008181527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d60205260408120805460ff191660011790553391906000805160206110c78339815191528180a4600190565b50600090565b6001600160a01b0381166000908152600080516020611167833981519152602052604090205460ff16610dee576001600160a01b0316600081815260008051602061116783398151915260205260408120805460ff191660011790553391906000805160206110e7833981519152906000805160206110c78339815191529080a4600190565b6001600160a01b0381166000908152600080516020611187833981519152602052604090205460ff16610dee576001600160a01b0316600081815260008051602061118783398151915260205260408120805460ff19166001179055339190600080516020611147833981519152906000805160206110c78339815191529080a4600190565b6000818152600080516020611127833981519152602090815260408083206001600160a01b038616845290915290205460ff16610f90576000818152600080516020611127833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19166001179055339291906000805160206110c78339815191529080a4600190565b5050600090565b6000818152600080516020611127833981519152602090815260408083206001600160a01b038616845290915290205460ff1615610f90576000818152600080516020611127833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19169055339291907ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b9080a4600190565b60ff6000805160206111a78339815191525460401c161561105457565b631afcd79f60e31b60005260046000fd5b9061108b575080511561107a57602081519101fd5b63d6bda27560e01b60005260046000fd5b815115806110bd575b61109c575090565b639996b31560e01b60009081526001600160a01b0391909116600452602490fd5b50803b1561109456fe2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d189ab7a9244df0848122154315af71fe140f3db0fe014031783b0946b8c9d2e3360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc02dd7bc7dec4dceedda775e58dd541e08a116c6c53815c0bd028192f7b626800bfc33180c082fc651e2363d121dadc3cff82859f0158d8d093f14dcc08f070efab71e3f32666744d246edff3f96e4bdafee2e9867098cdd118a979a7464786a81f54dec5d15e3e8ef033ad3de335f9d2850adea45707e6adbd8b564c39b0d4c7f0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a00a264697066735822122045c32517cd599bd20aaf3858343f2877c740335bbc5eb9e9fc186bc15faab6aa64736f6c634300081c0033",
  "linkReferences": {},
  "deployedLinkReferences": {}
}
export const VaultArtifacts = {
  "_format": "hh-sol-artifact-1",
  "contractName": "Vault",
  "sourceName": "contracts/Vault.sol",
  "abi": [
    {
      "inputs": [],
      "name": "AccessControlBadConfirmation",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        },
        {
          "internalType": "bytes32",
          "name": "neededRole",
          "type": "bytes32"
        }
      ],
      "name": "AccessControlUnauthorizedAccount",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "target",
          "type": "address"
        }
      ],
      "name": "AddressEmptyCode",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "implementation",
          "type": "address"
        }
      ],
      "name": "ERC1967InvalidImplementation",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "ERC1967NonPayable",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "FailedCall",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "InvalidInitialization",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "NotInitializing",
      "type": "error"
    },
    {
      "inputs": [],
      "name": "UUPSUnauthorizedCallContext",
      "type": "error"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "slot",
          "type": "bytes32"
        }
      ],
      "name": "UUPSUnsupportedProxiableUUID",
      "type": "error"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "user",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "token",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "Deposited",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "uint64",
          "name": "version",
          "type": "uint64"
        }
      ],
      "name": "Initialized",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "user",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "token",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "Locked",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "previousAdminRole",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "newAdminRole",
          "type": "bytes32"
        }
      ],
      "name": "RoleAdminChanged",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "account",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "sender",
          "type": "address"
        }
      ],
      "name": "RoleGranted",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "account",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "sender",
          "type": "address"
        }
      ],
      "name": "RoleRevoked",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "maker",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "taker",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "base",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "quote",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "price",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "Settled",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "user",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "token",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "Unlocked",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "implementation",
          "type": "address"
        }
      ],
      "name": "Upgraded",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "address",
          "name": "user",
          "type": "address"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "token",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "Withdrawn",
      "type": "event"
    },
    {
      "inputs": [],
      "name": "DEFAULT_ADMIN_ROLE",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "ORDERBOOK_ROLE",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "UPGRADER_ROLE",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "UPGRADE_INTERFACE_VERSION",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "balances",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "token",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "deposit",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        }
      ],
      "name": "getRoleAdmin",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
      ],
      "name": "grantRole",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
      ],
      "name": "hasRole",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "admin",
          "type": "address"
        }
      ],
      "name": "initialize",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "user",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "token",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "lock",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "lockedBalances",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "proxiableUUID",
      "outputs": [
        {
          "internalType": "bytes32",
          "name": "",
          "type": "bytes32"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "callerConfirmation",
          "type": "address"
        }
      ],
      "name": "renounceRole",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes32",
          "name": "role",
          "type": "bytes32"
        },
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
      ],
      "name": "revokeRole",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "maker",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "taker",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "base",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "quote",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "price",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        },
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "settle",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "bytes4",
          "name": "interfaceId",
          "type": "bytes4"
        }
      ],
      "name": "supportsInterface",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "user",
          "type": "address"
        },
        {
          "internalType": "address",
          "name": "token",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "unlock",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "newImplementation",
          "type": "address"
        },
        {
          "internalType": "bytes",
          "name": "data",
          "type": "bytes"
        }
      ],
      "name": "upgradeToAndCall",
      "outputs": [],
      "stateMutability": "payable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "token",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "withdraw",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ],
  "bytecode": "0x60a08060405234602957306080526114b1908161002f8239608051818181610798015261086b0152f35b600080fdfe608080604052600436101561001357600080fd5b60003560e01c90816301ffc9a714610e5c575080631424465514610c1d578063248a9ca314610bf75780632f2ff15d14610bc657806336568abe14610b8057806347e7ef2414610a735780634f1ef286146107ef57806352d1902d1461078557806352e5b7e41461073457806359508f8f146106355780637750c9f01461055657806391d14854146104fc578063a217fddf146104e0578063ad3cb1cc14610464578063c23f001f14610415578063c4d66de8146102bc578063d3ac00c214610281578063d547741f14610249578063f3fef3a3146101295763f72c0d8b146100fb57600080fd5b346101245760003660031901126101245760206040516000805160206113dc8339815191528152f35b600080fd5b3461012457604036600319011261012457610142610eaf565b60243590336000526000602052604060002060018060a01b038216600052602052610174826040600020541015610fd0565b336000526000602052604060002060018060a01b03821660005260205260406000206101a1838254610f7d565b905560405163a9059cbb60e01b8152336004820152602481018390526001600160a01b039190911691906020816044816000875af1801561023d57610210575b506040519081527fd1c19fbcd4551a5edfb66d43d2e337c04837afda3482b42bdf569a8fccdae5fb60203392a3005b6102319060203d602011610236575b6102298183610ef1565b810190610fb8565b6101e1565b503d61021f565b6040513d6000823e3d90fd5b346101245760403660031901126101245761027f600435610268610ec5565b9061027a61027582610f97565b611085565b61128c565b005b346101245760003660031901126101245760206040517fe7d7e4bf430fa940e5a18beda68ad1833bb0bb84161df1150cd5a705786bf6e78152f35b34610124576020366003190112610124576102d5610eaf565b60008051602061145c8339815191525460ff8160401c1615916001600160401b0382168015908161040d575b6001149081610403575b1590816103fa575b506103e95767ffffffffffffffff19821660011760008051602061145c8339815191525561036191836103bc575b5061034a61132c565b61035261132c565b61035b816110cf565b5061116f565b5061036857005b60ff60401b1960008051602061145c833981519152541660008051602061145c833981519152557fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2602060405160018152a1005b68ffffffffffffffffff1916680100000000000000011760008051602061145c8339815191525583610341565b63f92ee8a960e01b60005260046000fd5b90501584610313565b303b15915061030b565b849150610301565b346101245760403660031901126101245761042e610eaf565b610436610ec5565b6001600160a01b03918216600090815260208181526040808320949093168252928352819020549051908152f35b346101245760003660031901126101245760408051906104848183610ef1565b60058252640352e302e360dc1b6020830152805180926020825280519081602084015260005b8281106104c95750506000828201840152601f01601f19168101030190f35b6020828201810151878301870152869450016104aa565b3461012457600036600319011261012457602060405160008152f35b3461012457604036600319011261012457610515610ec5565b60043560005260008051602061141c83398151915260205260406000209060018060a01b0316600052602052602060ff604060002054166040519015158152f35b34610124577f989eaa915cbb416ea3d6f9a63b1a3de51770c7674b11fe21ecdf76b4e1d13910602061058736610f43565b9391610594939193611013565b60018060a01b0316928360005260008252604060002060018060a01b03821660005282526105c9856040600020541015610fd0565b600084815280835260408082206001600160a01b03841683528452902080546105f3908790610f7d565b905560008481526001835260408082206001600160a01b0384168352845290208054610620908790610f8a565b90556040519485526001600160a01b031693a3005b346101245761064336610f43565b9161064c611013565b60018060a01b031690816000526001602052604060002060018060a01b03821660005260205282604060002054106106f95760207fe6e0ef9cd056ca98561ca60e347ada61e1ede2f1142a078951b7a52e1e508e60918360005260018252604060002060018060a01b038216600052825260406000206106cd868254610f7d565b9055600084815280835260408082206001600160a01b0384168352845290208054610620908790610f8a565b60405162461bcd60e51b8152602060048201526013602482015272125b9cdd59999a58da595b9d081b1bd8dad959606a1b6044820152606490fd5b346101245760403660031901126101245761074d610eaf565b610755610ec5565b6001600160a01b039182166000908152600160209081526040808320949093168252928352819020549051908152f35b34610124576000366003190112610124577f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031630036107de5760206040516000805160206113fc8339815191528152f35b63703e46dd60e11b60005260046000fd5b604036600319011261012457610803610eaf565b602435906001600160401b03821161012457366023830112156101245781600401359061082f82610f28565b9161083d6040519384610ef1565b8083526020830193366024838301011161012457816000926024602093018737840101526001600160a01b037f000000000000000000000000000000000000000000000000000000000000000016308114908115610a50575b506107de5733600090815260008051602061143c833981519152602052604090205460ff1615610a29576040516352d1902d60e01b81526001600160a01b0382169390602081600481885afa600091816109f5575b506109055784634c9c8ce360e01b60005260045260246000fd5b806000805160206113fc8339815191528692036109e15750823b156109cd576000805160206113fc83398151915280546001600160a01b031916821790557fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b600080a28251156109b2576000809161027f945190845af43d156109aa573d9161098d83610f28565b9261099b6040519485610ef1565b83523d6000602085013e61135a565b60609161135a565b505050346109bc57005b63b398979f60e01b60005260046000fd5b634c9c8ce360e01b60005260045260246000fd5b632a87526960e21b60005260045260246000fd5b9091506020813d602011610a21575b81610a1160209383610ef1565b81010312610124575190866108eb565b3d9150610a04565b63e2517d3f60e01b600052336004526000805160206113dc83398151915260245260446000fd5b6000805160206113fc833981519152546001600160a01b03161415905084610896565b3461012457604036600319011261012457610a8c610eaf565b602435908115610b4d576040516323b872dd60e01b8152336004820152306024820152604481018390526001600160a01b039190911691906020816064816000875af1801561023d57610b30575b503360005260006020526040600020826000526020526040600020610b00828254610f8a565b90556040519081527f8752a472e571a816aea92eec8dae9baf628e840f4929fbcc2d155e6233ff68a760203392a3005b610b489060203d602011610236576102298183610ef1565b610ada565b60405162461bcd60e51b815260206004820152600b60248201526a16995c9bc8185b5bdd5b9d60aa1b6044820152606490fd5b3461012457604036600319011261012457610b99610ec5565b336001600160a01b03821603610bb55761027f9060043561128c565b63334bd91960e11b60005260046000fd5b346101245760403660031901126101245761027f600435610be5610ec5565b90610bf261027582610f97565b6111f5565b34610124576020366003190112610124576020610c15600435610f97565b604051908152f35b346101245760e036600319011261012457610c36610eaf565b610c3e610ec5565b6044356001600160a01b0381169290839003610124576064356001600160a01b0381169190829003610124576084359360a435610c79610edb565b50610c82611013565b858102818104871482151715610e4657670de0b6b3a764000090049260018060a01b0316948560005260016020526040600020836000526020528160406000205410610e09578560005260016020526040600020836000526020526040600020610ced838254610f7d565b905560018060a01b0316958660005260006020526040600020836000526020526040600020610d1d838254610f8a565b90558660005260016020526040600020856000526020528360406000205410610dcb577f29dccaf8a4346834e0ebcd2ebd16e3829e3734e13c14aa1fdc858c9d5631a60b946080948860005260016020526040600020826000526020526040600020610d8a828254610f7d565b9055876000526000602052604060002082600052602052610db16040600020918254610f8a565b9055604051938452602084015260408301526060820152a3005b60405162461bcd60e51b815260206004820152601660248201527515185ad95c881c5d5bdd19481b9bdd081b1bd8dad95960521b6044820152606490fd5b60405162461bcd60e51b815260206004820152601560248201527413585ad95c8818985cd9481b9bdd081b1bd8dad959605a1b6044820152606490fd5b634e487b7160e01b600052601160045260246000fd5b34610124576020366003190112610124576004359063ffffffff60e01b821680920361012457602091637965db0b60e01b8114908115610e9e575b5015158152f35b6301ffc9a760e01b14905083610e97565b600435906001600160a01b038216820361012457565b602435906001600160a01b038216820361012457565b60c435906001600160a01b038216820361012457565b90601f801991011681019081106001600160401b03821117610f1257604052565b634e487b7160e01b600052604160045260246000fd5b6001600160401b038111610f1257601f01601f191660200190565b6060906003190112610124576004356001600160a01b038116810361012457906024356001600160a01b0381168103610124579060443590565b91908203918211610e4657565b91908201809211610e4657565b60005260008051602061141c83398151915260205260016040600020015490565b90816020910312610124575180151581036101245790565b15610fd757565b60405162461bcd60e51b8152602060048201526014602482015273496e73756666696369656e742062616c616e636560601b6044820152606490fd5b3360009081527f7aa6414f83b312df5488faea9629d4f64cc23d0fc7d834a8b81abb141630446b602052604090205460ff161561104c57565b63e2517d3f60e01b600052336004527fe7d7e4bf430fa940e5a18beda68ad1833bb0bb84161df1150cd5a705786bf6e760245260446000fd5b600081815260008051602061141c8339815191526020908152604080832033845290915290205460ff16156110b75750565b63e2517d3f60e01b6000523360045260245260446000fd5b6001600160a01b03811660009081527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d602052604090205460ff16611169576001600160a01b031660008181527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d60205260408120805460ff191660011790553391906000805160206113bc8339815191528180a4600190565b50600090565b6001600160a01b038116600090815260008051602061143c833981519152602052604090205460ff16611169576001600160a01b0316600081815260008051602061143c83398151915260205260408120805460ff191660011790553391906000805160206113dc833981519152906000805160206113bc8339815191529080a4600190565b600081815260008051602061141c833981519152602090815260408083206001600160a01b038616845290915290205460ff1661128557600081815260008051602061141c833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19166001179055339291906000805160206113bc8339815191529080a4600190565b5050600090565b600081815260008051602061141c833981519152602090815260408083206001600160a01b038616845290915290205460ff161561128557600081815260008051602061141c833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19169055339291907ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b9080a4600190565b60ff60008051602061145c8339815191525460401c161561134957565b631afcd79f60e31b60005260046000fd5b90611380575080511561136f57602081519101fd5b63d6bda27560e01b60005260046000fd5b815115806113b2575b611391575090565b639996b31560e01b60009081526001600160a01b0391909116600452602490fd5b50803b1561138956fe2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d189ab7a9244df0848122154315af71fe140f3db0fe014031783b0946b8c9d2e3360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc02dd7bc7dec4dceedda775e58dd541e08a116c6c53815c0bd028192f7b626800ab71e3f32666744d246edff3f96e4bdafee2e9867098cdd118a979a7464786a8f0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a00a2646970667358221220c44ea341d45b5ca73927a6e49525798bf9e0496b67bc361d6a485b5b76e1c98764736f6c634300081c0033",
  "deployedBytecode": "0x608080604052600436101561001357600080fd5b60003560e01c90816301ffc9a714610e5c575080631424465514610c1d578063248a9ca314610bf75780632f2ff15d14610bc657806336568abe14610b8057806347e7ef2414610a735780634f1ef286146107ef57806352d1902d1461078557806352e5b7e41461073457806359508f8f146106355780637750c9f01461055657806391d14854146104fc578063a217fddf146104e0578063ad3cb1cc14610464578063c23f001f14610415578063c4d66de8146102bc578063d3ac00c214610281578063d547741f14610249578063f3fef3a3146101295763f72c0d8b146100fb57600080fd5b346101245760003660031901126101245760206040516000805160206113dc8339815191528152f35b600080fd5b3461012457604036600319011261012457610142610eaf565b60243590336000526000602052604060002060018060a01b038216600052602052610174826040600020541015610fd0565b336000526000602052604060002060018060a01b03821660005260205260406000206101a1838254610f7d565b905560405163a9059cbb60e01b8152336004820152602481018390526001600160a01b039190911691906020816044816000875af1801561023d57610210575b506040519081527fd1c19fbcd4551a5edfb66d43d2e337c04837afda3482b42bdf569a8fccdae5fb60203392a3005b6102319060203d602011610236575b6102298183610ef1565b810190610fb8565b6101e1565b503d61021f565b6040513d6000823e3d90fd5b346101245760403660031901126101245761027f600435610268610ec5565b9061027a61027582610f97565b611085565b61128c565b005b346101245760003660031901126101245760206040517fe7d7e4bf430fa940e5a18beda68ad1833bb0bb84161df1150cd5a705786bf6e78152f35b34610124576020366003190112610124576102d5610eaf565b60008051602061145c8339815191525460ff8160401c1615916001600160401b0382168015908161040d575b6001149081610403575b1590816103fa575b506103e95767ffffffffffffffff19821660011760008051602061145c8339815191525561036191836103bc575b5061034a61132c565b61035261132c565b61035b816110cf565b5061116f565b5061036857005b60ff60401b1960008051602061145c833981519152541660008051602061145c833981519152557fc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2602060405160018152a1005b68ffffffffffffffffff1916680100000000000000011760008051602061145c8339815191525583610341565b63f92ee8a960e01b60005260046000fd5b90501584610313565b303b15915061030b565b849150610301565b346101245760403660031901126101245761042e610eaf565b610436610ec5565b6001600160a01b03918216600090815260208181526040808320949093168252928352819020549051908152f35b346101245760003660031901126101245760408051906104848183610ef1565b60058252640352e302e360dc1b6020830152805180926020825280519081602084015260005b8281106104c95750506000828201840152601f01601f19168101030190f35b6020828201810151878301870152869450016104aa565b3461012457600036600319011261012457602060405160008152f35b3461012457604036600319011261012457610515610ec5565b60043560005260008051602061141c83398151915260205260406000209060018060a01b0316600052602052602060ff604060002054166040519015158152f35b34610124577f989eaa915cbb416ea3d6f9a63b1a3de51770c7674b11fe21ecdf76b4e1d13910602061058736610f43565b9391610594939193611013565b60018060a01b0316928360005260008252604060002060018060a01b03821660005282526105c9856040600020541015610fd0565b600084815280835260408082206001600160a01b03841683528452902080546105f3908790610f7d565b905560008481526001835260408082206001600160a01b0384168352845290208054610620908790610f8a565b90556040519485526001600160a01b031693a3005b346101245761064336610f43565b9161064c611013565b60018060a01b031690816000526001602052604060002060018060a01b03821660005260205282604060002054106106f95760207fe6e0ef9cd056ca98561ca60e347ada61e1ede2f1142a078951b7a52e1e508e60918360005260018252604060002060018060a01b038216600052825260406000206106cd868254610f7d565b9055600084815280835260408082206001600160a01b0384168352845290208054610620908790610f8a565b60405162461bcd60e51b8152602060048201526013602482015272125b9cdd59999a58da595b9d081b1bd8dad959606a1b6044820152606490fd5b346101245760403660031901126101245761074d610eaf565b610755610ec5565b6001600160a01b039182166000908152600160209081526040808320949093168252928352819020549051908152f35b34610124576000366003190112610124577f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031630036107de5760206040516000805160206113fc8339815191528152f35b63703e46dd60e11b60005260046000fd5b604036600319011261012457610803610eaf565b602435906001600160401b03821161012457366023830112156101245781600401359061082f82610f28565b9161083d6040519384610ef1565b8083526020830193366024838301011161012457816000926024602093018737840101526001600160a01b037f000000000000000000000000000000000000000000000000000000000000000016308114908115610a50575b506107de5733600090815260008051602061143c833981519152602052604090205460ff1615610a29576040516352d1902d60e01b81526001600160a01b0382169390602081600481885afa600091816109f5575b506109055784634c9c8ce360e01b60005260045260246000fd5b806000805160206113fc8339815191528692036109e15750823b156109cd576000805160206113fc83398151915280546001600160a01b031916821790557fbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b600080a28251156109b2576000809161027f945190845af43d156109aa573d9161098d83610f28565b9261099b6040519485610ef1565b83523d6000602085013e61135a565b60609161135a565b505050346109bc57005b63b398979f60e01b60005260046000fd5b634c9c8ce360e01b60005260045260246000fd5b632a87526960e21b60005260045260246000fd5b9091506020813d602011610a21575b81610a1160209383610ef1565b81010312610124575190866108eb565b3d9150610a04565b63e2517d3f60e01b600052336004526000805160206113dc83398151915260245260446000fd5b6000805160206113fc833981519152546001600160a01b03161415905084610896565b3461012457604036600319011261012457610a8c610eaf565b602435908115610b4d576040516323b872dd60e01b8152336004820152306024820152604481018390526001600160a01b039190911691906020816064816000875af1801561023d57610b30575b503360005260006020526040600020826000526020526040600020610b00828254610f8a565b90556040519081527f8752a472e571a816aea92eec8dae9baf628e840f4929fbcc2d155e6233ff68a760203392a3005b610b489060203d602011610236576102298183610ef1565b610ada565b60405162461bcd60e51b815260206004820152600b60248201526a16995c9bc8185b5bdd5b9d60aa1b6044820152606490fd5b3461012457604036600319011261012457610b99610ec5565b336001600160a01b03821603610bb55761027f9060043561128c565b63334bd91960e11b60005260046000fd5b346101245760403660031901126101245761027f600435610be5610ec5565b90610bf261027582610f97565b6111f5565b34610124576020366003190112610124576020610c15600435610f97565b604051908152f35b346101245760e036600319011261012457610c36610eaf565b610c3e610ec5565b6044356001600160a01b0381169290839003610124576064356001600160a01b0381169190829003610124576084359360a435610c79610edb565b50610c82611013565b858102818104871482151715610e4657670de0b6b3a764000090049260018060a01b0316948560005260016020526040600020836000526020528160406000205410610e09578560005260016020526040600020836000526020526040600020610ced838254610f7d565b905560018060a01b0316958660005260006020526040600020836000526020526040600020610d1d838254610f8a565b90558660005260016020526040600020856000526020528360406000205410610dcb577f29dccaf8a4346834e0ebcd2ebd16e3829e3734e13c14aa1fdc858c9d5631a60b946080948860005260016020526040600020826000526020526040600020610d8a828254610f7d565b9055876000526000602052604060002082600052602052610db16040600020918254610f8a565b9055604051938452602084015260408301526060820152a3005b60405162461bcd60e51b815260206004820152601660248201527515185ad95c881c5d5bdd19481b9bdd081b1bd8dad95960521b6044820152606490fd5b60405162461bcd60e51b815260206004820152601560248201527413585ad95c8818985cd9481b9bdd081b1bd8dad959605a1b6044820152606490fd5b634e487b7160e01b600052601160045260246000fd5b34610124576020366003190112610124576004359063ffffffff60e01b821680920361012457602091637965db0b60e01b8114908115610e9e575b5015158152f35b6301ffc9a760e01b14905083610e97565b600435906001600160a01b038216820361012457565b602435906001600160a01b038216820361012457565b60c435906001600160a01b038216820361012457565b90601f801991011681019081106001600160401b03821117610f1257604052565b634e487b7160e01b600052604160045260246000fd5b6001600160401b038111610f1257601f01601f191660200190565b6060906003190112610124576004356001600160a01b038116810361012457906024356001600160a01b0381168103610124579060443590565b91908203918211610e4657565b91908201809211610e4657565b60005260008051602061141c83398151915260205260016040600020015490565b90816020910312610124575180151581036101245790565b15610fd757565b60405162461bcd60e51b8152602060048201526014602482015273496e73756666696369656e742062616c616e636560601b6044820152606490fd5b3360009081527f7aa6414f83b312df5488faea9629d4f64cc23d0fc7d834a8b81abb141630446b602052604090205460ff161561104c57565b63e2517d3f60e01b600052336004527fe7d7e4bf430fa940e5a18beda68ad1833bb0bb84161df1150cd5a705786bf6e760245260446000fd5b600081815260008051602061141c8339815191526020908152604080832033845290915290205460ff16156110b75750565b63e2517d3f60e01b6000523360045260245260446000fd5b6001600160a01b03811660009081527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d602052604090205460ff16611169576001600160a01b031660008181527fb7db2dd08fcb62d0c9e08c51941cae53c267786a0b75803fb7960902fc8ef97d60205260408120805460ff191660011790553391906000805160206113bc8339815191528180a4600190565b50600090565b6001600160a01b038116600090815260008051602061143c833981519152602052604090205460ff16611169576001600160a01b0316600081815260008051602061143c83398151915260205260408120805460ff191660011790553391906000805160206113dc833981519152906000805160206113bc8339815191529080a4600190565b600081815260008051602061141c833981519152602090815260408083206001600160a01b038616845290915290205460ff1661128557600081815260008051602061141c833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19166001179055339291906000805160206113bc8339815191529080a4600190565b5050600090565b600081815260008051602061141c833981519152602090815260408083206001600160a01b038616845290915290205460ff161561128557600081815260008051602061141c833981519152602090815260408083206001600160a01b0395909516808452949091528120805460ff19169055339291907ff6391f5c32d9c69d2a47ea670b442974b53935d1edc7fd64eb21e047a839171b9080a4600190565b60ff60008051602061145c8339815191525460401c161561134957565b631afcd79f60e31b60005260046000fd5b90611380575080511561136f57602081519101fd5b63d6bda27560e01b60005260046000fd5b815115806113b2575b611391575090565b639996b31560e01b60009081526001600160a01b0391909116600452602490fd5b50803b1561138956fe2f8788117e7eff1d82e926ec794901d17c78024a50270940304540a733656f0d189ab7a9244df0848122154315af71fe140f3db0fe014031783b0946b8c9d2e3360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc02dd7bc7dec4dceedda775e58dd541e08a116c6c53815c0bd028192f7b626800ab71e3f32666744d246edff3f96e4bdafee2e9867098cdd118a979a7464786a8f0c57e16840df040f15088dc2f81fe391c3923bec73e23a9662efc9c229c6a00a2646970667358221220c44ea341d45b5ca73927a6e49525798bf9e0496b67bc361d6a485b5b76e1c98764736f6c634300081c0033",
  "linkReferences": {},
  "deployedLinkReferences": {}
}


