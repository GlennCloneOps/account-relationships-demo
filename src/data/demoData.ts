import { Account, Agent, Tool, Workflow, Activity, User, AccountRelationship, CustomerGroup, CurrentUser } from '../types'
import { v4 as uuidv4 } from 'uuid'

// Account IDs
const CLONEOPS_ID = 'cloneops-main'
const TRUST_FACTORING_ID = 'trust-factoring'
const SHIPFAST_TMS_ID = 'shipfast-tms'
const SHIP_N_AUDIT_ID = 'ship-n-audit'
const SECURE_SHIPPING_ID = 'secure-shipping'
const ANCHOR_LOGISTICS_ID = 'anchor-logistics'
const WE_HAUL_ID = 'we-haul'
const RELIABLE_FREIGHT_ID = 'reliable-freight'

// Accounts
export const accounts: Account[] = [
  {
    id: CLONEOPS_ID,
    name: 'CloneOps',
    email: 'admin@cloneops.ai',
    phone: '555-0100',
    address: {
      street: '100 AI Way',
      city: 'San Francisco',
      state: 'CA',
      zip: '94105',
      country: 'USA'
    },
    type: 'CloneOps',
    status: 'active',
    createdAt: '2023-01-01T00:00:00Z',
    apiKey: `api_${CLONEOPS_ID}_${uuidv4()}`,
  },
  {
    id: TRUST_FACTORING_ID,
    name: 'Trust Factoring',
    email: 'contact@trustfactoring.com',
    phone: '555-0201',
    address: {
      street: '200 Finance Blvd',
      city: 'Chicago',
      state: 'IL',
      zip: '60601',
      country: 'USA'
    },
    type: 'Integration Partner',
    status: 'active',
    createdAt: '2024-02-15T00:00:00Z',
    apiKey: `api_${TRUST_FACTORING_ID}_${uuidv4()}`,
    invoiceMode: 'Invoice IP Customers',
    subscriptionConfig: {
      plan: 'Enterprise',
      limits: { monthlyMinutes: 100000, users: 50 }
    }
  },
  {
    id: SHIPFAST_TMS_ID,
    name: 'ShipFast TMS',
    email: 'support@shipfast-tms.com',
    phone: '555-0202',
    address: {
      street: '300 Logistics Ave',
      city: 'Dallas',
      state: 'TX',
      zip: '75201',
      country: 'USA'
    },
    type: 'Integration Partner',
    status: 'active',
    createdAt: '2024-03-01T00:00:00Z',
    apiKey: `api_${SHIPFAST_TMS_ID}_${uuidv4()}`,
    invoiceMode: 'Invoice Integration Partner',
    subscriptionConfig: {
      plan: 'Enterprise',
      limits: { monthlyMinutes: 150000, users: 100 }
    }
  },
  {
    id: SHIP_N_AUDIT_ID,
    name: "Ship 'n' Audit",
    email: 'info@shipnaudit.com',
    phone: '555-0301',
    address: {
      street: '400 Audit Lane',
      city: 'Atlanta',
      state: 'GA',
      zip: '30301',
      country: 'USA'
    },
    type: 'IP Customer',
    status: 'active',
    createdAt: '2024-04-01T00:00:00Z',
    apiKey: `api_${SHIP_N_AUDIT_ID}_${uuidv4()}`,
    subscriptionConfig: {
      plan: 'Standard',
      limits: { monthlyMinutes: 5000, users: 10 }
    }
  },
  {
    id: SECURE_SHIPPING_ID,
    name: 'Secure Shipping',
    email: 'ops@secureshipping.com',
    phone: '555-0302',
    address: {
      street: '500 Security Dr',
      city: 'Miami',
      state: 'FL',
      zip: '33101',
      country: 'USA'
    },
    type: 'IP Customer',
    status: 'active',
    createdAt: '2024-04-15T00:00:00Z',
    apiKey: `api_${SECURE_SHIPPING_ID}_${uuidv4()}`,
    subscriptionConfig: {
      plan: 'Premium',
      limits: { monthlyMinutes: 10000, users: 20 }
    }
  },
  {
    id: ANCHOR_LOGISTICS_ID,
    name: 'Anchor Logistics',
    email: 'dispatch@anchorlogistics.com',
    phone: '555-0303',
    address: {
      street: '600 Anchor Way',
      city: 'Seattle',
      state: 'WA',
      zip: '98101',
      country: 'USA'
    },
    type: 'Direct Customer',
    status: 'active',
    createdAt: '2024-05-01T00:00:00Z',
    apiKey: `api_${ANCHOR_LOGISTICS_ID}_${uuidv4()}`,
    subscriptionConfig: {
      plan: 'Professional',
      limits: { monthlyMinutes: 8000, users: 15 }
    }
  },
  {
    id: WE_HAUL_ID,
    name: 'We-Haul',
    email: 'fleet@wehaul.com',
    phone: '555-0304',
    address: {
      street: '700 Hauler Rd',
      city: 'Phoenix',
      state: 'AZ',
      zip: '85001',
      country: 'USA'
    },
    type: 'IP Customer',
    status: 'active',
    createdAt: '2024-05-15T00:00:00Z',
    apiKey: `api_${WE_HAUL_ID}_${uuidv4()}`,
    subscriptionConfig: {
      plan: 'Standard',
      limits: { monthlyMinutes: 5000, users: 10 }
    }
  },
  {
    id: RELIABLE_FREIGHT_ID,
    name: 'Reliable Freight',
    email: 'dispatch@reliablefreight.com',
    phone: '555-0305',
    address: {
      street: '800 Reliable Way',
      city: 'Denver',
      state: 'CO',
      zip: '80201',
      country: 'USA'
    },
    type: 'Direct Customer',
    status: 'active',
    createdAt: '2024-06-01T00:00:00Z',
    apiKey: `api_${RELIABLE_FREIGHT_ID}_${uuidv4()}`,
    subscriptionConfig: {
      plan: 'Professional',
      limits: { monthlyMinutes: 7000, users: 12 }
    }
  }
]

// Account Relationships
export const accountRelationships: AccountRelationship[] = [
  // Integration Partners are children of CloneOps
  {
    id: uuidv4(),
    parentAccountId: CLONEOPS_ID,
    childAccountId: TRUST_FACTORING_ID,
    relationshipType: 'Integration Partner',
    createdAt: '2024-02-15T00:00:00Z',
    isActive: true
  },
  {
    id: uuidv4(),
    parentAccountId: CLONEOPS_ID,
    childAccountId: SHIPFAST_TMS_ID,
    relationshipType: 'Integration Partner',
    createdAt: '2024-03-01T00:00:00Z',
    isActive: true
  },
  // Direct Customers are children of CloneOps
  {
    id: uuidv4(),
    parentAccountId: CLONEOPS_ID,
    childAccountId: ANCHOR_LOGISTICS_ID,
    relationshipType: 'Direct Customer',
    createdAt: '2024-05-01T00:00:00Z',
    isActive: true
  },
  {
    id: uuidv4(),
    parentAccountId: CLONEOPS_ID,
    childAccountId: RELIABLE_FREIGHT_ID,
    relationshipType: 'Direct Customer',
    createdAt: '2024-06-01T00:00:00Z',
    isActive: true
  },
  // IP Customers are children of Integration Partners
  {
    id: uuidv4(),
    parentAccountId: TRUST_FACTORING_ID,
    childAccountId: SHIP_N_AUDIT_ID,
    relationshipType: 'IP Customer',
    createdAt: '2024-04-01T00:00:00Z',
    isActive: true
  },
  {
    id: uuidv4(),
    parentAccountId: TRUST_FACTORING_ID,
    childAccountId: SECURE_SHIPPING_ID,
    relationshipType: 'IP Customer',
    createdAt: '2024-04-15T00:00:00Z',
    isActive: true
  },
  {
    id: uuidv4(),
    parentAccountId: SHIPFAST_TMS_ID,
    childAccountId: SECURE_SHIPPING_ID,
    relationshipType: 'IP Customer',
    createdAt: '2024-04-20T00:00:00Z',
    isActive: true
  },
  {
    id: uuidv4(),
    parentAccountId: SHIPFAST_TMS_ID,
    childAccountId: ANCHOR_LOGISTICS_ID,
    relationshipType: 'IP Customer',
    createdAt: '2024-05-10T00:00:00Z',
    isActive: true
  },
  {
    id: uuidv4(),
    parentAccountId: SHIPFAST_TMS_ID,
    childAccountId: WE_HAUL_ID,
    relationshipType: 'IP Customer',
    createdAt: '2024-05-15T00:00:00Z',
    isActive: true
  }
]

// Customer Groups
export const customerGroups: CustomerGroup[] = [
  {
    id: 'group-trust-premium',
    accountId: TRUST_FACTORING_ID,
    name: 'Premium Customers',
    description: 'Customers with premium features access',
    memberIds: [SECURE_SHIPPING_ID],
    sharedAgentIds: ['agent-invoice-collector', 'agent-payment-verifier'],
    createdAt: '2024-04-20T00:00:00Z'
  },
  {
    id: 'group-trust-standard',
    accountId: TRUST_FACTORING_ID,
    name: 'Standard Customers',
    description: 'Customers with standard features access',
    memberIds: [SHIP_N_AUDIT_ID],
    sharedAgentIds: ['agent-invoice-collector'],
    createdAt: '2024-04-20T00:00:00Z'
  },
  {
    id: 'group-shipfast-base',
    accountId: SHIPFAST_TMS_ID,
    name: 'Base Module',
    description: 'All customers with base TMS features',
    memberIds: [SECURE_SHIPPING_ID, ANCHOR_LOGISTICS_ID, WE_HAUL_ID],
    sharedAgentIds: ['agent-load-booker', 'agent-carrier-check'],
    createdAt: '2024-05-01T00:00:00Z'
  },
  {
    id: 'group-shipfast-supplier',
    accountId: SHIPFAST_TMS_ID,
    name: 'Supplier Portal Module',
    description: 'Customers with Supplier Portal access',
    memberIds: [SECURE_SHIPPING_ID, ANCHOR_LOGISTICS_ID],
    sharedAgentIds: ['agent-order-consolidation', 'agent-supplier-communicator'],
    createdAt: '2024-05-01T00:00:00Z'
  },
  {
    id: 'group-shipfast-order',
    accountId: SHIPFAST_TMS_ID,
    name: 'Order Management Module',
    description: 'Customers with Order Management features',
    memberIds: [ANCHOR_LOGISTICS_ID],
    sharedAgentIds: ['agent-order-consolidation', 'agent-order-tracker'],
    createdAt: '2024-05-01T00:00:00Z'
  }
]

// Tools
export const tools: Tool[] = [
  {
    id: 'tool-highway',
    accountId: CLONEOPS_ID,
    name: 'Highway Carrier Compliance',
    description: 'Verify carrier compliance and safety ratings',
    type: 'marketplace',
    serviceType: 'Carrier Vetting'
  },
  {
    id: 'tool-mycarrier',
    accountId: CLONEOPS_ID,
    name: 'MyCarrierPortal',
    description: 'Alternative carrier vetting service',
    type: 'marketplace',
    serviceType: 'Carrier Vetting'
  },
  {
    id: 'tool-greenscreens',
    accountId: CLONEOPS_ID,
    name: 'Greenscreens.ai',
    description: 'AI-powered freight rate analysis',
    type: 'marketplace',
    serviceType: 'Rating'
  },
  {
    id: 'tool-trust-api',
    accountId: TRUST_FACTORING_ID,
    name: 'Trust Factoring API',
    description: 'Integration with Trust Factoring system',
    type: 'custom'
  },
  {
    id: 'tool-shipfast-api',
    accountId: SHIPFAST_TMS_ID,
    name: 'ShipFast TMS API',
    description: 'Integration with ShipFast TMS system',
    type: 'custom'
  }
]

// Agents
export const agents: Agent[] = [
  // CloneOps Marketplace Agents
  {
    id: 'agent-dispatcher',
    accountId: CLONEOPS_ID,
    name: 'Dispatcher Assistant',
    description: 'Handles dispatch coordination and driver communication',
    type: 'voice',
    status: 'active',
    toolIds: ['tool-highway', 'tool-greenscreens'],
    systemPrompt: 'You are a professional dispatcher assistant...',
    customerParameters: [
      { name: 'company_name', isCustomerProvided: true },
      { name: 'business_hours', isCustomerProvided: true },
      { name: 'transfer_number', isCustomerProvided: true }
    ],
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'agent-broker',
    accountId: CLONEOPS_ID,
    name: 'Freight Broker',
    description: 'Negotiates rates and books loads',
    type: 'voice',
    status: 'active',
    toolIds: ['tool-greenscreens'],
    createdAt: '2024-01-15T00:00:00Z'
  },
  // Trust Factoring Custom Agents
  {
    id: 'agent-invoice-collector',
    accountId: TRUST_FACTORING_ID,
    name: 'Invoice Collector',
    description: 'Collects outstanding invoices and payment follow-ups',
    type: 'voice',
    status: 'active',
    toolIds: ['tool-trust-api'],
    sharedToGroupIds: ['group-trust-premium', 'group-trust-standard'],
    customerParameters: [
      { name: 'company_name', isCustomerProvided: true },
      { name: 'callback_number', isCustomerProvided: true }
    ],
    createdAt: '2024-03-01T00:00:00Z'
  },
  {
    id: 'agent-payment-verifier',
    accountId: TRUST_FACTORING_ID,
    name: 'Payment Verifier',
    description: 'Verifies payment details and processes confirmations',
    type: 'voice',
    status: 'active',
    toolIds: ['tool-trust-api'],
    sharedToGroupIds: ['group-trust-premium'],
    createdAt: '2024-03-15T00:00:00Z'
  },
  // ShipFast TMS Custom Agents
  {
    id: 'agent-load-booker',
    accountId: SHIPFAST_TMS_ID,
    name: 'Load Booking Agent',
    description: 'Books and confirms loads in the TMS',
    type: 'voice',
    status: 'active',
    toolIds: ['tool-shipfast-api', 'tool-highway'],
    sharedToGroupIds: ['group-shipfast-base'],
    customerParameters: [
      { name: 'company_name', isCustomerProvided: true },
      { name: 'operating_hours', isCustomerProvided: true }
    ],
    createdAt: '2024-04-01T00:00:00Z'
  },
  {
    id: 'agent-carrier-check',
    accountId: SHIPFAST_TMS_ID,
    name: 'Carrier Verification',
    description: 'Verifies carrier credentials and compliance',
    type: 'voice',
    status: 'active',
    toolIds: ['tool-shipfast-api', 'tool-highway', 'tool-mycarrier'],
    sharedToGroupIds: ['group-shipfast-base'],
    createdAt: '2024-04-01T00:00:00Z'
  },
  {
    id: 'agent-order-consolidation',
    accountId: SHIPFAST_TMS_ID,
    name: 'Order Consolidation',
    description: 'Consolidates multiple orders for efficient shipping',
    type: 'voice',
    status: 'active',
    toolIds: ['tool-shipfast-api'],
    sharedToGroupIds: ['group-shipfast-supplier', 'group-shipfast-order'],
    createdAt: '2024-04-15T00:00:00Z'
  },
  {
    id: 'agent-supplier-communicator',
    accountId: SHIPFAST_TMS_ID,
    name: 'Supplier Communicator',
    description: 'Manages communication with suppliers',
    type: 'voice',
    status: 'active',
    toolIds: ['tool-shipfast-api'],
    sharedToGroupIds: ['group-shipfast-supplier'],
    createdAt: '2024-04-15T00:00:00Z'
  },
  {
    id: 'agent-order-tracker',
    accountId: SHIPFAST_TMS_ID,
    name: 'Order Tracker',
    description: 'Tracks and updates order status',
    type: 'voice',
    status: 'active',
    toolIds: ['tool-shipfast-api'],
    sharedToGroupIds: ['group-shipfast-order'],
    createdAt: '2024-04-15T00:00:00Z'
  },
  // Direct Customer Custom Agents
  {
    id: 'agent-anchor-custom',
    accountId: ANCHOR_LOGISTICS_ID,
    name: 'Anchor Custom Dispatcher',
    description: 'Custom dispatcher for Anchor Logistics',
    type: 'voice',
    status: 'active',
    toolIds: [],
    phoneNumber: '555-1001',
    createdAt: '2024-06-01T00:00:00Z'
  },
  {
    id: 'agent-reliable-custom',
    accountId: RELIABLE_FREIGHT_ID,
    name: 'Reliable Route Optimizer',
    description: 'Optimizes delivery routes for Reliable Freight',
    type: 'voice',
    status: 'active',
    toolIds: [],
    phoneNumber: '555-1002',
    createdAt: '2024-06-15T00:00:00Z'
  }
]

// Sample Activities
export const activities: Activity[] = [
  {
    id: uuidv4(),
    accountId: SHIP_N_AUDIT_ID,
    agentId: 'agent-invoice-collector',
    type: 'outbound',
    status: 'completed',
    duration: 180,
    callDuration: 165,
    startTime: '2024-08-13T10:00:00Z',
    endTime: '2024-08-13T10:03:00Z',
    providerAccountId: TRUST_FACTORING_ID
  },
  {
    id: uuidv4(),
    accountId: SECURE_SHIPPING_ID,
    agentId: 'agent-load-booker',
    type: 'inbound',
    status: 'completed',
    duration: 240,
    callDuration: 220,
    startTime: '2024-08-13T11:00:00Z',
    endTime: '2024-08-13T11:04:00Z',
    providerAccountId: SHIPFAST_TMS_ID
  },
  {
    id: uuidv4(),
    accountId: ANCHOR_LOGISTICS_ID,
    agentId: 'agent-anchor-custom',
    type: 'outbound',
    status: 'completed',
    duration: 300,
    callDuration: 285,
    startTime: '2024-08-13T12:00:00Z',
    endTime: '2024-08-13T12:05:00Z',
    providerAccountId: CLONEOPS_ID
  }
]

// Demo Users
export const demoUsers: CurrentUser[] = [
  {
    id: 'user-cloneops-admin',
    accountId: CLONEOPS_ID,
    accountType: 'CloneOps',
    name: 'CloneOps Admin',
    email: 'admin@cloneops.ai',
    role: 'root'
  },
  {
    id: 'user-trust-admin',
    accountId: TRUST_FACTORING_ID,
    accountType: 'Integration Partner',
    name: 'Trust Factoring Admin',
    email: 'admin@trustfactoring.com',
    role: 'owner'
  },
  {
    id: 'user-shipfast-admin',
    accountId: SHIPFAST_TMS_ID,
    accountType: 'Integration Partner',
    name: 'ShipFast TMS Admin',
    email: 'admin@shipfast-tms.com',
    role: 'owner'
  },
  {
    id: 'user-anchor',
    accountId: ANCHOR_LOGISTICS_ID,
    accountType: 'Direct Customer',
    name: 'Anchor Logistics User',
    email: 'user@anchorlogistics.com',
    role: 'owner'
  },
  {
    id: 'user-secure',
    accountId: SECURE_SHIPPING_ID,
    accountType: 'IP Customer',
    name: 'Secure Shipping User',
    email: 'user@secureshipping.com',
    role: 'owner'
  }
]

// Initialize local storage with demo data
export const initializeDemoData = () => {
  localStorage.setItem('accounts', JSON.stringify(accounts))
  localStorage.setItem('accountRelationships', JSON.stringify(accountRelationships))
  localStorage.setItem('customerGroups', JSON.stringify(customerGroups))
  localStorage.setItem('tools', JSON.stringify(tools))
  localStorage.setItem('agents', JSON.stringify(agents))
  localStorage.setItem('activities', JSON.stringify(activities))
  localStorage.setItem('demoUsers', JSON.stringify(demoUsers))
}