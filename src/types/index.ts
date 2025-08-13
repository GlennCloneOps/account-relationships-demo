export type AccountType = 'CloneOps' | 'Direct Customer' | 'Integration Partner' | 'IP Customer'

export type InvoiceMode = 'Invoice Integration Partner' | 'Invoice IP Customers'

export interface AccountRelationship {
  id: string
  parentAccountId: string
  childAccountId: string
  relationshipType: AccountType
  createdAt: string
  isActive: boolean
}

export interface CustomerGroup {
  id: string
  accountId: string // Owner account
  name: string
  description?: string
  memberIds: string[] // Customer account IDs
  sharedAgentIds: string[] // Agent IDs shared with this group
  createdAt: string
}

export interface Account {
  id: string
  name: string
  email: string
  phone: string
  address: {
    street: string
    city: string
    state: string
    zip: string
    country: string
  }
  type: AccountType
  status: 'active' | 'inactive' | 'pending'
  createdAt: string
  apiKey: string
  subscriptionConfig?: {
    plan: string
    limits: {
      monthlyMinutes: number
      users: number
    }
  }
  invoiceMode?: InvoiceMode // Only for Integration Partners
  relationships?: AccountRelationship[]
  customerGroups?: CustomerGroup[]
}

export interface User {
  id: string
  accountId: string
  email: string
  name: string
  role: 'owner' | 'admin' | 'user'
  isActive: boolean
}

export interface Tool {
  id: string
  accountId: string // Owner account
  name: string
  description: string
  type: 'custom' | 'marketplace'
  isShared?: boolean
  sharedFromAccountId?: string
  serviceType?: string // For Service Partner tools
  config?: any
}

export interface Agent {
  id: string
  accountId: string // Owner account
  name: string
  description: string
  type: 'voice' | 'chat'
  status: 'active' | 'inactive' | 'draft'
  toolIds: string[]
  isShared?: boolean
  sharedFromAccountId?: string
  sharedToAccountIds?: string[]
  sharedToGroupIds?: string[]
  systemPrompt?: string
  customerParameters?: {
    name: string
    value?: string
    isCustomerProvided: boolean
  }[]
  phoneNumber?: string
  createdAt: string
}

export interface Workflow {
  id: string
  accountId: string
  name: string
  description: string
  agentId?: string
  isShared?: boolean
  sharedFromAccountId?: string
  trigger: any
  tasks: any[]
}

export interface Activity {
  id: string
  accountId: string
  agentId: string
  type: 'inbound' | 'outbound'
  status: 'completed' | 'in-progress' | 'failed'
  duration?: number
  callDuration?: number // Billable duration
  startTime: string
  endTime?: string
  providerAccountId?: string // For billing tracking
}

export interface CurrentUser {
  id: string
  accountId: string
  accountType: AccountType
  name: string
  email: string
  role: 'owner' | 'admin' | 'user' | 'root'
}