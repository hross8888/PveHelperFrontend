import { Box, Typography, Slider } from "@mui/material";
import { memo } from "react";

type Props = {
  value: number;
  onChange: (v: number) => void;
};

export const ServerDiskSlider = memo(function ServerDiskSlider({ value, onChange }: Props) {
  return (
    <Box className="noswipe" sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      <Slider
        value={value}
        min={10}
        max={200}
        step={10}
        marks
        onChange={(_, v) => onChange(v as number)}
        sx={{ flex: 1 }}
      />
      <Typography sx={{ width: 60, textAlign: "right" }}>{value} GB</Typography>
    </Box>
  );
});
