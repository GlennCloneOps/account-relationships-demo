import React, { useState } from 'react'
import { Box, Card, Typography, Stack, Button, Chip, Input, Table, IconButton, Modal, ModalDialog, ModalClose, FormControl, FormLabel, Textarea, Select, Option, Checkbox } from '@mui/joy'
import { dataService } from '../services/dataService'
import { useAuth } from '../contexts/AuthContext'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import SearchIcon from '@mui/icons-material/Search'
import FileUploadIcon from '@mui/icons-material/FileUpload'
import GroupAddIcon from '@mui/icons-material/GroupAdd'
import { useNavigate } from 'react-router'

const Customers: React.FC = () => {
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [selectedGroups, setSelectedGroups] = useState<string[]>([])
  
  if (!currentUser || currentUser.accountType !== 'Integration Partner') {
    return (
      <Card>
        <Typography>This page is only available for Integration Partners.</Typography>
      </Card>
    )
  }
  
  const relationships = dataService.getAccountRelationshipsByParent(currentUser.accountId)
  const customerGroups = dataService.getCustomerGroupsByAccount(currentUser.accountId)
  const accounts = dataService.getAccounts()
  
  const customers = relationships.map(rel => {
    const account = accounts.find(a => a.id === rel.childAccountId)
    return {
      ...account,
      relationship: rel
    }
  }).filter(c => c && c.name?.toLowerCase().includes(searchTerm.toLowerCase()))
  
  const getCustomerGroups = (customerId: string) => {
    return customerGroups.filter(g => g.memberIds.includes(customerId))
  }

  return (
    <Stack spacing={3}>
      {/* Header */}
      <Card>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack>
            <Typography level="h4">IP Customers</Typography>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Manage your Integration Partner customers
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1}>
            <Button
              startDecorator={<FileUploadIcon />}
              variant="soft"
              onClick={() => setUploadModalOpen(true)}
            >
              Import CSV/XLSX
            </Button>
            <Button
              startDecorator={<AddIcon />}
              onClick={() => setCreateModalOpen(true)}
            >
              Add Customer
            </Button>
          </Stack>
        </Stack>
      </Card>

      {/* Search */}
      <Card>
        <Input
          placeholder="Search customers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          startDecorator={<SearchIcon />}
        />
      </Card>

      {/* Customers Table */}
      <Card>
        <Table>
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Customer Groups</th>
              <th>Status</th>
              <th>Plan</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => {
              if (!customer) return null
              const groups = getCustomerGroups(customer.id!)
              return (
                <tr key={customer.id}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>
                    <Stack direction="row" spacing={0.5} flexWrap="wrap">
                      {groups.map(group => (
                        <Chip
                          key={group.id}
                          size="sm"
                          variant="soft"
                          color="primary"
                        >
                          {group.name}
                        </Chip>
                      ))}
                      {groups.length === 0 && (
                        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                          No groups
                        </Typography>
                      )}
                    </Stack>
                  </td>
                  <td>
                    <Chip
                      size="sm"
                      color={customer.relationship.isActive ? 'success' : 'neutral'}
                      variant="soft"
                    >
                      {customer.relationship.isActive ? 'Active' : 'Inactive'}
                    </Chip>
                  </td>
                  <td>{customer.subscriptionConfig?.plan || '-'}</td>
                  <td>
                    <Stack direction="row" spacing={1}>
                      <IconButton
                        size="sm"
                        variant="soft"
                        onClick={() => navigate(`/accounts/${customer.id}`)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="sm"
                        variant="soft"
                        color="danger"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Stack>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </Table>
        
        {customers.length === 0 && (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Typography level="body-md" sx={{ color: 'text.secondary' }}>
              No customers found
            </Typography>
          </Box>
        )}
      </Card>

      {/* Create Customer Modal */}
      <Modal open={createModalOpen} onClose={() => setCreateModalOpen(false)}>
        <ModalDialog sx={{ width: 500 }}>
          <ModalClose />
          <Typography level="h4" sx={{ mb: 2 }}>Add IP Customer</Typography>
          <Stack spacing={2}>
            <FormControl>
              <FormLabel>Company Name</FormLabel>
              <Input placeholder="Enter company name" />
            </FormControl>
            <FormControl>
              <FormLabel>Email</FormLabel>
              <Input type="email" placeholder="company@example.com" />
            </FormControl>
            <FormControl>
              <FormLabel>Phone</FormLabel>
              <Input placeholder="555-0100" />
            </FormControl>
            <FormControl>
              <FormLabel>Address</FormLabel>
              <Textarea minRows={2} placeholder="Street address, City, State, ZIP" />
            </FormControl>
            <FormControl>
              <FormLabel>Customer Groups</FormLabel>
              <Stack spacing={1}>
                {customerGroups.map(group => (
                  <Checkbox
                    key={group.id}
                    label={group.name}
                    checked={selectedGroups.includes(group.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedGroups([...selectedGroups, group.id])
                      } else {
                        setSelectedGroups(selectedGroups.filter(id => id !== group.id))
                      }
                    }}
                  />
                ))}
                {customerGroups.length === 0 && (
                  <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                    No customer groups available. Create groups first.
                  </Typography>
                )}
              </Stack>
            </FormControl>
            <FormControl>
              <FormLabel>Initial User Email (optional)</FormLabel>
              <Input type="email" placeholder="user@company.com" />
            </FormControl>
            <Checkbox label="Send invitation email" defaultChecked />
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Button variant="soft" onClick={() => setCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                // In a real app, this would create the customer
                setCreateModalOpen(false)
                setSelectedGroups([])
              }}>
                Create Customer
              </Button>
            </Stack>
          </Stack>
        </ModalDialog>
      </Modal>

      {/* Upload Modal */}
      <Modal open={uploadModalOpen} onClose={() => setUploadModalOpen(false)}>
        <ModalDialog sx={{ width: 500 }}>
          <ModalClose />
          <Typography level="h4" sx={{ mb: 2 }}>Bulk Import IP Customers</Typography>
          <Stack spacing={2}>
            <Typography level="body-md">
              Upload a CSV or XLSX file to bulk import IP customer accounts.
            </Typography>
            <Box
              sx={{
                border: '2px dashed',
                borderColor: 'divider',
                borderRadius: 'sm',
                p: 4,
                textAlign: 'center',
                bgcolor: 'background.level1',
                cursor: 'pointer',
                '&:hover': {
                  borderColor: 'primary.main',
                  bgcolor: 'primary.softBg'
                }
              }}
            >
              <FileUploadIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
              <Typography level="body-md">
                Click to browse or drag and drop
              </Typography>
              <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                CSV or XLSX files only
              </Typography>
            </Box>
            <FormControl>
              <FormLabel>Assign to Customer Groups</FormLabel>
              <Select multiple defaultValue={[]}>
                {customerGroups.map(group => (
                  <Option key={group.id} value={group.id}>
                    {group.name}
                  </Option>
                ))}
              </Select>
            </FormControl>
            <Button variant="soft" download>
              Download Template
            </Button>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Note: This is a UI demonstration. File upload functionality is not implemented.
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button variant="soft" onClick={() => setUploadModalOpen(false)}>
                Cancel
              </Button>
              <Button disabled>
                Import
              </Button>
            </Stack>
          </Stack>
        </ModalDialog>
      </Modal>
    </Stack>
  )
}

export default Customers