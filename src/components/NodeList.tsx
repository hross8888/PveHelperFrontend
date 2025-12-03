import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import { Box, Typography } from '@mui/material';
import { nodeStore } from "../store/nodeStore";
import { NodeCard } from "./NodeCard";
import { useNativePullToRefresh } from "../hooks/useNativePullToRefresh";
import { NodeCardSkeleton } from "./skeletons/NodeCardSkeleton";

export const NodeList = observer(({isActive} : {isActive: boolean}) => {

  useEffect(() => {
    if(nodeStore.items.length === 0 && isActive && !nodeStore.isLoading){
      nodeStore.load();
    }
  }, [isActive]);

  const handleRefresh = async () => {
    await nodeStore.reload();
  };

  const { scrollRef } = useNativePullToRefresh(handleRefresh, 70);

  const showSkeletons = nodeStore.isLoading && nodeStore.items.length === 0;

  if (nodeStore.items.length === 0 && !nodeStore.isLoading) {
    return (
      <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 5 }}>
        Узлы не найдены
      </Typography>
    );
  }

  return (
    <Box ref={scrollRef} sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, position: 'relative' }}>
      {showSkeletons ? (
        <NodeCardSkeleton />
      ) : (
        nodeStore.items.map(node => (
          <NodeCard key={node.node} node={node} />
        ))

      )}
    </Box>
  );
});
