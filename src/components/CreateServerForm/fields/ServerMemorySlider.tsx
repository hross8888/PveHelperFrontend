import { Box, Typography, Slider } from "@mui/material";
import { memo } from "react";

type Props = {
  value: number;        // MB
  onChange: (v: number) => void;
};

export const ServerMemorySlider = memo(function ServerMemorySlider({ value, onChange }: Props) {
  const gb = value / 1024;

  return (
    <Box className="noswipe" sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      <Slider
        value={gb}
        min={1}
        max={64}
        step={1}
        marks
        onChange={(_, v) => onChange((v as number) * 1024)}
        sx={{ flex: 1 }}
      />
      <Typography sx={{ width: 50, textAlign: "right" }}>{gb} GB</Typography>
    </Box>
  );
});
