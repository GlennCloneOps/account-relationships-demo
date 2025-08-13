import React, { useState } from 'react'
import { Box, Card, Typography, Stack, Button, Chip, Table, IconButton, Modal, ModalDialog, ModalClose, FormControl, FormLabel, Input, Textarea, Select, Option, Checkbox, List, ListItem } from '@mui/joy'
import { dataService } from '../services/dataService'
import { useAuth } from '../contexts/AuthContext'
import { CustomerGroup } from '../types'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import GroupIcon from '@mui/icons-material/Group'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import PersonAddIcon from '@mui/icons-material/PersonAdd'

const CustomerGroups: React.FC = () => {
  const { currentUser } = useAuth()
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [selectedGroup, setSelectedGroup] = useState<CustomerGroup | null>(null)
  const [groupName, setGroupName] = useState('')
  const [groupDescription, setGroupDescription] = useState('')
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])
  const [selectedAgents, setSelectedAgents] = useState<string[]>([])
  
  if (!currentUser || (currentUser.accountType !== 'CloneOps' && currentUser.accountType !== 'Integration Partner')) {
    return (
      <Card>
        <Typography>This page is only available for CloneOps and Integration Partners.</Typography>
      </Card>
    )
  }
  
  const customerGroups = dataService.getCustomerGroupsByAccount(currentUser.accountId)
  const childRelationships = dataService.getAccountRelationshipsByParent(currentUser.accountId)
  const accounts = dataService.getAccounts()
  const agents = dataService.getAgents().filter(a => a.accountId === currentUser.accountId)
  
  const childAccounts = childRelationships.map(rel => 
    accounts.find(a => a.id === rel.childAccountId)
  ).filter(Boolean)
  
  const handleCreateGroup = () => {
    if (groupName) {
      dataService.createCustomerGroup({
        accountId: currentUser.accountId,
        name: groupName,
        description: groupDescription,
        memberIds: selectedMembers,
        sharedAgentIds: selectedAgents
      })
      
      // Share agents to group
      selectedAgents.forEach(agentId => {
        const newGroup = customerGroups[customerGroups.length - 1]
        if (newGroup) {
          dataService.shareAgentToGroup(agentId, newGroup.id)
        }
      })
      
      setCreateModalOpen(false)
      resetForm()
    }
  }
  
  const handleEditGroup = () => {
    if (selectedGroup && groupName) {
      dataService.updateCustomerGroup(selectedGroup.id, {
        name: groupName,
        description: groupDescription,
        memberIds: selectedMembers,
        sharedAgentIds: selectedAgents
      })
      
      setEditModalOpen(false)
      resetForm()
    }
  }
  
  const handleDeleteGroup = (groupId: string) => {
    if (confirm('Are you sure you want to delete this group?')) {
      dataService.deleteCustomerGroup(groupId)
    }
  }
  
  const resetForm = () => {
    setGroupName('')
    setGroupDescription('')
    setSelectedMembers([])
    setSelectedAgents([])
    setSelectedGroup(null)
  }
  
  const openEditModal = (group: CustomerGroup) => {
    setSelectedGroup(group)
    setGroupName(group.name)
    setGroupDescription(group.description || '')
    setSelectedMembers(group.memberIds)
    setSelectedAgents(group.sharedAgentIds)
    setEditModalOpen(true)
  }

  return (
    <Stack spacing={3}>
      {/* Header */}
      <Card>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack>
            <Typography level="h4">Customer Groups</Typography>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Organize customers and manage shared agents
            </Typography>
          </Stack>
          <Button
            startDecorator={<AddIcon />}
            onClick={() => setCreateModalOpen(true)}
          >
            Create Group
          </Button>
        </Stack>
      </Card>

      {/* Groups Grid */}
      {customerGroups.length === 0 ? (
        <Card>
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <GroupIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
            <Typography level="h4" sx={{ mb: 1 }}>No Customer Groups</Typography>
            <Typography level="body-md" sx={{ color: 'text.secondary', mb: 3 }}>
              Create groups to organize your customers and share agents efficiently
            </Typography>
            <Button
              startDecorator={<AddIcon />}
              onClick={() => setCreateModalOpen(true)}
            >
              Create Your First Group
            </Button>
          </Box>
        </Card>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: 2 }}>
          {customerGroups.map(group => {
            const members = group.memberIds.map(id => accounts.find(a => a.id === id)).filter(Boolean)
            const sharedAgents = group.sharedAgentIds.map(id => agents.find(a => a.id === id)).filter(Boolean)
            
            return (
              <Card key={group.id}>
                <Stack spacing={2}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Stack>
                      <Typography level="title-lg">{group.name}</Typography>
                      {group.description && (
                        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                          {group.description}
                        </Typography>
                      )}
                    </Stack>
                    <Stack direction="row" spacing={1}>
                      <IconButton
                        size="sm"
                        variant="soft"
                        onClick={() => openEditModal(group)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="sm"
                        variant="soft"
                        color="danger"
                        onClick={() => handleDeleteGroup(group.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Stack>
                  </Stack>
                  
                  <Box>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                      <PersonAddIcon fontSize="small" />
                      <Typography level="body-sm" sx={{ fontWeight: 'bold' }}>
                        Members ({members.length})
                      </Typography>
                    </Stack>
                    {members.length > 0 ? (
                      <Stack direction="row" spacing={0.5} flexWrap="wrap">
                        {members.slice(0, 3).map(member => (
                          <Chip key={member!.id} size="sm" variant="soft">
                            {member!.name}
                          </Chip>
                        ))}
                        {members.length > 3 && (
                          <Chip size="sm" variant="soft" color="neutral">
                            +{members.length - 3} more
                          </Chip>
                        )}
                      </Stack>
                    ) : (
                      <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                        No members
                      </Typography>
                    )}
                  </Box>
                  
                  <Box>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                      <SmartToyIcon fontSize="small" />
                      <Typography level="body-sm" sx={{ fontWeight: 'bold' }}>
                        Shared Agents ({sharedAgents.length})
                      </Typography>
                    </Stack>
                    {sharedAgents.length > 0 ? (
                      <Stack direction="row" spacing={0.5} flexWrap="wrap">
                        {sharedAgents.slice(0, 3).map(agent => (
                          <Chip key={agent!.id} size="sm" variant="soft" color="primary">
                            {agent!.name}
                          </Chip>
                        ))}
                        {sharedAgents.length > 3 && (
                          <Chip size="sm" variant="soft" color="neutral">
                            +{sharedAgents.length - 3} more
                          </Chip>
                        )}
                      </Stack>
                    ) : (
                      <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                        No shared agents
                      </Typography>
                    )}
                  </Box>
                </Stack>
              </Card>
            )
          })}
        </Box>
      )}

      {/* Create/Edit Modal */}
      <Modal open={createModalOpen || editModalOpen} onClose={() => {
        setCreateModalOpen(false)
        setEditModalOpen(false)
        resetForm()
      }}>
        <ModalDialog sx={{ width: 500, maxHeight: '90vh', overflow: 'auto' }}>
          <ModalClose />
          <Typography level="h4" sx={{ mb: 2 }}>
            {editModalOpen ? 'Edit Customer Group' : 'Create Customer Group'}
          </Typography>
          <Stack spacing={2}>
            <FormControl>
              <FormLabel>Group Name</FormLabel>
              <Input
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder="e.g., Premium Customers"
              />
            </FormControl>
            
            <FormControl>
              <FormLabel>Description (optional)</FormLabel>
              <Textarea
                value={groupDescription}
                onChange={(e) => setGroupDescription(e.target.value)}
                minRows={2}
                placeholder="Describe the purpose of this group"
              />
            </FormControl>
            
            <FormControl>
              <FormLabel>Select Members</FormLabel>
              <Box sx={{ maxHeight: 200, overflow: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: 'sm', p: 1 }}>
                <List>
                  {childAccounts.map(account => (
                    <ListItem key={account!.id}>
                      <Checkbox
                        label={account!.name}
                        checked={selectedMembers.includes(account!.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedMembers([...selectedMembers, account!.id])
                          } else {
                            setSelectedMembers(selectedMembers.filter(id => id !== account!.id))
                          }
                        }}
                      />
                    </ListItem>
                  ))}
                  {childAccounts.length === 0 && (
                    <Typography level="body-sm" sx={{ color: 'text.secondary', p: 2 }}>
                      No customers available
                    </Typography>
                  )}
                </List>
              </Box>
            </FormControl>
            
            <FormControl>
              <FormLabel>Share Agents to Group</FormLabel>
              <Box sx={{ maxHeight: 200, overflow: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: 'sm', p: 1 }}>
                <List>
                  {agents.map(agent => (
                    <ListItem key={agent.id}>
                      <Checkbox
                        label={agent.name}
                        checked={selectedAgents.includes(agent.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedAgents([...selectedAgents, agent.id])
                          } else {
                            setSelectedAgents(selectedAgents.filter(id => id !== agent.id))
                          }
                        }}
                      />
                    </ListItem>
                  ))}
                  {agents.length === 0 && (
                    <Typography level="body-sm" sx={{ color: 'text.secondary', p: 2 }}>
                      No agents available. Create agents first.
                    </Typography>
                  )}
                </List>
              </Box>
            </FormControl>
            
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Button variant="soft" onClick={() => {
                setCreateModalOpen(false)
                setEditModalOpen(false)
                resetForm()
              }}>
                Cancel
              </Button>
              <Button onClick={editModalOpen ? handleEditGroup : handleCreateGroup}>
                {editModalOpen ? 'Save Changes' : 'Create Group'}
              </Button>
            </Stack>
          </Stack>
        </ModalDialog>
      </Modal>
    </Stack>
  )
}

export default CustomerGroups