import {useEffect} from "react";
import { observer } from "mobx-react-lite";
import { Box, Typography } from "@mui/material";

import { vmStore } from "../store/vmStore";
import { VMCard } from "./VMCard";
import { VmCardSkeleton } from "./skeletons/VmCardSkeleton";
import {useNativePullToRefresh} from "../hooks/useNativePullToRefresh.ts";

interface VmListProps {
  onSelect: (id: number) => void;
  isActive: boolean;
}

export const VmList = observer(({ onSelect, isActive }: VmListProps) => {
  useEffect(() => {
    // Асинхронная загрузка, не блокирующая UI
    if(vmStore.items.length === 0 && isActive && !vmStore.isLoading)
      vmStore.load();
  }, [isActive]);

  const handleRefresh = async () => {
    await vmStore.reload();
  };

  const { scrollRef } = useNativePullToRefresh(handleRefresh, 70);

  const showSkeletons = vmStore.isLoading && vmStore.items.length === 0;

  return (
    <Box ref={scrollRef} sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {showSkeletons ? (
        <>
          <VmCardSkeleton />
          <VmCardSkeleton />
          <VmCardSkeleton />
        </>
      ) : (
        vmStore.items.map((vm) => (
          <VMCard
            key={vm.vmid}
            vm={vm}
            onClick={() => onSelect(vm.vmid)}
          />
        ))
      )}

      {vmStore.isInit && !vmStore.isLoading && vmStore.items.length === 0 && (
        <Typography align="center" color="text.secondary" sx={{ mt: 2 }}>
          Нет доступных виртуальных машин
        </Typography>
      )}
    </Box>
  );
});
