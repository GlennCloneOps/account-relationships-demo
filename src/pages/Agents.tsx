import React, { useState } from 'react'
import { Box, Card, Typography, Stack, Button, Chip, Tabs, TabList, Tab, TabPanel, Table, IconButton, Modal, ModalDialog, ModalClose, FormControl, FormLabel, Input, Textarea, Select, Option, Checkbox, List, ListItem } from '@mui/joy'
import { dataService } from '../services/dataService'
import { useAuth } from '../contexts/AuthContext'
import { Agent } from '../types'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import ShareIcon from '@mui/icons-material/Share'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import BuildIcon from '@mui/icons-material/Build'
import PhoneIcon from '@mui/icons-material/Phone'

const Agents: React.FC = () => {
  const { currentUser } = useAuth()
  const [tabValue, setTabValue] = useState(0)
  const [shareModalOpen, setShareModalOpen] = useState(false)
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null)
  const [selectedGroups, setSelectedGroups] = useState<string[]>([])
  
  if (!currentUser) return null
  
  const agents = dataService.getAgentsByAccount(currentUser.accountId)
  const ownAgents = agents.filter(a => !a.isShared)
  const sharedAgents = agents.filter(a => a.isShared)
  const customerGroups = dataService.getCustomerGroupsByAccount(currentUser.accountId)
  const tools = dataService.getToolsByAccount(currentUser.accountId)
  
  const canCreateAgents = currentUser.accountType === 'CloneOps' || 
                          currentUser.accountType === 'Integration Partner' || 
                          currentUser.accountType === 'Direct Customer'
  
  const canShareAgents = currentUser.accountType === 'CloneOps' || 
                         currentUser.accountType === 'Integration Partner'
  
  const handleShareAgent = () => {
    if (selectedAgent && selectedGroups.length > 0) {
      selectedGroups.forEach(groupId => {
        dataService.shareAgentToGroup(selectedAgent.id, groupId)
      })
      setShareModalOpen(false)
      setSelectedGroups([])
      setSelectedAgent(null)
    }
  }
  
  const openShareModal = (agent: Agent) => {
    setSelectedAgent(agent)
    setSelectedGroups(agent.sharedToGroupIds || [])
    setShareModalOpen(true)
  }
  
  const getSharedFromName = (accountId?: string) => {
    if (!accountId) return 'Unknown'
    const account = dataService.getAccount(accountId)
    return account?.name || 'Unknown'
  }
  
  const getToolNames = (toolIds: string[]) => {
    return toolIds.map(id => {
      const tool = tools.find(t => t.id === id)
      return tool?.name
    }).filter(Boolean).join(', ')
  }

  return (
    <Stack spacing={3}>
      {/* Header */}
      <Card>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack>
            <Typography level="h4">Agents</Typography>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Manage voice agents and their configurations
            </Typography>
          </Stack>
          {canCreateAgents && (
            <Button
              startDecorator={<AddIcon />}
              onClick={() => setCreateModalOpen(true)}
            >
              Create Agent
            </Button>
          )}
        </Stack>
      </Card>

      {/* Tabs */}
      <Card>
        <Tabs value={tabValue} onChange={(_, value) => setTabValue(value as number)}>
          <TabList>
            <Tab>
              My Agents ({ownAgents.length})
            </Tab>
            <Tab>
              Shared Agents ({sharedAgents.length})
            </Tab>
            {(currentUser.accountType === 'CloneOps' || currentUser.accountType === 'Integration Partner') && (
              <Tab>
                Agent Marketplace
              </Tab>
            )}
          </TabList>
          
          {/* My Agents Tab */}
          <TabPanel value={0}>
            {ownAgents.length === 0 ? (
              <Box sx={{ p: 4, textAlign: 'center' }}>
                <SmartToyIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                <Typography level="h4" sx={{ mb: 1 }}>No Agents Yet</Typography>
                <Typography level="body-md" sx={{ color: 'text.secondary', mb: 3 }}>
                  {canCreateAgents ? 
                    'Create your first agent to get started' : 
                    'You can only use agents shared with you'}
                </Typography>
                {canCreateAgents && (
                  <Button
                    startDecorator={<AddIcon />}
                    onClick={() => setCreateModalOpen(true)}
                  >
                    Create Your First Agent
                  </Button>
                )}
              </Box>
            ) : (
              <Table>
                <thead>
                  <tr>
                    <th>Agent Name</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Tools</th>
                    <th>Shared To</th>
                    <th>Phone</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {ownAgents.map(agent => {
                    const sharedGroups = customerGroups.filter(g => 
                      agent.sharedToGroupIds?.includes(g.id)
                    )
                    return (
                      <tr key={agent.id}>
                        <td>
                          <Stack>
                            <Typography level="body-md">{agent.name}</Typography>
                            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                              {agent.description}
                            </Typography>
                          </Stack>
                        </td>
                        <td>
                          <Chip size="sm" variant="soft">
                            {agent.type}
                          </Chip>
                        </td>
                        <td>
                          <Chip 
                            size="sm"
                            color={agent.status === 'active' ? 'success' : 'neutral'}
                            variant="soft"
                          >
                            {agent.status}
                          </Chip>
                        </td>
                        <td>
                          <Typography level="body-sm">
                            {getToolNames(agent.toolIds) || 'No tools'}
                          </Typography>
                        </td>
                        <td>
                          {sharedGroups.length > 0 ? (
                            <Stack direction="row" spacing={0.5}>
                              {sharedGroups.slice(0, 2).map(g => (
                                <Chip key={g.id} size="sm" variant="soft" color="primary">
                                  {g.name}
                                </Chip>
                              ))}
                              {sharedGroups.length > 2 && (
                                <Chip size="sm" variant="soft" color="neutral">
                                  +{sharedGroups.length - 2}
                                </Chip>
                              )}
                            </Stack>
                          ) : (
                            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                              Not shared
                            </Typography>
                          )}
                        </td>
                        <td>
                          {agent.phoneNumber ? (
                            <Chip size="sm" variant="soft" startDecorator={<PhoneIcon />}>
                              {agent.phoneNumber}
                            </Chip>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td>
                          <Stack direction="row" spacing={1}>
                            <IconButton size="sm" variant="soft">
                              <EditIcon />
                            </IconButton>
                            {canShareAgents && (
                              <IconButton 
                                size="sm" 
                                variant="soft"
                                color="primary"
                                onClick={() => openShareModal(agent)}
                              >
                                <ShareIcon />
                              </IconButton>
                            )}
                          </Stack>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </Table>
            )}
          </TabPanel>
          
          {/* Shared Agents Tab */}
          <TabPanel value={1}>
            {sharedAgents.length === 0 ? (
              <Box sx={{ p: 4, textAlign: 'center' }}>
                <Typography level="body-md" sx={{ color: 'text.secondary' }}>
                  No agents have been shared with you yet
                </Typography>
              </Box>
            ) : (
              <Table>
                <thead>
                  <tr>
                    <th>Agent Name</th>
                    <th>Shared From</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Tools</th>
                    <th>Customer Parameters</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sharedAgents.map(agent => (
                    <tr key={agent.id}>
                      <td>
                        <Stack>
                          <Typography level="body-md">{agent.name}</Typography>
                          <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                            {agent.description}
                          </Typography>
                        </Stack>
                      </td>
                      <td>
                        <Chip size="sm" variant="soft" color="primary">
                          {getSharedFromName(agent.sharedFromAccountId)}
                        </Chip>
                      </td>
                      <td>
                        <Chip size="sm" variant="soft">
                          {agent.type}
                        </Chip>
                      </td>
                      <td>
                        <Chip 
                          size="sm"
                          color={agent.status === 'active' ? 'success' : 'neutral'}
                          variant="soft"
                        >
                          {agent.status}
                        </Chip>
                      </td>
                      <td>
                        <Stack direction="row" spacing={0.5}>
                          {agent.toolIds.slice(0, 2).map(toolId => {
                            const tool = tools.find(t => t.id === toolId)
                            return tool ? (
                              <Chip key={toolId} size="sm" variant="soft" startDecorator={<BuildIcon />}>
                                {tool.name}
                              </Chip>
                            ) : null
                          })}
                          {agent.toolIds.length > 2 && (
                            <Chip size="sm" variant="soft" color="neutral">
                              +{agent.toolIds.length - 2}
                            </Chip>
                          )}
                        </Stack>
                      </td>
                      <td>
                        {agent.customerParameters?.filter(p => p.isCustomerProvided).length || 0} required
                      </td>
                      <td>
                        <Button size="sm" variant="soft">
                          Configure
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </TabPanel>
          
          {/* Marketplace Tab */}
          {(currentUser.accountType === 'CloneOps' || currentUser.accountType === 'Integration Partner') && (
            <TabPanel value={2}>
              <Box sx={{ p: 4, textAlign: 'center' }}>
                <Typography level="h4" sx={{ mb: 2 }}>
                  Agent Marketplace
                </Typography>
                <Typography level="body-md" sx={{ color: 'text.secondary', mb: 3 }}>
                  Browse and install pre-built agents from CloneOps
                </Typography>
                <Stack spacing={2}>
                  <Card variant="outlined">
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack>
                        <Typography level="title-md">Dispatcher Assistant</Typography>
                        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                          Professional dispatch coordination and driver communication
                        </Typography>
                      </Stack>
                      <Button size="sm">Install</Button>
                    </Stack>
                  </Card>
                  <Card variant="outlined">
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack>
                        <Typography level="title-md">Freight Broker</Typography>
                        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                          Negotiates rates and books loads automatically
                        </Typography>
                      </Stack>
                      <Button size="sm">Install</Button>
                    </Stack>
                  </Card>
                </Stack>
              </Box>
            </TabPanel>
          )}
        </Tabs>
      </Card>

      {/* Share Agent Modal */}
      <Modal open={shareModalOpen} onClose={() => {
        setShareModalOpen(false)
        setSelectedAgent(null)
        setSelectedGroups([])
      }}>
        <ModalDialog sx={{ width: 500 }}>
          <ModalClose />
          <Typography level="h4" sx={{ mb: 2 }}>
            Share Agent to Customer Groups
          </Typography>
          {selectedAgent && (
            <Stack spacing={2}>
              <Card variant="outlined">
                <Typography level="title-md">{selectedAgent.name}</Typography>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                  {selectedAgent.description}
                </Typography>
              </Card>
              
              <FormControl>
                <FormLabel>Select Customer Groups</FormLabel>
                <Box sx={{ maxHeight: 300, overflow: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: 'sm', p: 1 }}>
                  <List>
                    {customerGroups.map(group => (
                      <ListItem key={group.id}>
                        <Checkbox
                          label={
                            <Stack>
                              <Typography level="body-md">{group.name}</Typography>
                              <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                                {group.memberIds.length} members
                              </Typography>
                            </Stack>
                          }
                          checked={selectedGroups.includes(group.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedGroups([...selectedGroups, group.id])
                            } else {
                              setSelectedGroups(selectedGroups.filter(id => id !== group.id))
                            }
                          }}
                        />
                      </ListItem>
                    ))}
                    {customerGroups.length === 0 && (
                      <Typography level="body-sm" sx={{ color: 'text.secondary', p: 2 }}>
                        No customer groups available. Create groups first.
                      </Typography>
                    )}
                  </List>
                </Box>
              </FormControl>
              
              <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                Note: When you share an agent, all associated tools will be automatically shared as well.
              </Typography>
              
              <Stack direction="row" spacing={2}>
                <Button variant="soft" onClick={() => {
                  setShareModalOpen(false)
                  setSelectedAgent(null)
                  setSelectedGroups([])
                }}>
                  Cancel
                </Button>
                <Button onClick={handleShareAgent}>
                  Share Agent
                </Button>
              </Stack>
            </Stack>
          )}
        </ModalDialog>
      </Modal>

      {/* Create Agent Modal */}
      <Modal open={createModalOpen} onClose={() => setCreateModalOpen(false)}>
        <ModalDialog sx={{ width: 500 }}>
          <ModalClose />
          <Typography level="h4" sx={{ mb: 2 }}>Create New Agent</Typography>
          <Stack spacing={2}>
            <FormControl>
              <FormLabel>Agent Name</FormLabel>
              <Input placeholder="e.g., Customer Service Bot" />
            </FormControl>
            <FormControl>
              <FormLabel>Description</FormLabel>
              <Textarea minRows={2} placeholder="What does this agent do?" />
            </FormControl>
            <FormControl>
              <FormLabel>Type</FormLabel>
              <Select defaultValue="voice">
                <Option value="voice">Voice</Option>
                <Option value="chat">Chat</Option>
              </Select>
            </FormControl>
            <FormControl>
              <FormLabel>System Prompt</FormLabel>
              <Textarea minRows={3} placeholder="You are a helpful assistant..." />
            </FormControl>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Note: This is a UI demonstration. Agent creation is simplified for demo purposes.
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button variant="soft" onClick={() => setCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setCreateModalOpen(false)}>
                Create Agent
              </Button>
            </Stack>
          </Stack>
        </ModalDialog>
      </Modal>
    </Stack>
  )
}

export default Agents