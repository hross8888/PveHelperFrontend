import { useState, useMemo, useCallback } from "react";
import { observer } from "mobx-react-lite";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline, Box, AppBar, Tabs, Tab } from "@mui/material";

import { Swiper as SwiperType } from "swiper";
import "swiper/css";

import { VMDetails } from "./components/VMDetails";

import { TabSwitcherIOS } from "./components/TabSwitcherIOS";
import { TabSwitcherOther } from "./components/TabSwitcherOther";

import { init, useSignal } from "@tma.js/sdk-react";
import { viewport, swipeBehavior, themeParams } from "@tma.js/sdk";
import { useTelegramTheme } from "./hooks/useTelegramTheme";
import { vmStore } from "./store/vmStore";

const platform = window.Telegram?.WebApp?.platform || "unknown";
const IS_APPLE = platform === "ios" || platform === "macos";

try {
  init();
  if (!viewport.isMounted()) {
    viewport.mount().catch(console.error);
  }
  if (!swipeBehavior.isMounted()) swipeBehavior.mount();
  viewport.expand();
  swipeBehavior.disableVertical();
} catch (e) {
  console.error("SDK init failed:", e);
}


const App = observer(() => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedVMId, setSelectedVMId] = useState<number | null>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  const theme = useTelegramTheme();
  const isReady = useSignal(themeParams.isMounted);

  const selectedVMData = useMemo(
    () => vmStore.items.find((vm) => vm.vmid === selectedVMId) ?? null,
    [selectedVMId]
  );

  const handleSelectVM = useCallback((id: number) => {
    setSelectedVMId(id);
  }, []);

  const handleTabChange = useCallback(
    (value: number) => {
      setActiveTab(value);
      if (IS_APPLE && swiperInstance) {
        // Плавное переключение табов на iOS
        swiperInstance.slideTo(value, 260);
      }
    },
    [swiperInstance]
  );

  if (!isReady) return null;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Табы */}
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",

          // Скрываем основной интерфейс, когда активен VMDetails
          visibility: selectedVMData ? 'hidden' : 'visible',
          position: 'absolute',
          inset: 0,
          zIndex: 1,
        }}
      >

        <AppBar position="static" elevation={0} sx={{ flexShrink: 0, zIndex: 10 }}>
          <Box sx={{ bgcolor: "background.paper" }}>
            <Tabs
              value={activeTab}
              onChange={(_, v) => handleTabChange(v)}
              textColor="primary"
              indicatorColor="primary"
              variant="fullWidth"
            >
              <Tab label="Узлы" />
              <Tab label="VM / LXC" />
              <Tab label="Создать" />
            </Tabs>
          </Box>
        </AppBar>

        <Box sx={{ flex: 1, position: "relative", overflow: "hidden" }}>

          {/* Условный рендеринг правильного свитчера */}
          {IS_APPLE ? (
            <TabSwitcherIOS
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onSelectVM={handleSelectVM}
              setSwiperInstance={setSwiperInstance}
            />
          ) : (
            <TabSwitcherOther
              activeTab={activeTab}
              onSelectVM={handleSelectVM}
            />
          )}

        </Box>
      </Box>

      {/* экран деталей  */}
      {selectedVMData && (
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 100,
            bgcolor: 'background.default'
          }}
        >
          <VMDetails vm={selectedVMData} onBack={() => setSelectedVMId(null)} />
        </Box>
      )}
    </ThemeProvider>
  );
});

export default App;
