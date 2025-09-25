

# TokenForge: The Aptos Token Launchpad

TokenForge is a robust, full-stack platform for the seamless creation, deployment, and management of fungible tokens on the Aptos blockchain. It provides a comprehensive suite of tools for developers and creators to launch custom tokens through an intuitive user interface, backed by a powerful and secure backend architecture.

-----

## Table of Contents

  - [Key Features](https://www.google.com/search?q=%23key-features)
  - [Technology Stack](https://www.google.com/search?q=%23technology-stack)
  - [Project Architecture](https://www.google.com/search?q=%23project-architecture)
  - [Getting Started](https://www.google.com/search?q=%23getting-started)
      - [Prerequisites](https://www.google.com/search?q=%23prerequisites)
      - [Installation](https://www.google.com/search?q=%23installation)
      - [Running the Application](https://www.google.com/search?q=%23running-the-application)
  - [Core Workflow](https://www.google.com/search?q=%23core-workflow)
  - [Contributing](https://www.google.com/search?q=%23contributing)
  - [License](https://www.google.com/search?q=%23license)

-----

## Key Features

  - **Effortless Token Creation**: Design and deploy custom fungible tokens with an intuitive, guided interface, abstracting away the complexities of smart contract interaction.
  - **Comprehensive Customization**: Define all essential token parameters, including name, symbol, description, icon, and total supply.
  - **Real-time Analytics Dashboard**: Monitor key on-chain metrics for all listed tokens, including live price data, market capitalization, 24-hour volume, liquidity, and holder distribution.
  - **Dedicated Token Pages**: Each token receives a unique, shareable page displaying its metadata and a dedicated section for creators to post project updates.
  - **Seamless Aptos Integration**: Direct deployment and interaction with the Aptos blockchain using smart contracts written in the Move language.
  - **Built-in DEX Integration**: Facilitates immediate trading and liquidity for newly created tokens through an integration with the Liquidswap protocol.

-----

## Technology Stack

The platform is built using a modern, scalable technology stack:

| Component      | Technology                                    |
| -------------- | --------------------------------------------- |
| **Frontend** | Next.js, React.js, Tailwind CSS               |
| **Backend** | Node.js, Express                              |
| **Blockchain** | Aptos Network, Move (Smart Contract Language) |

-----

## Project Architecture

The repository is organized into two primary packages: a backend service and a frontend client.

```
/
├── backend/        # Node.js API and Aptos smart contract integration
├── frontend/       # Next.js client application
└── README.md
```

-----

## Getting Started

Follow these instructions to set up and run the project in your local development environment.

### Prerequisites

Ensure you have the following software installed on your system:

  - Node.js (v16.0 or later)
  - NPM or Yarn package manager
  - Aptos CLI
  - Petra Wallet browser extension (or another compatible Aptos wallet)

### Installation

1.  **Clone the Repository**

    ```sh
    git clone https://github.com/patelvishal1401/TokenForge.git
    cd TokenForge
    ```

2.  **Install Backend Dependencies**

    ```sh
    cd backend
    npm install
    ```

3.  **Install Frontend Dependencies**

    ```sh
    cd ../frontend
    npm install
    ```

### Running the Application

Both the backend and frontend servers must be running concurrently.

1.  **Start the Backend Server**

    ```sh
    # From the /backend directory
    npm run dev
    ```

2.  **Start the Frontend Development Server**

    ```sh
    # From the /frontend directory
    npm run dev
    ```

The application will be accessible at `http://localhost:3000`.

-----

## Core Workflow

1.  **Token Creation**: Navigate to the "Create Token" page and complete the form with your token's metadata. Connect your Aptos wallet and submit the transaction to deploy the token contract.
2.  **Token Exploration**: The main dashboard lists all tokens created through the platform. Select any token to navigate to its dedicated page.
3.  **Data Analysis**: On the token page, review real-time market data, view the holder distribution, and read project updates posted by the creator.
4.  **Trading**: Use the integrated "Trade on Liquidswap" button to be redirected to the corresponding liquidity pool to trade the token.

-----

## Contributing

Contributions are welcome. Please fork the repository, create a new feature branch, and submit a pull request for review. For major changes, please open an issue first to discuss what you would like to change.

-----

## License

This project is licensed under the MIT License. See the [LICENSE](https://www.google.com/search?q=LICENSE) file for more details.