import { useState } from 'react';
import { Box, Card, CardContent, TextField, Button, IconButton, Alert } from '@mui/material';
import { Save, Refresh } from '@mui/icons-material';
import {useTelegramTheme} from "../hooks/useTelegramTheme.ts";

interface VM {
  id: number;
  name: string;
  type: 'vm' | 'lxc';
  status: 'running' | 'stopped';
}

interface NginxEditorProps {
  vm: VM;
}

export function NginxEditor({ vm }: NginxEditorProps) {
  const [config, setConfig] = useState(`server {
    listen 80;
    server_name example.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}`);

  const [isSaved, setIsSaved] = useState(false);

  const theme = useTelegramTheme();

  const handleSave = () => {
    alert('Конфиг сохранён');
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReload = () => {
    if (confirm('Перезагрузить nginx? Это может временно прервать работу сервиса.')) {
      alert('Nginx перезагружен');
    }
  };

  if (vm.status === 'stopped') {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 6 }}>
          <Alert severity="info">
            Запустите VM для редактирования конфигурации
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Card elevation={0} sx={{ border: 1, borderColor: 'divider' }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box sx={{ typography: 'subtitle2', color: 'text.secondary' }}>
              nginx.conf
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small" onClick={handleReload} title="Перезагрузить Nginx">
                <Refresh fontSize="small" />
              </IconButton>
              <Button
                variant="contained"
                size="small"
                startIcon={<Save />}
                onClick={handleSave}
                color={isSaved ? 'success' : 'primary'}
              >
                {isSaved ? 'Сохранено' : 'Сохранить'}
              </Button>
            </Box>
          </Box>

          <TextField
            multiline
            rows={19}
            value={config}
            onChange={(e) => setConfig(e.target.value)}
            fullWidth
            variant="outlined"
            InputProps={{
              sx: {
                fontFamily: 'monospace',
                fontSize: 12,
                bgcolor: theme.palette.background.paper,
              }
            }}
          />
        </CardContent>
      </Card>

      {/*<Alert severity="info">*/}
      {/*  💡 После сохранения не забудьте перезагрузить Nginx*/}
      {/*</Alert>*/}
    </Box>
  );
}
