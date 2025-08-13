import React from 'react'
import { useNavigate } from 'react-router'
import { Box, Card, Typography, Button, Stack, Chip } from '@mui/joy'
import { useAuth } from '../contexts/AuthContext'
import { demoUsers } from '../data/demoData'
import PersonIcon from '@mui/icons-material/Person'
import BusinessIcon from '@mui/icons-material/Business'
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions'
import GroupIcon from '@mui/icons-material/Group'

const UserSelector: React.FC = () => {
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSelectUser = (userId: string) => {
    const user = demoUsers.find(u => u.id === userId)
    if (user) {
      login(user)
      navigate('/dashboard')
    }
  }

  const getIcon = (accountType: string) => {
    switch (accountType) {
      case 'CloneOps':
        return <BusinessIcon />
      case 'Integration Partner':
        return <IntegrationInstructionsIcon />
      case 'Direct Customer':
        return <PersonIcon />
      case 'IP Customer':
        return <GroupIcon />
      default:
        return <PersonIcon />
    }
  }

  const getColor = (accountType: string): any => {
    switch (accountType) {
      case 'CloneOps':
        return 'primary'
      case 'Integration Partner':
        return 'success'
      case 'Direct Customer':
        return 'neutral'
      case 'IP Customer':
        return 'warning'
      default:
        return 'neutral'
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: 2
      }}
    >
      <Card
        sx={{
          maxWidth: 600,
          width: '100%',
          p: 4
        }}
      >
        <Stack spacing={3}>
          <Box textAlign="center">
            <Typography level="h2" sx={{ mb: 1 }}>
              CloneOps Demo
            </Typography>
            <Typography level="body-md" sx={{ color: 'text.secondary' }}>
              Select a user persona to experience the application
            </Typography>
          </Box>

          <Stack spacing={2}>
            {demoUsers.map(user => (
              <Card
                key={user.id}
                variant="outlined"
                sx={{
                  p: 2,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': {
                    boxShadow: 'md',
                    transform: 'translateY(-2px)'
                  }
                }}
                onClick={() => handleSelectUser(user.id)}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 'circle',
                      bgcolor: `${getColor(user.accountType)}.softBg`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: `${getColor(user.accountType)}.solidBg`
                    }}
                  >
                    {getIcon(user.accountType)}
                  </Box>
                  <Box flex={1}>
                    <Typography level="title-md">{user.name}</Typography>
                    <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                      {user.email}
                    </Typography>
                  </Box>
                  <Chip
                    size="sm"
                    color={getColor(user.accountType)}
                    variant="soft"
                  >
                    {user.accountType}
                  </Chip>
                </Stack>
              </Card>
            ))}
          </Stack>

          <Box sx={{ mt: 2, p: 2, bgcolor: 'background.level1', borderRadius: 'sm' }}>
            <Typography level="body-sm" sx={{ mb: 1, fontWeight: 'bold' }}>
              Demo Features:
            </Typography>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              • <strong>CloneOps Admin:</strong> View all accounts, manage relationships, configure integrations
              <br />
              • <strong>Integration Partners:</strong> Manage IP customers, configure agent sharing, view customer groups
              <br />
              • <strong>Direct Customers:</strong> Create custom agents, full platform access
              <br />
              • <strong>IP Customers:</strong> Use shared agents from Integration Partners
            </Typography>
          </Box>
        </Stack>
      </Card>
    </Box>
  )
}

export default UserSelector