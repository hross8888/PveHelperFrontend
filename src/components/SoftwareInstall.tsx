import { useState } from 'react';
import { Box, Card, CardContent, Typography, Button, Chip, Alert, CircularProgress } from '@mui/material';
import { Download, Check } from '@mui/icons-material';

interface VM {
  id: number;
  name: string;
  type: 'vm' | 'lxc';
  status: 'running' | 'stopped';
}

interface SoftwareInstallProps {
  vm: VM;
}

interface Software {
  id: string;
  name: string;
  description: string;
  installed: boolean;
}

export function SoftwareInstall({ vm }: SoftwareInstallProps) {
  const [software, setSoftware] = useState<Software[]>([
    { id: 'nginx', name: 'Nginx', description: 'Веб-сервер и обратный прокси', installed: true },
    { id: 'docker', name: 'Docker', description: 'Платформа контейнеризации', installed: false },
    { id: 'nodejs', name: 'Node.js', description: 'JavaScript runtime окружение', installed: false },
    { id: 'postgresql', name: 'PostgreSQL', description: 'Реляционная СУБД', installed: false },
    { id: 'redis', name: 'Redis', description: 'In-memory хранилище данных', installed: false },
    { id: 'git', name: 'Git', description: 'Система контроля версий', installed: true },
    { id: 'python', name: 'Python 3', description: 'Язык программирования', installed: true },
    { id: 'certbot', name: 'Certbot', description: 'SSL сертификаты Let\'s Encrypt', installed: false },
  ]);

  const [installing, setInstalling] = useState<string | null>(null);

  const handleInstall = (softwareId: string) => {
    setInstalling(softwareId);
    
    setTimeout(() => {
      setSoftware(prev => prev.map(s => 
        s.id === softwareId ? { ...s, installed: true } : s
      ));
      setInstalling(null);
      alert(`${software.find(s => s.id === softwareId)?.name} успешно установлен`);
    }, 2000);
  };

  const handleUninstall = (softwareId: string) => {
    if (confirm('Вы уверены, что хотите удалить это ПО?')) {
      setSoftware(prev => prev.map(s => 
        s.id === softwareId ? { ...s, installed: false } : s
      ));
      alert(`${software.find(s => s.id === softwareId)?.name} удалён`);
    }
  };

  if (vm.status === 'stopped') {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 6 }}>
          <Alert severity="info">
            Запустите VM для управления ПО
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {software.map(sw => (
        <Card key={sw.id} elevation={0} sx={{ border: 1, borderColor: 'divider' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <Typography variant="subtitle2">
                    {sw.name}
                  </Typography>
                  {sw.installed && (
                    <Chip 
                      label="Установлено" 
                      size="small" 
                      color="success" 
                      variant="outlined"
                      icon={<Check />}
                    />
                  )}
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {sw.description}
                </Typography>
              </Box>

              <Box sx={{ ml: 2 }}>
                {sw.installed ? (
                  <Button
                    size="small"
                    color="error"
                    onClick={() => handleUninstall(sw.id)}
                  >
                    Удалить
                  </Button>
                ) : (
                  <Button
                    size="small"
                    variant="contained"
                    color="primary"
                    onClick={() => handleInstall(sw.id)}
                    disabled={installing === sw.id}
                    startIcon={installing === sw.id ? <CircularProgress size={16} color="inherit" /> : <Download />}
                  >
                    {installing === sw.id ? 'Установка...' : 'Установить'}
                  </Button>
                )}
              </Box>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}