import { Card, CardContent, Box, Skeleton } from "@mui/material";
import {IconSkeleton} from "./IconSkeleton.tsx";

export const VmCardSkeleton = () => {
  return (
    <Card sx={{ opacity: 0.7 }}>
      <CardContent>
        {/* Хедер: Иконка + Имя + Кнопка */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
            {/* Иконка */}
            <IconSkeleton size={20}/>
            {/* Текст (Имя + ID) */}
            <Box sx={{ width: '60%' }}>
              <Skeleton variant="text" sx={{ fontSize: '0.875rem' }} width="80%" />
              <Skeleton variant="text" sx={{ fontSize: '0.75rem' }} width="40%" />
            </Box>
          </Box>
          {/* Статус + Кнопка */}
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Skeleton variant="circular" width={9} height={9} />
            <Skeleton variant="circular" width={26} height={26} sx={{ borderRadius: 0.7}} />
          </Box>
        </Box>

        {/* Тело: Прогресс бары (CPU + RAM) */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {/* CPU */}
          <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            <IconSkeleton size={16}/>
            <Skeleton variant="rectangular" height={6} sx={{ borderRadius: 1, flex: 1 }} />
            <Skeleton variant="text" width={26} />
          </Box>
          {/* RAM */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <IconSkeleton size={16}/>
            <Skeleton variant="rectangular" height={6} sx={{ borderRadius: 1, flex: 1 }} />
            <Skeleton variant="text" width={75} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
