import React, { useState, useMemo } from 'react'
import { Box, Card, Typography, Stack, Button, Chip, Input, Select, Option, Table, IconButton, Modal, ModalDialog, ModalClose, FormControl, FormLabel, Textarea } from '@mui/joy'
import { dataService } from '../services/dataService'
import { Account, AccountRelationship, AccountType } from '../types'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import SearchIcon from '@mui/icons-material/Search'
import FilterListIcon from '@mui/icons-material/FilterList'
import FileUploadIcon from '@mui/icons-material/FileUpload'
import { useNavigate } from 'react-router'

const Accounts: React.FC = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  
  const accounts = dataService.getAccounts().filter(a => a.id !== 'cloneops-main')
  const relationships = dataService.getAccountRelationships()
  
  const filteredAccounts = useMemo(() => {
    return accounts.filter(account => {
      const matchesSearch = account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           account.email.toLowerCase().includes(searchTerm.toLowerCase())
      
      if (filterType === 'all') return matchesSearch
      
      // Filter by relationship type
      const accountRelationships = relationships.filter(r => r.childAccountId === account.id && r.isActive)
      if (filterType === 'direct' && accountRelationships.some(r => r.relationshipType === 'Direct Customer')) {
        return matchesSearch
      }
      if (filterType === 'partner' && accountRelationships.some(r => r.relationshipType === 'Integration Partner')) {
        return matchesSearch
      }
      if (filterType === 'ip-customer' && accountRelationships.some(r => r.relationshipType === 'IP Customer')) {
        return matchesSearch
      }
      
      return false
    })
  }, [accounts, relationships, searchTerm, filterType])
  
  const getAccountRelationships = (accountId: string) => {
    return relationships.filter(r => r.childAccountId === accountId && r.isActive)
  }
  
  const getParentNames = (accountId: string) => {
    const rels = getAccountRelationships(accountId)
    return rels.map(r => {
      const parent = dataService.getAccount(r.parentAccountId)
      return parent?.name || 'Unknown'
    }).join(', ')
  }

  return (
    <Stack spacing={3}>
      {/* Header */}
      <Card>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography level="h4">All Accounts</Typography>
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
              Create Account
            </Button>
          </Stack>
        </Stack>
      </Card>

      {/* Filters */}
      <Card>
        <Stack direction="row" spacing={2}>
          <Input
            placeholder="Search accounts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            startDecorator={<SearchIcon />}
            sx={{ flex: 1 }}
          />
          <Select
            value={filterType}
            onChange={(_, value) => setFilterType(value as string)}
            startDecorator={<FilterListIcon />}
            sx={{ minWidth: 200 }}
          >
            <Option value="all">All Accounts</Option>
            <Option value="direct">Direct Customers</Option>
            <Option value="partner">Integration Partners</Option>
            <Option value="ip-customer">IP Customers</Option>
          </Select>
        </Stack>
      </Card>

      {/* Accounts Table */}
      <Card>
        <Table>
          <thead>
            <tr>
              <th>Account Name</th>
              <th>Email</th>
              <th>Type</th>
              <th>Parent Account(s)</th>
              <th>Status</th>
              <th>Plan</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAccounts.map(account => {
              const accountRels = getAccountRelationships(account.id)
              return (
                <tr key={account.id}>
                  <td>{account.name}</td>
                  <td>{account.email}</td>
                  <td>
                    <Stack spacing={0.5}>
                      {accountRels.map(rel => (
                        <Chip
                          key={rel.id}
                          size="sm"
                          variant="soft"
                          color={
                            rel.relationshipType === 'Direct Customer' ? 'neutral' :
                            rel.relationshipType === 'Integration Partner' ? 'success' :
                            'warning'
                          }
                        >
                          {rel.relationshipType}
                        </Chip>
                      ))}
                    </Stack>
                  </td>
                  <td>{getParentNames(account.id)}</td>
                  <td>
                    <Chip
                      size="sm"
                      color={account.status === 'active' ? 'success' : 'neutral'}
                      variant="soft"
                    >
                      {account.status}
                    </Chip>
                  </td>
                  <td>{account.subscriptionConfig?.plan || '-'}</td>
                  <td>
                    <Stack direction="row" spacing={1}>
                      <IconButton
                        size="sm"
                        variant="soft"
                        onClick={() => navigate(`/accounts/${account.id}`)}
                      >
                        <EditIcon />
                      </IconButton>
                    </Stack>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </Table>
      </Card>

      {/* Create Account Modal */}
      <Modal open={createModalOpen} onClose={() => setCreateModalOpen(false)}>
        <ModalDialog sx={{ width: 500 }}>
          <ModalClose />
          <Typography level="h4" sx={{ mb: 2 }}>Create New Account</Typography>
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
              <FormLabel>Account Relationship</FormLabel>
              <Select defaultValue="direct-cloneops">
                <Option value="direct-cloneops">Direct Customer of CloneOps</Option>
                <Option value="partner-cloneops">Integration Partner of CloneOps</Option>
                <Option value="ip-trust">IP Customer of Trust Factoring</Option>
                <Option value="ip-shipfast">IP Customer of ShipFast TMS</Option>
              </Select>
            </FormControl>
            <FormControl>
              <FormLabel>Initial User Email (optional)</FormLabel>
              <Input type="email" placeholder="user@company.com" />
            </FormControl>
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              <Button variant="soft" onClick={() => setCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                // In a real app, this would create the account
                setCreateModalOpen(false)
              }}>
                Create Account
              </Button>
            </Stack>
          </Stack>
        </ModalDialog>
      </Modal>

      {/* Upload Modal */}
      <Modal open={uploadModalOpen} onClose={() => setUploadModalOpen(false)}>
        <ModalDialog sx={{ width: 500 }}>
          <ModalClose />
          <Typography level="h4" sx={{ mb: 2 }}>Import Accounts</Typography>
          <Stack spacing={2}>
            <Typography level="body-md">
              Upload a CSV or XLSX file to bulk import customer accounts.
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

export default Accounts