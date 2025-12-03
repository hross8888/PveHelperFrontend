import { TextField } from "@mui/material";
import { memo } from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export const ServerNameField = memo(function ServerNameField({ value, onChange }: Props) {
  return (
    <TextField
      label="Имя сервера"
      fullWidth
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder="web-server-01"
    />
  );
});
