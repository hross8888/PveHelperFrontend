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

export const TabSwitcherOther = ({
                                                 activeTab,
                                               }: {activeTab: number}) => {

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
        <VmList isActive={true} />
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
};
