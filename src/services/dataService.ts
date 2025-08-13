import { Account, Agent, Tool, Workflow, Activity, AccountRelationship, CustomerGroup, CurrentUser } from '../types'
import { initializeDemoData } from '../data/demoData'
import { v4 as uuidv4 } from 'uuid'

// Initialize demo data on first load
if (!localStorage.getItem('initialized')) {
  initializeDemoData()
  localStorage.setItem('initialized', 'true')
}

export const dataService = {
  // Current User
  getCurrentUser(): CurrentUser | null {
    const user = localStorage.getItem('currentUser')
    return user ? JSON.parse(user) : null
  },

  setCurrentUser(user: CurrentUser) {
    localStorage.setItem('currentUser', JSON.stringify(user))
  },

  clearCurrentUser() {
    localStorage.removeItem('currentUser')
  },

  // Accounts
  getAccounts(): Account[] {
    const accounts = localStorage.getItem('accounts')
    return accounts ? JSON.parse(accounts) : []
  },

  getAccount(id: string): Account | undefined {
    return this.getAccounts().find(a => a.id === id)
  },

  createAccount(account: Omit<Account, 'id' | 'apiKey' | 'createdAt'>): Account {
    const newAccount: Account = {
      ...account,
      id: uuidv4(),
      apiKey: `api_${uuidv4()}`,
      createdAt: new Date().toISOString()
    }
    const accounts = this.getAccounts()
    accounts.push(newAccount)
    localStorage.setItem('accounts', JSON.stringify(accounts))
    return newAccount
  },

  updateAccount(id: string, updates: Partial<Account>): Account | undefined {
    const accounts = this.getAccounts()
    const index = accounts.findIndex(a => a.id === id)
    if (index === -1) return undefined
    
    accounts[index] = { ...accounts[index], ...updates }
    localStorage.setItem('accounts', JSON.stringify(accounts))
    return accounts[index]
  },

  // Account Relationships
  getAccountRelationships(): AccountRelationship[] {
    const relationships = localStorage.getItem('accountRelationships')
    return relationships ? JSON.parse(relationships) : []
  },

  getAccountRelationshipsByChild(childId: string): AccountRelationship[] {
    return this.getAccountRelationships().filter(r => r.childAccountId === childId && r.isActive)
  },

  getAccountRelationshipsByParent(parentId: string): AccountRelationship[] {
    return this.getAccountRelationships().filter(r => r.parentAccountId === parentId && r.isActive)
  },

  createAccountRelationship(relationship: Omit<AccountRelationship, 'id' | 'createdAt'>): AccountRelationship {
    const newRelationship: AccountRelationship = {
      ...relationship,
      id: uuidv4(),
      createdAt: new Date().toISOString()
    }
    const relationships = this.getAccountRelationships()
    relationships.push(newRelationship)
    localStorage.setItem('accountRelationships', JSON.stringify(relationships))
    return newRelationship
  },

  removeAccountRelationship(id: string) {
    const relationships = this.getAccountRelationships()
    const index = relationships.findIndex(r => r.id === id)
    if (index !== -1) {
      relationships[index].isActive = false
      localStorage.setItem('accountRelationships', JSON.stringify(relationships))
    }
  },

  // Customer Groups
  getCustomerGroups(): CustomerGroup[] {
    const groups = localStorage.getItem('customerGroups')
    return groups ? JSON.parse(groups) : []
  },

  getCustomerGroupsByAccount(accountId: string): CustomerGroup[] {
    return this.getCustomerGroups().filter(g => g.accountId === accountId)
  },

  createCustomerGroup(group: Omit<CustomerGroup, 'id' | 'createdAt'>): CustomerGroup {
    const newGroup: CustomerGroup = {
      ...group,
      id: uuidv4(),
      createdAt: new Date().toISOString()
    }
    const groups = this.getCustomerGroups()
    groups.push(newGroup)
    localStorage.setItem('customerGroups', JSON.stringify(groups))
    return newGroup
  },

  updateCustomerGroup(id: string, updates: Partial<CustomerGroup>): CustomerGroup | undefined {
    const groups = this.getCustomerGroups()
    const index = groups.findIndex(g => g.id === id)
    if (index === -1) return undefined
    
    groups[index] = { ...groups[index], ...updates }
    localStorage.setItem('customerGroups', JSON.stringify(groups))
    return groups[index]
  },

  deleteCustomerGroup(id: string) {
    const groups = this.getCustomerGroups().filter(g => g.id !== id)
    localStorage.setItem('customerGroups', JSON.stringify(groups))
  },

  // Agents
  getAgents(): Agent[] {
    const agents = localStorage.getItem('agents')
    return agents ? JSON.parse(agents) : []
  },

  getAgentsByAccount(accountId: string): Agent[] {
    const agents = this.getAgents()
    const ownAgents = agents.filter(a => a.accountId === accountId)
    
    // Get shared agents from parent accounts
    const relationships = this.getAccountRelationshipsByChild(accountId)
    const sharedAgents: Agent[] = []
    
    relationships.forEach(rel => {
      const parentGroups = this.getCustomerGroupsByAccount(rel.parentAccountId)
      parentGroups.forEach(group => {
        if (group.memberIds.includes(accountId)) {
          group.sharedAgentIds.forEach(agentId => {
            const agent = agents.find(a => a.id === agentId)
            if (agent && !sharedAgents.find(a => a.id === agentId)) {
              sharedAgents.push({
                ...agent,
                isShared: true,
                sharedFromAccountId: rel.parentAccountId
              })
            }
          })
        }
      })
    })
    
    return [...ownAgents, ...sharedAgents]
  },

  createAgent(agent: Omit<Agent, 'id' | 'createdAt'>): Agent {
    const newAgent: Agent = {
      ...agent,
      id: uuidv4(),
      createdAt: new Date().toISOString()
    }
    const agents = this.getAgents()
    agents.push(newAgent)
    localStorage.setItem('agents', JSON.stringify(agents))
    return newAgent
  },

  updateAgent(id: string, updates: Partial<Agent>): Agent | undefined {
    const agents = this.getAgents()
    const index = agents.findIndex(a => a.id === id)
    if (index === -1) return undefined
    
    agents[index] = { ...agents[index], ...updates }
    localStorage.setItem('agents', JSON.stringify(agents))
    return agents[index]
  },

  shareAgentToGroup(agentId: string, groupId: string) {
    const agents = this.getAgents()
    const groups = this.getCustomerGroups()
    
    const agent = agents.find(a => a.id === agentId)
    const group = groups.find(g => g.id === groupId)
    
    if (agent && group) {
      if (!agent.sharedToGroupIds) agent.sharedToGroupIds = []
      if (!agent.sharedToGroupIds.includes(groupId)) {
        agent.sharedToGroupIds.push(groupId)
      }
      
      if (!group.sharedAgentIds.includes(agentId)) {
        group.sharedAgentIds.push(agentId)
      }
      
      localStorage.setItem('agents', JSON.stringify(agents))
      localStorage.setItem('customerGroups', JSON.stringify(groups))
    }
  },

  unshareAgentFromGroup(agentId: string, groupId: string) {
    const agents = this.getAgents()
    const groups = this.getCustomerGroups()
    
    const agent = agents.find(a => a.id === agentId)
    const group = groups.find(g => g.id === groupId)
    
    if (agent && group) {
      if (agent.sharedToGroupIds) {
        agent.sharedToGroupIds = agent.sharedToGroupIds.filter(id => id !== groupId)
      }
      
      group.sharedAgentIds = group.sharedAgentIds.filter(id => id !== agentId)
      
      localStorage.setItem('agents', JSON.stringify(agents))
      localStorage.setItem('customerGroups', JSON.stringify(groups))
    }
  },

  // Tools
  getTools(): Tool[] {
    const tools = localStorage.getItem('tools')
    return tools ? JSON.parse(tools) : []
  },

  getToolsByAccount(accountId: string): Tool[] {
    const tools = this.getTools()
    const agents = this.getAgentsByAccount(accountId)
    const accountTools: Tool[] = []
    
    agents.forEach(agent => {
      agent.toolIds.forEach(toolId => {
        const tool = tools.find(t => t.id === toolId)
        if (tool && !accountTools.find(t => t.id === toolId)) {
          accountTools.push({
            ...tool,
            isShared: agent.isShared,
            sharedFromAccountId: agent.sharedFromAccountId
          })
        }
      })
    })
    
    return accountTools
  },

  // Activities
  getActivities(): Activity[] {
    const activities = localStorage.getItem('activities')
    return activities ? JSON.parse(activities) : []
  },

  getActivitiesByAccount(accountId: string): Activity[] {
    return this.getActivities().filter(a => a.accountId === accountId)
  },

  createActivity(activity: Omit<Activity, 'id'>): Activity {
    const newActivity: Activity = {
      ...activity,
      id: uuidv4()
    }
    const activities = this.getActivities()
    activities.push(newActivity)
    localStorage.setItem('activities', JSON.stringify(activities))
    return newActivity
  },

  // Invoice calculations
  calculateInvoices() {
    const accounts = this.getAccounts()
    const activities = this.getActivities()
    const relationships = this.getAccountRelationships()
    
    const invoices: any[] = []
    
    accounts.forEach(account => {
      if (account.type === 'Integration Partner' && account.invoiceMode === 'Invoice Integration Partner') {
        // Calculate all activities for this partner and their customers
        const childRelationships = relationships.filter(r => r.parentAccountId === account.id && r.isActive)
        let totalMinutes = 0
        const breakdown: any[] = []
        
        // Partner's own activities
        const partnerActivities = activities.filter(a => a.accountId === account.id)
        const partnerMinutes = partnerActivities.reduce((sum, a) => sum + (a.callDuration || 0), 0) / 60
        if (partnerMinutes > 0) {
          breakdown.push({ accountId: account.id, accountName: account.name, minutes: partnerMinutes })
          totalMinutes += partnerMinutes
        }
        
        // Child customers' activities
        childRelationships.forEach(rel => {
          const childAccount = accounts.find(a => a.id === rel.childAccountId)
          if (childAccount) {
            const childActivities = activities.filter(a => 
              a.accountId === rel.childAccountId && 
              a.providerAccountId === account.id
            )
            const childMinutes = childActivities.reduce((sum, a) => sum + (a.callDuration || 0), 0) / 60
            if (childMinutes > 0) {
              breakdown.push({ accountId: childAccount.id, accountName: childAccount.name, minutes: childMinutes })
              totalMinutes += childMinutes
            }
          }
        })
        
        if (totalMinutes > 0) {
          invoices.push({
            accountId: account.id,
            accountName: account.name,
            type: 'Integration Partner Invoice',
            totalMinutes,
            breakdown
          })
        }
      } else {
        // Direct customers and IP customers billed directly
        const accountActivities = activities.filter(a => a.accountId === account.id)
        const totalMinutes = accountActivities.reduce((sum, a) => sum + (a.callDuration || 0), 0) / 60
        
        if (totalMinutes > 0) {
          invoices.push({
            accountId: account.id,
            accountName: account.name,
            type: account.type === 'IP Customer' ? 'IP Customer Invoice' : 'Direct Customer Invoice',
            totalMinutes,
            breakdown: [{ accountId: account.id, accountName: account.name, minutes: totalMinutes }]
          })
        }
      }
    })
    
    return invoices
  }
}