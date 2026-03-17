# AnonymousLANChat

A lightweight anonymous chat system designed for local networks (LAN). Built in Java, this application enables users connected to the same private or university network to communicate without accounts, servers, or identity tracking.

## Overview

AnonymousLANChat allows peer-to-peer communication within a closed network environment. It eliminates the need for external servers, making it fast, private, and resilient in restricted or offline setups.

## Features

- Anonymous messaging (no login, no identity)
- Works entirely on local network (LAN)
- No internet dependency
- Real-time communication
- Lightweight and fast
- Simple setup and execution
- Decentralized (no central server required if implemented P2P)

## Use Cases

- University campus communication
- Hackathons and local events
- Office internal chat systems
- Environments with restricted internet access
- Privacy-focused communication setups

## Tech Stack

- Language: Java  
- Networking: Sockets (TCP/UDP depending on implementation)  
- Architecture: Peer-to-peer or client-server (based on design)

## How It Works

1. Devices connect to the same LAN.
2. Application instances discover each other or connect via IP.
3. Messages are transmitted directly over the network.
4. No data is stored or tracked.

## Setup

1. Clone the repository: