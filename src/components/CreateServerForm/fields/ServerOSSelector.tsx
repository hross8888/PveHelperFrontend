import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { memo } from "react";
import api from "../../../api/axios.ts";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

const osOptions = [
  { id: "ubuntu-22.04", name: "Ubuntu 22.04 LTS" },
  { id: "ubuntu-20.04", name: "Ubuntu 20.04 LTS" },
  { id: "debian-12", name: "Debian 12" },
  { id: "debian-11", name: "Debian 11" },
  { id: "centos-9", name: "CentOS Stream 9" },
  { id: "alpine-3.18", name: "Alpine Linux 3.18" },
];

export const ServerOSSelector = memo(function ServerOSSelector({ value, onChange }: Props) {

  const fetchTemplates = async () => {
    const response = await api.get()
  }
  return (
    <FormControl fullWidth>
      <InputLabel>Операционная система</InputLabel>
      <Select
        value={value}
        label="Операционная система"
        onChange={e => onChange(e.target.value)}
      >
        {osOptions.map(os => (
          <MenuItem key={os.id} value={os.id}>
            {os.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
});
