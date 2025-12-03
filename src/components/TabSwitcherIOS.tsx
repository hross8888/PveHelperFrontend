import { useState, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { Box } from "@mui/material";

import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper";
import "swiper/css";

import { NodeList } from "./NodeList";
import { VmList } from "./VmList";
import { CreateServer } from "./CreateServerForm/CreateServer";

// --- СТИЛИ ---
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
  setActiveTab: (value: number) => void;
  onSelectVM: (id: number) => void;
  setSwiperInstance: (swiper: SwiperType) => void;
}

export const TabSwitcherIOS = observer(({
                                               activeTab,
                                               setActiveTab,
                                               onSelectVM,
                                               setSwiperInstance,
                                             }: TabSwitcherProps) => {


  const [mountedTabs, setMountedTabs] = useState([true, false, false]);

  // Обновляем статус монтирования при смене активной вкладки
  useEffect(() => {
    setMountedTabs(prev => {
      if (prev[activeTab]) return prev;
      const next = [...prev];
      next[activeTab] = true;
      return next;
    });
  }, [activeTab]);

  return (
    <Swiper
      initialSlide={activeTab}
      onSwiper={setSwiperInstance}
      onSlideChange={swiper => setActiveTab(swiper.activeIndex)}
      speed={260}
      slidesPerView={1}
      allowTouchMove={true}
      style={{ width: "100%", height: "100%" }}
    >
      <SwiperSlide>
        <Box sx={ScrollableContentStyle}>
          {mountedTabs[0] && <NodeList isActive={activeTab === 0} />}
        </Box>
      </SwiperSlide>

      <SwiperSlide>
        <Box sx={ScrollableContentStyle}>
          {mountedTabs[1] && <VmList onSelect={onSelectVM} isActive={activeTab === 1} />}
        </Box>
      </SwiperSlide>

      <SwiperSlide>
        <Box sx={ScrollableContentStyle}>
          {mountedTabs[2] && <CreateServer isActive={activeTab === 2} />}
        </Box>
      </SwiperSlide>
    </Swiper>
  );
});
