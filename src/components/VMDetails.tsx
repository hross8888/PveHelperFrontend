import {useCallback, useState} from 'react';
import { Box, AppBar, Toolbar, Typography, Tabs, Tab, Card, CardContent, Button, Chip } from '@mui/material';
import { PlayArrow, Stop, Refresh, Delete } from '@mui/icons-material';
// import { theme } from '../theme/theme';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { NginxEditor } from './NginxEditor';
import { SoftwareInstall } from './SoftwareInstall';
import {useBackButton} from "../hooks/useTelegramButtons.ts";
import {useTelegramTheme} from "../hooks/useTelegramTheme.ts";
import type {VmCombinedDTO} from "../types/pve.ts";

interface VMDetailsProps {
  vm: VmCombinedDTO;
  onBack: () => void;
}

export function VMDetails({ vm, onBack }: VMDetailsProps) {
  const [activeTab, setActiveTab] = useState(0);

  const handleBack = useCallback(() => {

    requestAnimationFrame(() => {
      onBack();
    });
  }, [onBack]);

  useBackButton(handleBack);

  const handleAction = (action: string) => {
    alert(`${action}: ${vm.name}`);
  };
  const theme = useTelegramTheme();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh' }}>
        <AppBar position="sticky">
          <Toolbar sx={{px: 3}}>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h6" color="text.primary">
                {vm.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                ID: {vm.vmid} • {vm.type === 'qemu' ? 'QEMU VM' : 'LXC Container'}
              </Typography>
            </Box>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: vm.status === 'running' ? 'success.main' : 'grey.400'
              }}
            />
          </Toolbar>
        </AppBar>

        <Box sx={{ pb: 0, bgcolor: 'background.paper' }}>
          <Tabs
            value={activeTab}
            onChange={(_, newValue) => setActiveTab(newValue)}
            textColor="primary"
            indicatorColor="primary"
            variant="fullWidth"
          >
            <Tab label="Управление" />
            <Tab label="Nginx" />
            <Tab label="ПО" />
          </Tabs>
        </Box>

        <Box sx={{ p: 2 }}>
          {activeTab === 0 && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Card elevation={0} sx={{ border: 1, borderColor: 'divider' }}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    Статус
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography>
                      {vm.status === 'running' ? 'Запущена' : 'Остановлена'}
                    </Typography>
                    <Chip
                      label={vm.status === 'running' ? 'Running' : 'Stopped'}
                      size="small"
                      color={vm.status === 'running' ? 'success' : 'default'}
                    />
                  </Box>

                  {vm.status === 'running' && (
                    <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: 'divider' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">CPU</Typography>
                        <Typography variant="body2">{vm.cpuUsagePercent}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2" color="text.secondary">Память</Typography>
                        <Typography variant="body2">{vm.ramUsageStr}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2" color="text.secondary">Диск</Typography>
                        <Typography variant="body2">{vm.diskUsageStr}</Typography>
                      </Box>
                    </Box>
                  )}
                </CardContent>
              </Card>

              <Card elevation={0} sx={{ border: 1, borderColor: 'divider' }}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    Действия
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {vm.status === 'stopped' ? (
                      <Button
                        variant="contained"
                        color="success"
                        startIcon={<PlayArrow />}
                        onClick={() => handleAction('Запустить')}
                        fullWidth
                      >
                        Запустить
                      </Button>
                    ) : (
                      <>
                        <Button
                          variant="contained"
                          color="error"
                          startIcon={<Stop />}
                          onClick={() => handleAction('Остановить')}
                          fullWidth
                        >
                          Остановить
                        </Button>
                        <Button
                          variant="contained"
                          color="info"
                          startIcon={<Refresh />}
                          onClick={() => handleAction('Перезагрузить')}
                          fullWidth
                        >
                          Перезагрузить
                        </Button>
                      </>
                    )}
                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<Delete />}
                      onClick={() => {
                        if (confirm(`Вы уверены, что хотите удалить ${vm.name}?`)) {
                          handleAction('Удалить');
                        }
                      }}
                      fullWidth
                    >
                      Удалить
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          )}

          {activeTab === 1 && <NginxEditor vm={vm} />}
          {activeTab === 2 && <SoftwareInstall vm={vm} />}
        </Box>
      </Box>
    </ThemeProvider>
  );
}
