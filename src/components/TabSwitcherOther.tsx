import { observer } from "mobx-react-lite";
import { Box } from "@mui/material";

import { NodeList } from "./NodeList";
import { VmList } from "./VmList";
import { CreateServer } from "./CreateServerForm/CreateServer";

const ScrollableContentStyle = {
  position: "absolute" as const,
  inset: 0,
  overflowY: "auto" as const,
  WebkitOverflowScrolling: "touch",
  p: 2,
  pb: 4
};

interface TabSwitcherProps {
  activeTab: number;
  onSelectVM: (id: number) => void;
}

export const TabSwitcherOther = observer(({
                                                 activeTab,
                                                 onSelectVM,
                                               }: TabSwitcherProps) => {

  // В этой версии все компоненты монтируются сразу, чтобы избежать задержек.
  return (
    <>
      <Box
        sx={{
          ...ScrollableContentStyle,
          display: activeTab === 0 ? "block" : "none"
        }}
      >
        <NodeList isActive={true} />
      </Box>

      <Box
        sx={{
          ...ScrollableContentStyle,
          display: activeTab === 1 ? "block" : "none"
        }}
      >
        <VmList onSelect={onSelectVM} isActive={true} />
      </Box>

      <Box
        sx={{
          ...ScrollableContentStyle,
          display: activeTab === 2 ? "block" : "none"
        }}
      >
        <CreateServer isActive={activeTab === 2} />
      </Box>
    </>
  );
});
