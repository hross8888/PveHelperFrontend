import {Skeleton} from "@mui/material";

export function IconSkeleton({size}: {size: number}) {
  return (
    <Skeleton variant="rectangular" width={size} height={size} sx={{borderRadius: 0.4}}/>
  )
}
