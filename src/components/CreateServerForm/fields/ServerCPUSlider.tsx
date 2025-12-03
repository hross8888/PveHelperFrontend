import { Box, Typography, Slider } from "@mui/material";
import { memo } from "react";

type Props = {
  value: number;
  onChange: (v: number) => void;
};

export const ServerCPUSlider = memo(function ServerCPUSlider({ value, onChange }: Props) {
  return (
    <Box className="noswipe" sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      <Slider
        value={value}
        min={1}
        max={28}
        marks
        onChange={(_, v) => onChange(v as number)}
        sx={{ flex: 1 }}
      />
      <Typography sx={{ width: 40, textAlign: "right" }}>{value}</Typography>
    </Box>
  );
});
