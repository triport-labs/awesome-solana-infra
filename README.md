<p align="center"><img src="https://raw.githubusercontent.com/triport-labs/.github/main/profile/assets/banner-9-networks.png" alt="Triport" width="100%"></p>

<!-- The required centered brand banner is also counted as a heading by awesome-lint 2.3.0. -->
<!--lint ignore awesome-heading-->
# Awesome Solana Infra [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

Solana infrastructure connects applications to the network through RPC, streaming data, transaction delivery, indexing, and validator operations.

Start in under a minute: choose a category below, open a project's documentation, and check its supported clusters and authentication requirements. For example, pair an RPC provider with a transaction simulator for an application backend, or a Geyser stream with an indexer for an event pipeline.

Entries describe public capabilities, not endorsements or commercial relationships. Services and documentation are checked for reachable public pages; open-source projects must also have a default-branch commit within the last 18 months and must not be archived. The contribution guidelines explain selection and verification.

## Contents

- [RPC Providers](#rpc-providers)
- [Yellowstone gRPC / Geyser](#yellowstone-grpc--geyser)
- [Shreds & Low-Latency Data](#shreds--low-latency-data)
- [Transaction Landing](#transaction-landing)
- [Indexers & Data APIs](#indexers--data-apis)
- [Explorers](#explorers)
- [SDKs & Libraries](#sdks--libraries)
- [Validators & Ops Tooling](#validators--ops-tooling)
- [Monitoring](#monitoring)
- [Learning](#learning)
- [Tools](#tools)

## RPC Providers

- [Alchemy](https://www.alchemy.com/solana) - Managed Solana RPC endpoints and application APIs.
- [Ankr](https://www.ankr.com/rpc/solana/) - Shared and dedicated Solana RPC access.
- [Blockdaemon](https://docs.blockdaemon.com/docs/rpc-api) - Managed nodes and Solana infrastructure services.
- [Chainstack](https://chainstack.com/build-better-with-solana/) - Managed Solana RPC nodes with deployment options.
- [dRPC](https://drpc.org/chainlist/solana) - Solana RPC access through a multi-provider routing service.
- [GetBlock](https://getblock.io/nodes/sol/) - Hosted Solana RPC nodes for application integration.
- [Helius](https://www.helius.dev/docs/rpc/overview) - Solana RPC endpoints with additional developer APIs.
- [NodeReal](https://nodereal.io/) - Managed RPC infrastructure with Solana support.
- [NowNodes](https://nownodes.io/nodes/solana-sol) - Hosted Solana nodes and RPC access.
- [OnFinality](https://onfinality.io/) - Managed node infrastructure and onchain API access.
- [PublicNode](https://solana.publicnode.com/) - Public Solana RPC endpoints and connection information.
- [QuickNode](https://www.quicknode.com/chains/sol) - Managed Solana RPC endpoints and developer services.
- [Syndica](https://syndica.io/) - Solana RPC infrastructure and data services.
- [Tatum](https://tatum.io/chain/solana) - Solana node access through a developer platform.
- [Triport](https://triport.io/docs/sol) - Solana JSON-RPC and WebSocket access with API-key authentication.
- [Triton One](https://triton.one/) - Solana RPC infrastructure for application and data workloads.

## Yellowstone gRPC / Geyser

- [Chainstack Yellowstone gRPC](https://docs.chainstack.com/docs/yellowstone-grpc-geyser-plugin) - Managed subscriptions to Solana validator updates using Yellowstone.
- [Dragon's Mouth](https://docs.triton.one/project-yellowstone/dragons-mouth-grpc-subscriptions) - Triton's documentation for filtered Yellowstone subscriptions.
- [Geyser Plugin Interface](https://docs.anza.xyz/validator/geyser/) - Validator plugin interface for account, transaction, and block notifications.
- [Helius LaserStream](https://www.helius.dev/docs/laserstream) - Managed Solana gRPC streams with filtering and replay support.
- [QuickNode Yellowstone gRPC](https://www.quicknode.com/docs/solana/yellowstone-grpc/overview) - Yellowstone streaming access and subscription documentation.
- [Triport gRPC](https://triport.io/docs/streaming/sol-grpc) - Yellowstone-compatible streams for slots, accounts, transactions, and blocks.
- [Yellowstone gRPC](https://github.com/rpcpool/yellowstone-grpc) - Open-source Geyser plugin, protocol definitions, and streaming clients.
- [Yellowstone gRPC Examples](https://github.com/rpcpool/yellowstone-grpc/tree/master/examples) - Client examples for building filtered Yellowstone subscriptions.

## Shreds & Low-Latency Data

- [bloXroute Solana Streams](https://docs.bloxroute.com/solana/trader-api) - Streaming and transaction interfaces for Solana trading applications.
- [DoubleZero Edge](https://doublezero.xyz/edge) - Shred distribution service for consuming Solana block data.
- [Helius Preprocessed Transactions](https://www.helius.dev/docs/shred-delivery/preprocessed-transactions) - Decoded transaction delivery before execution metadata is available.
- [Helius Shred Delivery](https://www.helius.dev/shreds) - Raw Solana shred delivery for custom decoding pipelines.
- [Shyft RabbitStream](https://shyft.to/solana-shreds-rabbitstream) - Shred-derived streams of Solana transactions for application ingestion.
- [Solana Turbine](https://docs.anza.xyz/consensus/turbine-block-propagation/) - Technical explanation of Solana's block propagation protocol.

## Transaction Landing

- [bloXroute Transaction Submission](https://docs.bloxroute.com/solana/trader-api/api-endpoints/core-endpoints) - Transaction submission API for Solana trading workflows.
- [Compute Budget](https://solana.com/docs/core/fees) - Documentation of compute limits and prioritization fees.
- [getRecentPrioritizationFees](https://solana.com/docs/rpc/http/getrecentprioritizationfees) - Standard RPC method for retrieving recent prioritization-fee samples.
- [Helius Priority Fee API](https://www.helius.dev/docs/priority-fee-api) - Fee-estimation API for constructing Solana transactions.
- [Helius Sender](https://www.helius.dev/docs/sending-transactions/sender) - Transaction submission service with integration guidance.
- [Jito Bundles](https://docs.jito.wtf/lowlatencytxnsend/) - Block Engine documentation for individual transactions and transaction bundles.
- [Jito TypeScript SDK](https://github.com/jito-labs/jito-ts) - TypeScript clients for Jito searcher and bundle interfaces.
- [QuickNode Priority Fee API](https://www.quicknode.com/docs/solana/qn_estimatePriorityFees) - Solana fee estimates exposed through a provider-specific RPC method.
- [sendTransaction](https://solana.com/docs/rpc/http/sendtransaction) - Standard RPC submission method and its preflight options.
- [simulateTransaction](https://solana.com/docs/rpc/http/simulatetransaction) - Standard RPC simulation method for examining execution before submission.
- [Stake-Weighted QoS](https://solana.com/docs/defi/stake-weighted-qos) - Official guide to validator and RPC peering for stake-weighted packet admission.
- [Transaction Confirmation](https://solana.com/developers/guides/advanced/confirmation) - Guide to blockhash expiration, confirmation, and transaction retries.
- [Transaction Fees](https://solana.com/docs/core/fees/fee-structure) - Reference for base fees, priority fees, and fee calculation.

## Indexers & Data APIs

- [Allium](https://docs.allium.so/) - Blockchain datasets and query APIs with Solana coverage.
- [Bitquery](https://docs.bitquery.io/docs/blockchain/Solana/) - GraphQL APIs for Solana transactions, tokens, and trading data.
- [ChainStream](https://docs.chainstream.io/en/guides/getting-started/quickstart) - APIs for Solana token metadata and onchain data queries.
- [Codex](https://docs.codex.io/) - Token and market-data APIs with Solana support.
- [Dune](https://docs.dune.com/data-catalog/solana/overview) - Queryable Solana tables for onchain analytics.
- [Flipside](https://docs.flipsidecrypto.xyz/) - SQL datasets and analytics documentation for supported chains including Solana.
- [Goldsky](https://docs.goldsky.com/) - Data pipelines and Solana indexing documentation.
- [Helius DAS API](https://www.helius.dev/docs/das-api) - Digital Asset Standard queries for Solana assets and ownership.
- [Helius Enhanced Transactions](https://www.helius.dev/docs/enhanced-transactions) - Parsed Solana transaction data with application-oriented event types.
- [Helius Webhooks](https://www.helius.dev/docs/webhooks) - HTTP notifications for matching Solana transaction activity.
- [Metaplex DAS API](https://developers.metaplex.com/das-api) - Digital Asset Standard reference for asset queries.
- [Shyft](https://docs.shyft.to/) - Solana parsing, indexing, and data APIs.
- [SolanaFM API](https://docs.solana.fm/) - Solana explorer data and indexing API documentation.
- [Solscan API](https://pro-api.solscan.io/pro-api-docs/v2.0) - API reference for Solana accounts, transfers, and token activity.
- [SQD](https://docs.sqd.dev/en/portal/solana/api) - Solana data ingestion and indexing API documentation.
- [Vybe](https://docs.vybenetwork.com/) - Solana wallet, token, and program analytics APIs.

## Explorers

- [Solana Beach](https://solanabeach.io/) - Explorer with validator and network views.
- [Solana Compass](https://solanacompass.com/) - Validator, staking, and network analytics explorer.
- [SolanaFM](https://solana.fm/) - Explorer for Solana transactions, accounts, and programs.
- [Solscan](https://solscan.io/) - Solana explorer for account, token, and transaction inspection.

## SDKs & Libraries

- [Anchor](https://github.com/otter-sec/anchor) - Rust program framework with IDLs, client libraries, and testing tools.
- [Codama](https://github.com/codama-idl/codama) - Interface-description tooling for generating Solana program clients.
- [Gill](https://github.com/gillsdk/gill) - TypeScript library for Solana client development.
- [Kit](https://github.com/anza-xyz/kit) - Modular JavaScript and TypeScript SDK for Solana applications.
- [Metaplex Umi](https://github.com/metaplex-foundation/umi) - JavaScript framework for building Solana clients with composable plugins.
- [Pinocchio](https://github.com/anza-xyz/pinocchio) - Rust library for implementing Solana programs with explicit runtime interfaces.
- [Solana Go](https://github.com/solana-foundation/solana-go) - Go clients and types for Solana RPC and transactions.
- [Solana Python](https://github.com/michaelhly/solana-py) - Python RPC client and transaction integration library.
- [Solana Rust Client](https://docs.rs/solana-client/latest/solana_client/) - Rust crate for RPC, TPU, and related Solana client interfaces.
- [Solana Rust SDK](https://github.com/anza-xyz/solana-sdk) - Rust crates for Solana accounts, instructions, signatures, and transactions.
- [Solders](https://github.com/kevinheavey/solders) - Python bindings for Solana Rust types and transaction utilities.
- [SPL Token Clients](https://github.com/solana-program/token) - Token program implementation and client packages.
- [Token Extensions](https://github.com/solana-program/token-2022) - Token extension program and associated client libraries.
- [web3.js](https://github.com/solana-foundation/solana-web3.js) - JavaScript SDK for applications using the established Connection and transaction APIs.

## Validators & Ops Tooling

- [Agave](https://github.com/anza-xyz/agave) - Solana validator client maintained by Anza.
- [Agave CLI Reference](https://docs.anza.xyz/cli) - Command-line documentation for managing accounts, stake, and cluster interactions.
- [Firedancer](https://github.com/firedancer-io/firedancer) - Validator implementation with build and operator documentation.
- [Firedancer Operator Guide](https://docs.firedancer.io/) - Installation, configuration, and operation guidance for Firedancer.
- [Jito-Solana](https://github.com/jito-foundation/jito-solana) - Solana validator client integrating Jito's transaction-processing components.
- [Solana Delegation Program](https://solana.org/delegation-program) - Foundation delegation-program information for validator operators.
- [Stake Accounts](https://solana.com/docs/references/staking/stake-accounts) - Reference for stake-account state and delegation relationships.
- [Validator Hardware Requirements](https://docs.anza.xyz/operations/requirements) - Hardware and networking requirements for running an Agave validator.
- [Validator Operations](https://docs.anza.xyz/operations) - Agave setup, maintenance, and operational documentation.
- [Validator Start Guide](https://docs.anza.xyz/operations/setup-a-validator) - Steps for configuring and starting a Solana validator.

## Monitoring

- [Chainstack Status](https://status.chainstack.com/) - Service status and incident history for Chainstack infrastructure.
- [Grafana](https://grafana.com/docs/grafana/latest/) - Dashboard and alerting documentation for infrastructure metrics.
- [Helius Status](https://helius.statuspage.io/) - Public availability and incident reports for Helius services.
- [Ironforge](https://www.ironforge.sanctum.so/docs/observability/logs) - Request logs and diagnostics for Solana RPC applications.
- [Prometheus](https://prometheus.io/docs/introduction/overview/) - Metrics collection and alerting documentation for service monitoring.
- [QuickNode Status](https://status.quicknode.com/) - Public status and incident reports for QuickNode services.
- [Solana Cluster Nodes](https://solana.com/docs/rpc/http/getclusternodes) - RPC reference for inspecting nodes visible to a cluster.
- [Solana Health Check](https://solana.com/docs/rpc/http/gethealth) - RPC health-check semantics for a Solana node.
- [Solana Performance Samples](https://solana.com/docs/rpc/http/getrecentperformancesamples) - RPC reference for recent network throughput samples.
- [Solana Status](https://status.solana.com/) - Public Solana network status and incident history.
- [Validators.app](https://www.validators.app/) - Validator statistics, performance history, and operator information.

## Learning

- [Accounts](https://solana.com/docs/core/accounts) - Official explanation of Solana account data and ownership.
- [Address Lookup Tables](https://solana.com/developers/guides/advanced/lookup-tables) - Guide to resolving transaction addresses through lookup tables.
- [Anchor Documentation](https://www.anchor-lang.com/docs) - Guides to Anchor programs, clients, IDLs, and testing.
- [Commitment Levels](https://solana.com/docs/rpc) - Official RPC overview including commitment and cluster-selection concepts.
- [Cross-Program Invocation](https://solana.com/docs/core/cpi) - Official explanation of program-to-program calls.
- [Durable Nonces](https://solana.com/developers/guides/advanced/introduction-to-durable-nonces) - Guide to transaction construction using durable nonces.
- [Helius Blog](https://www.helius.dev/blog) - Technical articles about Solana architecture and infrastructure integration.
- [Indexing Payments](https://solana.com/docs/payments/accept-payments/indexing) - Guide to indexing payments through polling, streaming, and webhooks.
- [Instructions](https://solana.com/docs/core/instructions) - Official introduction to transaction instructions and their account inputs.
- [Program Derived Addresses](https://solana.com/docs/core/pda) - Official explanation of deterministic program-controlled addresses.
- [RPC HTTP Reference](https://solana.com/docs/rpc/http) - Official reference for Solana request-response RPC methods.
- [RPC WebSocket Reference](https://solana.com/docs/rpc/websocket) - Official reference for Solana subscription methods.
- [Solana Cookbook](https://solana.com/developers/cookbook) - Task-oriented examples for common Solana development operations.
- [Solana Developer Videos](https://www.youtube.com/@SolanaDeveloper/videos) - Recorded developer tutorials and ecosystem engineering updates.
- [Solana Documentation](https://solana.com/docs) - Official documentation covering the runtime, clients, and network APIs.
- [Solana Foundation Videos](https://www.youtube.com/@SolanaFndn/videos) - Recorded conference talks and technical ecosystem sessions.
- [Solana Improvement Documents](https://github.com/solana-foundation/solana-improvement-documents) - Public specifications and proposals for protocol changes.
- [Solana Program Examples](https://github.com/solana-foundation/program-examples) - Program examples illustrating Solana development patterns.
- [Transactions](https://solana.com/docs/core/transactions) - Official explanation of transaction structure and processing.
- [Versioned Transactions](https://solana.com/developers/guides/advanced/versions) - Guide to versioned transaction construction and RPC handling.

## Tools

- [Anchor CLI](https://www.anchor-lang.com/docs/references/cli) - Commands for building, testing, and deploying Anchor programs.
- [Devnet Faucet](https://faucet.solana.com/) - Browser interface for requesting development-cluster SOL.
- [LiteSVM](https://github.com/LiteSVM/litesvm) - In-process Solana virtual machine for application and program tests.
- [Mollusk](https://github.com/anza-xyz/mollusk) - Rust harness for testing Solana program instructions.
- [Solana CLI Installation](https://docs.anza.xyz/cli/install) - Installation instructions for Solana command-line tools.
- [Solana Clusters](https://solana.com/docs/references/clusters) - Reference for Mainnet, Devnet, and Testnet use cases and endpoints.
- [Solana Playground](https://beta.solpg.io/) - Browser workspace for developing and deploying Solana programs.
- [Solana Test Validator](https://solana.com/developers/guides/getstarted/solana-test-validator) - Guide to running a local Solana cluster for development.
- [Surfpool](https://github.com/solana-foundation/surfpool) - Local Solana development environment with network-state simulation.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing an addition, correction, or removal. Maintainers evaluate relevance, documentation, maintenance, and neutral descriptions.

## Footnotes

[Website](https://triport.io) · [Docs](https://triport.io/docs) · [X](https://x.com/triport_io) · [Telegram](https://t.me/triport_sales) · [Email](mailto:sales@triport.io)
