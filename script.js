// script.js - FINAL ROBUST VERSION

document.addEventListener("DOMContentLoaded", () => {
  // --- GLOBAL STATE ---
  let provider, signer, contract;

  // --- UI HELPER FUNCTIONS ---
  const showStatus = (element, message, type) => {
    if (!element) return;
    element.textContent = message;
    element.className = `status ${type}`;
  };

  const setLoading = (button, isLoading) => {
    if (!button) return;
    if (isLoading) {
      button.disabled = true;
      button.dataset.originalText = button.innerHTML;
      button.innerHTML = '<div class="spinner"></div> Please wait...';
    } else {
      button.disabled = false;
      if (button.dataset.originalText) {
        button.innerHTML = button.dataset.originalText;
      }
    }
  };

  // --- WEB3 CORE FUNCTION ---
  const connectWallet = async () => {
    const connectButton = document.getElementById("connect-wallet");
    if (!connectButton) return;

    if (typeof window.ethereum === "undefined") {
      alert("MetaMask is not installed. Please install it to use this dApp.");
      connectButton.textContent = "MetaMask Not Found";
      return;
    }

    try {
      await window.ethereum.request({ method: "eth_requestAccounts" });
      provider = new ethers.providers.Web3Provider(window.ethereum);
      signer = provider.getSigner();
      contract = new ethers.Contract(contractAddress, contractAbi, signer);

      const address = await signer.getAddress();
      connectButton.textContent = `🟢 Connected: ${address.substring(
        0,
        6
      )}...${address.substring(address.length - 4)}`;
      connectButton.classList.add("connected");
      console.log("Wallet connected and contract initialized.");
    } catch (error) {
      console.error("Wallet connection failed:", error);
      connectButton.textContent = "🔴 Connection Failed";
    }
  };

  // --- PAGE-SPECIFIC LOGIC ---

  // MANUFACTURER PAGE
  const registerForm = document.getElementById("register-drug-form");
  if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!contract) {
        alert("Please connect your wallet first.");
        return;
      }

      const button = event.target.querySelector("button");
      const statusEl = document.getElementById("register-status");
      const drugName = event.target.elements.drugName.value;
      const manufacturerName = event.target.elements.manufacturerName.value;
      const batchNumber = event.target.elements.batchNumber.value;

      setLoading(button, true);
      showStatus(statusEl, "Awaiting signature in MetaMask...", "pending");

      try {
        const tx = await contract.registerDrug(
          drugName,
          manufacturerName,
          batchNumber
        );
        showStatus(
          statusEl,
          `Transaction sent! Waiting for confirmation...`,
          "pending"
        );
        await tx.wait();
        const newDrugId = await contract.drugCount();
        showStatus(
          statusEl,
          `✅ Success! Drug registered with ID: ${newDrugId.toString()}`,
          "success"
        );
        event.target.reset();
      } catch (error) {
        console.error("Registration failed:", error);
        showStatus(
          statusEl,
          `🔴 Error: ${error.data?.message || error.message}`,
          "error"
        );
      } finally {
        setLoading(button, false);
      }
    });
  }

  const transferForm = document.getElementById("transfer-drug-form");
  if (transferForm) {
    transferForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!contract) {
        alert("Please connect your wallet first.");
        return;
      }

      const button = event.target.querySelector("button");
      const statusEl = document.getElementById("transfer-status");
      const drugId = event.target.elements.transferDrugId.value;
      const distributorAddress = event.target.elements.distributorAddress.value;

      setLoading(button, true);
      showStatus(statusEl, "Awaiting signature in MetaMask...", "pending");

      try {
        const tx = await contract.transferToDistributor(
          drugId,
          distributorAddress
        );
        showStatus(
          statusEl,
          `Transaction sent! Waiting for confirmation...`,
          "pending"
        );
        await tx.wait();
        showStatus(
          statusEl,
          "✅ Success! Transfer logged on the blockchain.",
          "success"
        );
        event.target.reset();
      } catch (error) {
        console.error("Transfer failed:", error);
        showStatus(
          statusEl,
          `🔴 Error: ${error.data?.message || error.message}`,
          "error"
        );
      } finally {
        setLoading(button, false);
      }
    });
  }

  // VERIFICATION PAGE
  const verifyButton = document.getElementById("verify-button");
  if (verifyButton) {
    verifyButton.addEventListener("click", async () => {
      // **THE KEY CHANGE IS HERE**
      // We now require the wallet to be connected to read data.
      // This uses the already established, reliable provider from MetaMask.
      if (!contract) {
        alert("Please connect your wallet to verify a drug.");
        return;
      }

      const button = document.getElementById("verify-button");
      const input = document.getElementById("drugIdInput");
      const resultEl = document.getElementById("verification-result");
      const drugId = input.value;

      if (!drugId) {
        alert("Please enter a Drug ID.");
        return;
      }

      setLoading(button, true);
      resultEl.innerHTML = `<p>Querying the blockchain...</p>`;

      try {
        // We use the global 'contract' object which is already connected and working.
        const details = await contract.getDrugDetails(drugId);
        if (!details.isRegistered) {
          throw new Error(
            `No drug with ID #${drugId} exists on the blockchain.`
          );
        }

        const history = await contract.getDrugHistory(drugId);

        let historyHtml = `
                    <h3 style="color: var(--success-color);">✅ Verified Authentic</h3>
                    <div class="drug-details">
                        <p><strong>Drug ID:</strong> ${details.id.toString()}</p>
                        <p><strong>Name:</strong> ${details.name}</p>
                        <p><strong>Manufacturer:</strong> ${
                          details.manufacturer
                        }</p>
                        <p><strong>Batch Number:</strong> ${details.batchNumber.toString()}</p>
                    </div>
                    <h4>Supply Chain History:</h4>
                    <ul class="timeline">`;

        const statusMap = [
          "Manufactured",
          "With Distributor",
          "With Retailer",
          "Sold to Consumer",
        ];
        history
          .slice()
          .reverse()
          .forEach((entry) => {
            const date = new Date(entry.timestamp * 1000).toLocaleString();
            const statusText = statusMap[entry.status] || "Unknown";
            // Correctly display the 'to' address for transfers, and 'from' for manufacturing
            const actorAddress = entry.status === 0 ? entry.from : entry.to;
            historyHtml += `
                        <li>
                            <p><strong>Status: ${statusText}</strong></p>
                            <p class="small">Timestamp: ${date}</p>
                            <p class="small">Owner: ${actorAddress}</p>
                        </li>`;
          });

        historyHtml += `</ul>`;
        resultEl.innerHTML = historyHtml;
      } catch (error) {
        console.error("Verification failed:", error);
        resultEl.innerHTML = `<h3 style="color: var(--error-color);">❌ Verification Failed</h3><p>${
          error.message || "Could not retrieve data."
        }</p>`;
      } finally {
        setLoading(button, false);
      }
    });
  }

  // --- INITIALIZE ALL PAGES ---
  const connectWalletButton = document.getElementById("connect-wallet");
  if (connectWalletButton) {
    connectWalletButton.addEventListener("click", connectWallet);
  }
});