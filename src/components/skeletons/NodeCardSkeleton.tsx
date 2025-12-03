import {Card, CardContent, Box, Skeleton} from '@mui/material';
import {IconSkeleton} from "./IconSkeleton.tsx";


export function NodeCardSkeleton() {
  return (
    <Card sx={{opacity: 0.7}}>
      <CardContent>
        {/* Header: Status + Title */}
        <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2}}>
          <Box sx={{display: 'flex', alignItems: 'center', gap: 1}}>
            {/*<Skeleton variant="circular" width={8} height={8} />*/}
            <Skeleton variant="text" sx={{fontSize: '1rem'}} width={115}/>
          </Box>
          <Skeleton variant="rectangular" width={60} height={20} sx={{borderRadius: 0.6}}/>
        </Box>

        {/* CPU Bar */}
        <Box sx={{mb: 2}}>
          <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 0.5}}>
            <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 0, gap: 1}}>
              <IconSkeleton size={16}/>
              <Skeleton variant="text" width={65}/>
            </Box>
            <Skeleton variant="text" width={20}/>
          </Box>
          <Skeleton variant="rectangular" height={6} sx={{borderRadius: 1}}/>
        </Box>

        {/* RAM Bar */}
        <Box sx={{mb: 2}}>
          <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 0.5}}>
            <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 0, gap: 1}}>
              <IconSkeleton size={16}/>
              <Skeleton variant="text" width={50}/>
            </Box>
            <Skeleton variant="text" width={20}/>
          </Box>
          <Skeleton variant="rectangular" height={6} sx={{borderRadius: 1}}/>
        </Box>

        {/* DISK Bar */}
        <Box sx={{mb: 2}}>
          <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 0.5}}>
            <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 0, gap: 1}}>
              <IconSkeleton size={16}/>
              <Skeleton variant="text" width={75}/>
            </Box>
            <Skeleton variant="text" width={20}/>
          </Box>
          <Skeleton variant="rectangular" height={6} sx={{borderRadius: 1}}/>
        </Box>

        {/* Footer: Counters */}
        <Box sx={{display: 'flex', pt: 2, borderTop: 1, borderColor: 'divider', justifyContent: 'space-between'}}>

          {/* VM Counter */}
          <Box sx={{display: 'flex', alignItems: 'center', gap: 0.5}}>
            <IconSkeleton size={16}/>
            <Skeleton variant="text" width={50} sx={{fontSize: '0.8rem'}}/>
          </Box>

          {/* LXC Counter */}
          <Box sx={{display: 'flex', alignItems: 'center', gap: 0.5}}>
            <IconSkeleton size={16}/>
            <Skeleton variant="text" width={50} sx={{fontSize: '0.8rem'}}/>
          </Box>

          {/* TPL Counter */}
          <Box sx={{display: 'flex', alignItems: 'center', gap: 0.5}}>
            <IconSkeleton size={16}/>
            <Skeleton variant="text" width={50} sx={{fontSize: '0.8rem'}}/>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
