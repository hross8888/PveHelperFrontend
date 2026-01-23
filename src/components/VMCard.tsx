import { Card, CardContent, Box, Typography, LinearProgress, IconButton } from '@mui/material';
import { PlayArrow, Stop, Storage, FolderOpen, Computer, MemoryOutlined } from '@mui/icons-material';
import type {VmCombinedDTO} from "../types/pve.ts";

interface VMCardProps {
  vm: VmCombinedDTO;
  onClick: () => void;
}

export function VMCard({ vm, onClick }: VMCardProps) {

  const handleAction = (e: React.MouseEvent, action: string) => {
    e.stopPropagation();
    alert(`${action}: ${vm.name}`);
  };

  const isRunning = vm.status === 'running';

  return (
    <Card
      sx={{ cursor: 'pointer', '&:active': { bgcolor: 'action.hover' } }}
      onClick={onClick}
    >
      <CardContent>
        {/* Хедер */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {vm.type === 'qemu' ? (
              <Storage sx={{ fontSize: 20, color: 'secondary.main' }} />
            ) : (
              <FolderOpen sx={{ fontSize: 20, color: 'info.main' }} />
            )}
            <Box>
              <Typography variant="subtitle2" fontWeight="bold">
                {vm.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                ID: {vm.vmid} • {vm.node}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: isRunning ? 'success.main' : 'grey.400' }} />
            {isRunning ? (
              <IconButton size="small" onClick={(e) => handleAction(e, 'Остановить')} sx={{ '&:hover': { bgcolor: 'error.light' } }}>
                <Stop fontSize="small" />
              </IconButton>
            ) : (
              <IconButton size="small" onClick={(e) => handleAction(e, 'Запустить')} sx={{ '&:hover': { bgcolor: 'success.light' } }}>
                <PlayArrow fontSize="small" />
              </IconButton>
            )}
          </Box>
        </Box>

        {isRunning ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {/* CPU */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Computer sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption">
                CPU
              </Typography>
              <Box sx={{ flex: 1 }}>
                <LinearProgress
                  variant="determinate"
                  value={vm.cpuPercentInt}
                  sx={{ height: 6, borderRadius: 1 }}
                  color={vm.cpuPercentInt > 80 ? 'error' : 'primary'}
                />
              </Box>
              <Typography variant="caption" sx={{ minWidth: 40, textAlign: 'right' }}>
                {vm.cpuUsagePercent} {/* Берем готовую строку */}
              </Typography>
            </Box>

            {/* RAM */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <MemoryOutlined sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption">
                RAM
              </Typography>
              <Box sx={{ flex: 1 }}>
                <LinearProgress
                  variant="determinate"
                  value={vm.ramPercentInt}
                  sx={{ height: 6, borderRadius: 1 }}
                  color={vm.ramPercentInt > 90 ? 'error' : 'secondary'}
                />
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: 'nowrap', ml: 1 }}>
                {vm.ramUsageStr}
              </Typography>
            </Box>

          </Box>
        ) : (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
            Остановлена
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
