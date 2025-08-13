# CloneOps Account Relationships Demo

This is a frontend sales demo/interactive mockup showcasing the new Account Relationships features for CloneOps.

## Features

### Account Relationships
- **Parent-Child Relationships**: Supports CloneOps → Integration Partners → IP Customers hierarchy
- **Multiple Relationships**: Accounts can have relationships with multiple parent accounts
- **Relationship Management**: CloneOps admin can view and manage all account relationships

### Customer Groups
- **Group Management**: Integration Partners can organize their IP customers into groups
- **Agent Sharing**: Share agents with specific customer groups
- **Flexible Assignment**: Customers can belong to multiple groups

### Agent Sharing
- **Marketplace Agents**: CloneOps provides standard agents that can be installed
- **Custom Agents**: Integration Partners and Direct Customers can create custom agents
- **Automatic Tool Sharing**: When an agent is shared, its associated tools are automatically shared
- **Customer Parameters**: Shared agents can have customer-provided parameters

### Billing & Invoicing
- **Invoice Modes**: Integration Partners can choose to be billed directly or have their IP customers billed
- **Usage Tracking**: Track call minutes and usage per account
- **Invoice Preview**: Generate invoice previews based on usage

### User Perspectives
Experience the application from different user types:
- **CloneOps Admin**: Full system access and management
- **Integration Partner**: Manage IP customers and share agents
- **Direct Customer**: Create custom agents with full platform access
- **IP Customer**: Use shared agents from Integration Partners

## Demo Users

The demo includes pre-configured users:
- CloneOps Admin
- Trust Factoring (Integration Partner)
- ShipFast TMS (Integration Partner)
- Anchor Logistics (Direct Customer)
- Secure Shipping (IP Customer)

## Data Storage

All data is stored in browser's local storage for demo purposes.

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open http://localhost:3000 in your browser

4. Select a user persona to experience the application

## Technology Stack

- React 18
- TypeScript
- Vite
- MUI Joy UI
- React Router
- React Query
- AG-Grid
- Local Storage for data persistence

## Note

This is a demonstration application. The following features are UI-only:
- CSV/XLSX file upload (UI present but non-functional)
- Invoice generation (preview only)
- Some agent configuration features

## Deployment

The app is ready to be deployed to Vercel or any static hosting platform.