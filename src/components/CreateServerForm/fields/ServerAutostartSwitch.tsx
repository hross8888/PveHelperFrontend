import { FormControlLabel, Switch, Typography, Box } from "@mui/material";
import { memo } from "react";

type Props = {
  value: boolean;
  onChange: (v: boolean) => void;
};

export const ServerAutostartSwitch = memo(function ServerAutostartSwitch({ value, onChange }: Props) {
  return (
    <FormControlLabel
      control={
        <Switch
          checked={value}
          onChange={e => onChange(e.target.checked)}
        />
      }
      label={
        <Box>
          <Typography>Автозапуск при старте узла</Typography>
          <Typography variant="caption" color="text.secondary">
            Запускать VM автоматически
          </Typography>
        </Box>
      }
    />
  );
});
