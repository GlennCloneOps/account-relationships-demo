import React from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router'
import { Box, Sheet, List, ListItem, ListItemButton, Typography, Button, Chip, Stack, IconButton } from '@mui/joy'
import { useAuth } from '../contexts/AuthContext'
import DashboardIcon from '@mui/icons-material/Dashboard'
import BusinessIcon from '@mui/icons-material/Business'
import GroupIcon from '@mui/icons-material/Group'
import GroupWorkIcon from '@mui/icons-material/GroupWork'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import LogoutIcon from '@mui/icons-material/Logout'
import PersonIcon from '@mui/icons-material/Person'

const Layout: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { currentUser, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const menuItems = [
    { 
      path: '/dashboard', 
      label: 'Dashboard', 
      icon: <DashboardIcon />,
      show: true 
    },
    { 
      path: '/accounts', 
      label: 'Accounts', 
      icon: <BusinessIcon />,
      show: currentUser?.accountType === 'CloneOps' 
    },
    { 
      path: '/customers', 
      label: 'Customers', 
      icon: <GroupIcon />,
      show: currentUser?.accountType === 'Integration Partner' 
    },
    { 
      path: '/customer-groups', 
      label: 'Customer Groups', 
      icon: <GroupWorkIcon />,
      show: currentUser?.accountType === 'CloneOps' || currentUser?.accountType === 'Integration Partner' 
    },
    { 
      path: '/agents', 
      label: 'Agents', 
      icon: <SmartToyIcon />,
      show: true 
    }
  ]

  const getAccountTypeColor = (): any => {
    switch (currentUser?.accountType) {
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
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <Sheet
        sx={{
          width: 280,
          p: 2,
          borderRight: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Box sx={{ mb: 3 }}>
          <Typography level="h4" sx={{ mb: 0.5 }}>
            CloneOps Demo
          </Typography>
          <Typography level="body-xs" sx={{ color: 'text.secondary' }}>
            Account Relationships
          </Typography>
        </Box>

        {/* User Info */}
        <Box
          sx={{
            p: 2,
            mb: 2,
            bgcolor: 'background.level1',
            borderRadius: 'sm'
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <PersonIcon fontSize="small" />
            <Typography level="body-sm" sx={{ fontWeight: 'bold' }}>
              {currentUser?.name}
            </Typography>
          </Stack>
          <Chip
            size="sm"
            color={getAccountTypeColor()}
            variant="soft"
            sx={{ width: 'fit-content' }}
          >
            {currentUser?.accountType}
          </Chip>
        </Box>

        {/* Navigation */}
        <List sx={{ flex: 1, '--List-padding': '0px' }}>
          {menuItems.filter(item => item.show).map(item => (
            <ListItem key={item.path}>
              <ListItemButton
                selected={location.pathname === item.path}
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 'sm',
                  '&.Mui-selected': {
                    bgcolor: 'primary.softBg'
                  }
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  {item.icon}
                  <Typography>{item.label}</Typography>
                </Stack>
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        {/* Logout Button */}
        <Button
          variant="soft"
          color="neutral"
          startDecorator={<LogoutIcon />}
          onClick={handleLogout}
          sx={{ mt: 'auto' }}
        >
          Switch User
        </Button>
      </Sheet>

      {/* Main Content */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Sheet
          sx={{
            p: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <Typography level="h3">
            {menuItems.find(item => item.path === location.pathname)?.label || 'Page'}
          </Typography>
        </Sheet>
        
        <Box sx={{ flex: 1, p: 3, bgcolor: 'background.level0', overflow: 'auto' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}

export default Layout