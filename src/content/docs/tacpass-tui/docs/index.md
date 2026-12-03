
---
title: Version 1.x
description: Technical documentation for Tacpass TUI version 1.x.
---

## Architecture

Tacpass TUI operates as a client within the Tacenva ecosystem. It can manage password vaults locally or connect to a remote Source of Truth through Tacpassd.

In local mode, vault data is managed on the user's device without requiring a server.

In remote mode, Tacpassd acts as the Source of Truth, while Tacpass TUI maintains a local replica for offline access and synchronization.

```text
                  Local Mode
              ┌─────────────────┐
              │   tacpass-tui   │
              │                 │
              │  Local Vault    │
              │  Management     │
              └─────────────────┘


                  Remote Mode
              ┌─────────────────┐
              │   tacpass-tui   │
              │                 │
              │  Local Replica  │
              └────────┬────────┘
                       │
                     HTTPS
                       │
                       ▼
              ┌─────────────────┐
              │    tacpassd     │
              │                 │
              │ Source of Truth │
              └─────────────────┘
```

## Features

Version 1.x focuses on password vault management.

- Terminal-based password vault management
- Local vault storage
- Remote Source of Truth connectivity
- Local vault replicas
- Offline vault access
- Vault synchronization
- Password record management
- Access group and access unit management
- HTTPS communication
- TLS support

Environment variable management is not included in version 1.x and remains under development.

## Requirements

- Linux, macOS, or Windows
- A terminal environment
- Network connectivity for remote operations

A running Tacpassd instance is only required when remote access or synchronization with a remote Source of Truth is needed.

## Configuration

Tacpass TUI uses an application-specific configuration directory to store its settings and supporting application data.

Configuration includes settings related to:

- Application preferences
- Source of Truth connections
- Remote server addresses
- TLS configuration
- Local vault storage

The exact configuration and data locations depend on the operating system.

## Source of Truth

Tacpass TUI supports local and remote Source of Truth configurations.

In local mode, the application manages authoritative vault data directly on the device.

In remote mode, Tacpassd maintains authoritative vault data and coordinates access and synchronization with connected clients.

## Replica and Synchronization

When connected to a remote Source of Truth, Tacpass TUI maintains a local replica of the associated vault data.

The replica allows users to access and manage their vaults independently of the remote server's availability.

Synchronization updates the local replica against the Source of Truth when connectivity is available. Synchronization behavior depends on the configured synchronization mode.

## Security

Vault contents are encrypted and require the appropriate cryptographic material for access.

Communication with a remote Tacpassd instance is protected by HTTPS and TLS. Authentication and access control determine which vault operations are available to the connected user.
