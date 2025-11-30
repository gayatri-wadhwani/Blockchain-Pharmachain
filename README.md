# PharmaChain: A Blockchain-Based Pharmaceutical Supply Chain

**PharmaChain** is a decentralized application (dApp) built on the blockchain to combat the proliferation of counterfeit drugs. It provides a transparent, immutable, and verifiable ledger for tracking pharmaceuticals from the manufacturer to the consumer, ensuring authenticity and restoring trust in the supply chain.

This project was developed as a case study to demonstrate the practical application of blockchain technology, smart contracts, and wallet integration in solving real-world problems.
---

## 🚀 Core Features

-   **Guaranteed Authenticity:** Only the contract owner (the manufacturer) can register new drugs, creating a secure "digital birth certificate" for each product.
-   **Immutable Audit Trail:** Every transfer of custody is logged as a permanent transaction on the blockchain, creating a complete and unalterable history.
-   **Decentralized Verification:** Anyone (pharmacists, regulators, consumers) can independently verify a drug's authenticity without needing to trust a central company or database.
-   **User-Friendly Interface:** A simple web interface allows stakeholders to interact with the blockchain easily, with a QR code system for instant public verification.

---

## 🛠️ Technology Stack

-   **Blockchain:** RSK (Rootstock) Testnet
-   **Smart Contract:** Solidity `^0.8.0`
-   **Development Environment:** Remix IDE
-   **Local Blockchain:** Ganache
-   **Wallet Interface:** MetaMask
-   **Front-End:** HTML, CSS, JavaScript
-   **Web3 Library:** Ethers.js (v5)

---

## ⚙️ Getting Started: Running the Project Locally

Follow these steps to set up and run the PharmaChain dApp on your local machine.

### Prerequisites

-   [Node.js](https://nodejs.org/ ) installed.
-   A web browser with the [MetaMask](https://metamask.io/ ) extension installed.
-   A code editor like [VS Code](https://code.visualstudio.com/ ) with the **Live Server** extension.

### Step 1: Clone the Repository

```bash
git clone https://github.com/gayatri-wadhwani/Blockchain-Pharmachain.git
cd Blockchain-Pharmachain
```

### Step 2: Set Up Your Blockchain Environment

1.  **Open MetaMask** and add the **RSK Testnet** network:
    -   **Network Name:** RSK Testnet
    -   **RPC URL:** `https://public-node.testnet.rsk.co`
    -   **Chain ID:** `31`
    -   **Symbol:** `tRBTC`
    -   **Explorer:** `https://explorer.testnet.rsk.co`

2.  **Get Test Tokens:** Use the [RSK Faucet](https://faucet.rsk.co/ ) to get free `tRBTC` for your MetaMask account. You will need this to pay for gas fees.

### Step 3: Deploy the Smart Contract

1.  **Open Remix IDE** in your browser.
2.  Create a new file `PharmaChain.sol` and copy the contents of the provided smart contract into it.
3.  Go to the "Solidity Compiler" tab, select compiler version `0.8.x`, and click **Compile**.
4.  Go to the "Deploy & Run Transactions" tab.
    -   Change the **ENVIRONMENT** to **"Injected Provider - MetaMask"**.
    -   MetaMask will pop up; connect your account.
    -   Ensure your network in MetaMask is set to "RSK Testnet".
5.  Click the **Deploy** button. Approve the transaction in MetaMask.
6.  Once deployed, copy the **Contract Address**.

### Step 4: Configure and Run the Front-End

1.  **Open `config.js`** in your code editor.
2.  Find the `contractAddress` variable and **paste the address you copied** in the previous step.
3.  Save the file.
4.  In VS Code, right-click on `index.html` and select **"Open with Live Server"**.

Your browser will open the PharmaChain dApp, and it is now fully connected to your deployed contract on the RSK Testnet!

---

## 📂 Repository Contents

-   `/PharmaChain.sol`: The all-in-one Solidity smart contract.
-   `/index.html`: The main landing page.
-   `/manufacturer.html`: The portal for manufacturers to register and transfer drugs.
-   `/verify.html`: The public portal for verifying a drug's authenticity.
-   `/style.css`: The stylesheet for the dApp.
-   `/script.js`: The JavaScript file containing all the front-end logic and blockchain interaction code.
-   `/config.js`: The JavaScript file containing all configurations.
-   `/Blockchain-62-PharmaChain.pptx`: The detailed project report and presentation.
-   `/Blockchain-CaseStudy-PharmaChain.mp4`: [The detailed project implementation video.](https://drive.google.com/file/d/11M-g2ywKcfjvVu2uIlHPm0-b4AYwLiED/view?usp=sharing)