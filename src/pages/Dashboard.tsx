import React from 'react'
import { Box, Card, Typography, Stack, Grid, Chip, Button } from '@mui/joy'
import { useAuth } from '../contexts/AuthContext'
import { dataService } from '../services/dataService'
import BusinessIcon from '@mui/icons-material/Business'
import GroupIcon from '@mui/icons-material/Group'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk'
import { useNavigate } from 'react-router'

const Dashboard: React.FC = () => {
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  
  const account = currentUser ? dataService.getAccount(currentUser.accountId) : null
  const relationships = currentUser ? dataService.getAccountRelationshipsByChild(currentUser.accountId) : []
  const childRelationships = currentUser ? dataService.getAccountRelationshipsByParent(currentUser.accountId) : []
  const agents = currentUser ? dataService.getAgentsByAccount(currentUser.accountId) : []
  const activities = currentUser ? dataService.getActivitiesByAccount(currentUser.accountId) : []
  const customerGroups = currentUser ? dataService.getCustomerGroupsByAccount(currentUser.accountId) : []
  
  const ownAgents = agents.filter(a => !a.isShared)
  const sharedAgents = agents.filter(a => a.isShared)
  
  const totalCallMinutes = activities.reduce((sum, a) => sum + (a.callDuration || 0), 0) / 60

  const stats = [
    {
      label: currentUser?.accountType === 'Integration Partner' ? 'IP Customers' : 
              currentUser?.accountType === 'CloneOps' ? 'Total Accounts' : 'Parent Accounts',
      value: currentUser?.accountType === 'Integration Partner' ? childRelationships.length :
             currentUser?.accountType === 'CloneOps' ? dataService.getAccounts().length - 1 :
             relationships.length,
      icon: <BusinessIcon />,
      color: 'primary' as const
    },
    {
      label: 'Customer Groups',
      value: customerGroups.length,
      icon: <GroupIcon />,
      color: 'success' as const,
      show: currentUser?.accountType === 'CloneOps' || currentUser?.accountType === 'Integration Partner'
    },
    {
      label: 'Total Agents',
      value: agents.length,
      subLabel: `${ownAgents.length} owned, ${sharedAgents.length} shared`,
      icon: <SmartToyIcon />,
      color: 'warning' as const
    },
    {
      label: 'Call Minutes (Month)',
      value: totalCallMinutes.toFixed(0),
      icon: <PhoneInTalkIcon />,
      color: 'neutral' as const
    }
  ].filter(stat => stat.show !== false)

  return (
    <Stack spacing={3}>
      {/* Welcome Section */}
      <Card>
        <Typography level="h4" sx={{ mb: 1 }}>
          Welcome back, {currentUser?.name}
        </Typography>
        <Typography level="body-md" sx={{ color: 'text.secondary', mb: 2 }}>
          {account?.name} • {account?.email}
        </Typography>
        {account?.subscriptionConfig && (
          <Stack direction="row" spacing={2}>
            <Chip variant="soft" color="primary">
              Plan: {account.subscriptionConfig.plan}
            </Chip>
            <Chip variant="soft" color="neutral">
              {account.subscriptionConfig.limits.monthlyMinutes.toLocaleString()} minutes/month
            </Chip>
            <Chip variant="soft" color="neutral">
              {account.subscriptionConfig.limits.users} users
            </Chip>
          </Stack>
        )}
      </Card>

      {/* Stats Grid */}
      <Grid container spacing={2}>
        {stats.map((stat, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Card>
              <Stack direction="row" spacing={2} alignItems="flex-start">
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 'sm',
                    bgcolor: `${stat.color}.softBg`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: `${stat.color}.solidBg`
                  }}
                >
                  {stat.icon}
                </Box>
                <Box flex={1}>
                  <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                    {stat.label}
                  </Typography>
                  <Typography level="h3">
                    {stat.value}
                  </Typography>
                  {stat.subLabel && (
                    <Typography level="body-xs" sx={{ color: 'text.secondary' }}>
                      {stat.subLabel}
                    </Typography>
                  )}
                </Box>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Parent Relationships */}
      {relationships.length > 0 && (
        <Card>
          <Typography level="title-lg" sx={{ mb: 2 }}>
            Parent Relationships
          </Typography>
          <Stack spacing={2}>
            {relationships.map(rel => {
              const parentAccount = dataService.getAccount(rel.parentAccountId)
              return (
                <Box
                  key={rel.id}
                  sx={{
                    p: 2,
                    bgcolor: 'background.level1',
                    borderRadius: 'sm',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <Stack>
                    <Typography level="body-md">{parentAccount?.name}</Typography>
                    <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                      Relationship: {rel.relationshipType}
                    </Typography>
                  </Stack>
                  <Chip color="success" variant="soft">
                    Active
                  </Chip>
                </Box>
              )
            })}
          </Stack>
        </Card>
      )}

      {/* Child Relationships for Integration Partners */}
      {currentUser?.accountType === 'Integration Partner' && childRelationships.length > 0 && (
        <Card>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Typography level="title-lg">
              IP Customers ({childRelationships.length})
            </Typography>
            <Button size="sm" onClick={() => navigate('/customers')}>
              View All
            </Button>
          </Stack>
          <Stack spacing={2}>
            {childRelationships.slice(0, 5).map(rel => {
              const childAccount = dataService.getAccount(rel.childAccountId)
              return (
                <Box
                  key={rel.id}
                  sx={{
                    p: 2,
                    bgcolor: 'background.level1',
                    borderRadius: 'sm',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <Stack>
                    <Typography level="body-md">{childAccount?.name}</Typography>
                    <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                      {childAccount?.email} • {childAccount?.phone}
                    </Typography>
                  </Stack>
                  <Chip color="success" variant="soft">
                    Active
                  </Chip>
                </Box>
              )
            })}
          </Stack>
        </Card>
      )}

      {/* Recent Agents */}
      <Card>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography level="title-lg">
            Recent Agents
          </Typography>
          <Button size="sm" onClick={() => navigate('/agents')}>
            View All
          </Button>
        </Stack>
        <Stack spacing={2}>
          {agents.slice(0, 5).map(agent => (
            <Box
              key={agent.id}
              sx={{
                p: 2,
                bgcolor: 'background.level1',
                borderRadius: 'sm'
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography level="body-md">{agent.name}</Typography>
                    {agent.isShared && (
                      <Chip size="sm" variant="soft" color="primary">
                        Shared
                      </Chip>
                    )}
                  </Stack>
                  <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                    {agent.description}
                  </Typography>
                </Stack>
                <Chip 
                  color={agent.status === 'active' ? 'success' : 'neutral'} 
                  variant="soft"
                >
                  {agent.status}
                </Chip>
              </Stack>
            </Box>
          ))}
        </Stack>
      </Card>
    </Stack>
  )
}

export default Dashboard