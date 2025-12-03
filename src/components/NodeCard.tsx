import { Card, CardContent, Box, Typography, LinearProgress, Chip } from '@mui/material';
import { Computer, MemoryOutlined, Storage, FolderOpen, Dns, Description } from '@mui/icons-material';
import type { NodeDTO } from "../types/pve";

// Хелпер для перевода байт в ГБ (для отображения максимума)
const toGB = (bytes: number) => Math.round(bytes / (1024 ** 3));

interface NodeCardProps {
  node: NodeDTO;
}

export function NodeCard({ node }: NodeCardProps) {
  const isOnline = node.status === 'online';

  // Определяем цвет для прогресс-баров (Error/Warning/Info)
  const cpuColor = node.cpuUsage > 80 ? "error" : "primary";
  const ramColor = node.ramUsage > 85 ? "error" : "secondary";
  const diskColor = node.diskUsage > 90 ? "error" : "info";

  return (
    <Card key={node.node}>
      <CardContent>
        {/* Хедер: Название и статус */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="subtitle1" fontWeight="bold">
              {node.node}
            </Typography>
          </Box>
          <Chip
            label={isOnline ? 'Онлайн' : 'Оффлайн'}
            size="small"
            color={isOnline ? 'success' : 'error'}
            variant="outlined"
          />
        </Box>

        {isOnline ? (
          <>
            {/* CPU */}
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Computer sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary">
                    CPU ({node.maxCpu} cores)
                  </Typography>
                </Box>
                <Typography variant="caption" fontWeight="medium">
                  {node.cpuUsage}%
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={node.cpuUsage} sx={{ height: 6, borderRadius: 1 }} color={cpuColor} />
            </Box>

            {/* RAM */}
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <MemoryOutlined sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary">
                    RAM ({toGB(node.maxMem)} GB)
                  </Typography>
                </Box>
                <Typography variant="caption" fontWeight="medium">
                  {node.ramUsage}%
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={node.ramUsage} sx={{ height: 6, borderRadius: 1 }} color={ramColor} />
            </Box>

            {/* DISK */}
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Storage sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary">
                    Storage ({toGB(node.maxDisk)} GB)
                  </Typography>
                </Box>
                <Typography variant="caption" fontWeight="medium">
                  {node.diskUsage}%
                </Typography>
              </Box>
              <LinearProgress variant="determinate" value={node.diskUsage} sx={{ height: 6, borderRadius: 1 }} color={diskColor} />
            </Box>

            {/* Футер: Счетчики */}
            <Box sx={{ display: 'flex', gap: 2, pt: 2, borderTop: 1, borderColor: 'divider', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Dns sx={{ fontSize: 18, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  {node.vmCount} VM
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <FolderOpen sx={{ fontSize: 18, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  {node.containerCount} LXC
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Description sx={{ fontSize: 18, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  {node.templateCount} Tpl
                </Typography>
              </Box>
            </Box>
          </>
        ) : (
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Узел недоступен
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
