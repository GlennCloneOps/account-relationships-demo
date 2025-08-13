import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import { Box, Card, Typography, Stack, Button, Chip, Tabs, TabList, Tab, TabPanel, FormControl, FormLabel, Input, Textarea, Select, Option, Table, IconButton, Modal, ModalDialog, ModalClose, RadioGroup, Radio, Divider } from '@mui/joy'
import { dataService } from '../services/dataService'
import { useAuth } from '../contexts/AuthContext'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import EditIcon from '@mui/icons-material/Edit'
import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import ReceiptIcon from '@mui/icons-material/Receipt'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import ApiIcon from '@mui/icons-material/Api'
import { InvoiceMode } from '../types'

const AccountDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const [tabValue, setTabValue] = useState(0)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [relationshipModalOpen, setRelationshipModalOpen] = useState(false)
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false)
  const [invoiceMode, setInvoiceMode] = useState<InvoiceMode>('Invoice Integration Partner')
  
  const account = id ? dataService.getAccount(id) : null
  const relationships = id ? dataService.getAccountRelationshipsByChild(id) : []
  const childRelationships = id ? dataService.getAccountRelationshipsByParent(id) : []
  const activities = id ? dataService.getActivitiesByAccount(id) : []
  const accounts = dataService.getAccounts()
  
  if (!account) {
    return (
      <Card>
        <Typography>Account not found</Typography>
      </Card>
    )
  }
  
  const isIntegrationPartner = relationships.some(r => r.relationshipType === 'Integration Partner')
  const totalCallMinutes = activities.reduce((sum, a) => sum + (a.callDuration || 0), 0) / 60
  
  const handleInvoiceModeChange = (mode: InvoiceMode) => {
    dataService.updateAccount(account.id, { invoiceMode: mode })
    setInvoiceMode(mode)
  }
  
  const calculateInvoice = () => {
    const invoices = dataService.calculateInvoices()
    const accountInvoice = invoices.find(i => i.accountId === account.id)
    return accountInvoice
  }

  return (
    <Stack spacing={3}>
      {/* Header */}
      <Card>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack direction="row" spacing={2} alignItems="center">
            <IconButton onClick={() => navigate('/accounts')}>
              <ArrowBackIcon />
            </IconButton>
            <Stack>
              <Typography level="h4">{account.name}</Typography>
              <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                {account.email} • {account.phone}
              </Typography>
            </Stack>
          </Stack>
          <Stack direction="row" spacing={1}>
            <Button
              startDecorator={<EditIcon />}
              variant="soft"
              onClick={() => setEditModalOpen(true)}
            >
              Edit Account
            </Button>
            {isIntegrationPartner && (
              <Button
                startDecorator={<ReceiptIcon />}
                onClick={() => setInvoiceModalOpen(true)}
              >
                Create Invoice
              </Button>
            )}
          </Stack>
        </Stack>
      </Card>

      {/* Tabs */}
      <Card>
        <Tabs value={tabValue} onChange={(_, value) => setTabValue(value as number)}>
          <TabList>
            <Tab>Details</Tab>
            <Tab>Relationships</Tab>
            <Tab>API Keys</Tab>
            {isIntegrationPartner && <Tab>Billing</Tab>}
          </TabList>
          
          {/* Details Tab */}
          <TabPanel value={0}>
            <Stack spacing={3}>
              <Box>
                <Typography level="title-md" sx={{ mb: 2 }}>Account Information</Typography>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={4}>
                    <Box flex={1}>
                      <Typography level="body-sm" sx={{ color: 'text.secondary' }}>Status</Typography>
                      <Chip
                        color={account.status === 'active' ? 'success' : 'neutral'}
                        variant="soft"
                      >
                        {account.status}
                      </Chip>
                    </Box>
                    <Box flex={1}>
                      <Typography level="body-sm" sx={{ color: 'text.secondary' }}>Created</Typography>
                      <Typography>{new Date(account.createdAt).toLocaleDateString()}</Typography>
                    </Box>
                  </Stack>
                  
                  <Box>
                    <Typography level="body-sm" sx={{ color: 'text.secondary' }}>Address</Typography>
                    <Typography>
                      {account.address.street}, {account.address.city}, {account.address.state} {account.address.zip}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
              
              {account.subscriptionConfig && (
                <Box>
                  <Typography level="title-md" sx={{ mb: 2 }}>Subscription</Typography>
                  <Stack direction="row" spacing={2}>
                    <Card variant="outlined">
                      <Typography level="body-sm" sx={{ color: 'text.secondary' }}>Plan</Typography>
                      <Typography level="h4">{account.subscriptionConfig.plan}</Typography>
                    </Card>
                    <Card variant="outlined">
                      <Typography level="body-sm" sx={{ color: 'text.secondary' }}>Monthly Minutes</Typography>
                      <Typography level="h4">{account.subscriptionConfig.limits.monthlyMinutes.toLocaleString()}</Typography>
                    </Card>
                    <Card variant="outlined">
                      <Typography level="body-sm" sx={{ color: 'text.secondary' }}>User Limit</Typography>
                      <Typography level="h4">{account.subscriptionConfig.limits.users}</Typography>
                    </Card>
                    <Card variant="outlined">
                      <Typography level="body-sm" sx={{ color: 'text.secondary' }}>Minutes Used</Typography>
                      <Typography level="h4">{totalCallMinutes.toFixed(0)}</Typography>
                    </Card>
                  </Stack>
                </Box>
              )}
            </Stack>
          </TabPanel>
          
          {/* Relationships Tab */}
          <TabPanel value={1}>
            <Stack spacing={3}>
              {/* Parent Relationships */}
              <Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Typography level="title-md">Parent Relationships</Typography>
                  {currentUser?.accountType === 'CloneOps' && (
                    <Button
                      size="sm"
                      startDecorator={<AddIcon />}
                      onClick={() => setRelationshipModalOpen(true)}
                    >
                      Add Relationship
                    </Button>
                  )}
                </Stack>
                {relationships.length > 0 ? (
                  <Table>
                    <thead>
                      <tr>
                        <th>Parent Account</th>
                        <th>Relationship Type</th>
                        <th>Status</th>
                        <th>Created</th>
                        {currentUser?.accountType === 'CloneOps' && <th>Actions</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {relationships.map(rel => {
                        const parentAccount = accounts.find(a => a.id === rel.parentAccountId)
                        return (
                          <tr key={rel.id}>
                            <td>{parentAccount?.name}</td>
                            <td>
                              <Chip size="sm" variant="soft">
                                {rel.relationshipType}
                              </Chip>
                            </td>
                            <td>
                              <Chip
                                size="sm"
                                color={rel.isActive ? 'success' : 'neutral'}
                                variant="soft"
                              >
                                {rel.isActive ? 'Active' : 'Inactive'}
                              </Chip>
                            </td>
                            <td>{new Date(rel.createdAt).toLocaleDateString()}</td>
                            {currentUser?.accountType === 'CloneOps' && (
                              <td>
                                <IconButton size="sm" variant="soft" color="danger">
                                  <DeleteIcon />
                                </IconButton>
                              </td>
                            )}
                          </tr>
                        )
                      })}
                    </tbody>
                  </Table>
                ) : (
                  <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                    No parent relationships
                  </Typography>
                )}
              </Box>
              
              {/* Child Relationships */}
              {childRelationships.length > 0 && (
                <Box>
                  <Typography level="title-md" sx={{ mb: 2 }}>Child Accounts</Typography>
                  <Table>
                    <thead>
                      <tr>
                        <th>Child Account</th>
                        <th>Relationship Type</th>
                        <th>Status</th>
                        <th>Created</th>
                      </tr>
                    </thead>
                    <tbody>
                      {childRelationships.map(rel => {
                        const childAccount = accounts.find(a => a.id === rel.childAccountId)
                        return (
                          <tr key={rel.id}>
                            <td>{childAccount?.name}</td>
                            <td>
                              <Chip size="sm" variant="soft">
                                {rel.relationshipType}
                              </Chip>
                            </td>
                            <td>
                              <Chip
                                size="sm"
                                color={rel.isActive ? 'success' : 'neutral'}
                                variant="soft"
                              >
                                {rel.isActive ? 'Active' : 'Inactive'}
                              </Chip>
                            </td>
                            <td>{new Date(rel.createdAt).toLocaleDateString()}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </Table>
                </Box>
              )}
            </Stack>
          </TabPanel>
          
          {/* API Keys Tab */}
          <TabPanel value={2}>
            <Stack spacing={3}>
              <Typography level="title-md">Account API Key</Typography>
              <Card variant="outlined">
                <Stack direction="row" spacing={2} alignItems="center">
                  <ApiIcon />
                  <Box flex={1}>
                    <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                      API Key (Account Token)
                    </Typography>
                    <Typography sx={{ fontFamily: 'monospace' }}>
                      {account.apiKey}
                    </Typography>
                  </Box>
                  <Button size="sm" variant="soft">
                    Copy
                  </Button>
                </Stack>
              </Card>
              <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                This API key is tied to the account and won't fail when users leave the company.
                Use this key for workflows and integrations.
              </Typography>
            </Stack>
          </TabPanel>
          
          {/* Billing Tab */}
          {isIntegrationPartner && (
            <TabPanel value={3}>
              <Stack spacing={3}>
                <Box>
                  <Typography level="title-md" sx={{ mb: 2 }}>Invoice Mode</Typography>
                  <RadioGroup
                    value={account.invoiceMode || 'Invoice Integration Partner'}
                    onChange={(e) => handleInvoiceModeChange(e.target.value as InvoiceMode)}
                  >
                    <Radio
                      value="Invoice Integration Partner"
                      label={
                        <Stack>
                          <Typography>Invoice Integration Partner</Typography>
                          <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                            Bill this Integration Partner for all their IP Customer usage
                          </Typography>
                        </Stack>
                      }
                    />
                    <Radio
                      value="Invoice IP Customers"
                      label={
                        <Stack>
                          <Typography>Invoice IP Customers</Typography>
                          <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                            Bill each IP Customer directly for their usage
                          </Typography>
                        </Stack>
                      }
                    />
                  </RadioGroup>
                </Box>
                
                <Divider />
                
                <Box>
                  <Typography level="title-md" sx={{ mb: 2 }}>Usage Summary</Typography>
                  <Stack spacing={2}>
                    <Card variant="outlined">
                      <Stack direction="row" justifyContent="space-between">
                        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                          Total Minutes (This Month)
                        </Typography>
                        <Typography level="title-md">
                          {totalCallMinutes.toFixed(0)} minutes
                        </Typography>
                      </Stack>
                    </Card>
                    <Card variant="outlined">
                      <Stack direction="row" justifyContent="space-between">
                        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                          Number of IP Customers
                        </Typography>
                        <Typography level="title-md">
                          {childRelationships.length}
                        </Typography>
                      </Stack>
                    </Card>
                  </Stack>
                </Box>
                
                <Button
                  startDecorator={<ReceiptIcon />}
                  onClick={() => setInvoiceModalOpen(true)}
                >
                  Generate Invoice Preview
                </Button>
              </Stack>
            </TabPanel>
          )}
        </Tabs>
      </Card>

      {/* Edit Account Modal */}
      <Modal open={editModalOpen} onClose={() => setEditModalOpen(false)}>
        <ModalDialog sx={{ width: 500 }}>
          <ModalClose />
          <Typography level="h4" sx={{ mb: 2 }}>Edit Account</Typography>
          <Stack spacing={2}>
            <FormControl>
              <FormLabel>Company Name</FormLabel>
              <Input defaultValue={account.name} />
            </FormControl>
            <FormControl>
              <FormLabel>Email</FormLabel>
              <Input type="email" defaultValue={account.email} />
            </FormControl>
            <FormControl>
              <FormLabel>Phone</FormLabel>
              <Input defaultValue={account.phone} />
            </FormControl>
            <FormControl>
              <FormLabel>Status</FormLabel>
              <Select defaultValue={account.status}>
                <Option value="active">Active</Option>
                <Option value="inactive">Inactive</Option>
                <Option value="pending">Pending</Option>
              </Select>
            </FormControl>
            <Stack direction="row" spacing={2}>
              <Button variant="soft" onClick={() => setEditModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setEditModalOpen(false)}>
                Save Changes
              </Button>
            </Stack>
          </Stack>
        </ModalDialog>
      </Modal>

      {/* Add Relationship Modal */}
      <Modal open={relationshipModalOpen} onClose={() => setRelationshipModalOpen(false)}>
        <ModalDialog sx={{ width: 500 }}>
          <ModalClose />
          <Typography level="h4" sx={{ mb: 2 }}>Add Relationship</Typography>
          <Stack spacing={2}>
            <FormControl>
              <FormLabel>Parent Account</FormLabel>
              <Select defaultValue="cloneops-main">
                <Option value="cloneops-main">CloneOps</Option>
                <Option value="trust-factoring">Trust Factoring</Option>
                <Option value="shipfast-tms">ShipFast TMS</Option>
              </Select>
            </FormControl>
            <FormControl>
              <FormLabel>Relationship Type</FormLabel>
              <Select defaultValue="Direct Customer">
                <Option value="Direct Customer">Direct Customer</Option>
                <Option value="Integration Partner">Integration Partner</Option>
                <Option value="IP Customer">IP Customer</Option>
              </Select>
            </FormControl>
            <Stack direction="row" spacing={2}>
              <Button variant="soft" onClick={() => setRelationshipModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setRelationshipModalOpen(false)}>
                Add Relationship
              </Button>
            </Stack>
          </Stack>
        </ModalDialog>
      </Modal>

      {/* Invoice Modal */}
      <Modal open={invoiceModalOpen} onClose={() => setInvoiceModalOpen(false)}>
        <ModalDialog sx={{ width: 600 }}>
          <ModalClose />
          <Typography level="h4" sx={{ mb: 2 }}>Invoice Preview</Typography>
          <Stack spacing={2}>
            <Card variant="outlined">
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Stack>
                  <Typography level="title-lg">{account.name}</Typography>
                  <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                    Invoice Date: {new Date().toLocaleDateString()}
                  </Typography>
                </Stack>
                <AccountBalanceIcon sx={{ fontSize: 32 }} />
              </Stack>
            </Card>
            
            <Typography level="title-md">Usage Breakdown</Typography>
            
            {(() => {
              const invoice = calculateInvoice()
              if (!invoice) {
                return (
                  <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                    No usage to invoice
                  </Typography>
                )
              }
              
              return (
                <Table>
                  <thead>
                    <tr>
                      <th>Account</th>
                      <th>Minutes</th>
                      <th>Rate</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.breakdown.map((item: any) => (
                      <tr key={item.accountId}>
                        <td>{item.accountName}</td>
                        <td>{item.minutes.toFixed(0)}</td>
                        <td>$0.02/min</td>
                        <td>${(item.minutes * 0.02).toFixed(2)}</td>
                      </tr>
                    ))}
                    <tr>
                      <td><strong>Total</strong></td>
                      <td><strong>{invoice.totalMinutes.toFixed(0)}</strong></td>
                      <td></td>
                      <td><strong>${(invoice.totalMinutes * 0.02).toFixed(2)}</strong></td>
                    </tr>
                  </tbody>
                </Table>
              )
            })()}
            
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Note: This is a demo preview. Actual billing features are under development.
            </Typography>
            
            <Stack direction="row" spacing={2}>
              <Button variant="soft" onClick={() => setInvoiceModalOpen(false)}>
                Close
              </Button>
              <Button disabled>
                Generate Invoice
              </Button>
            </Stack>
          </Stack>
        </ModalDialog>
      </Modal>
    </Stack>
  )
}

export default AccountDetail