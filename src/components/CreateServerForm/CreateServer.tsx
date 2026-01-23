import { useState } from "react";
import { Box, Card, CardContent } from "@mui/material";
import { themeParams } from "@tma.js/sdk";
import { useMainButton } from "../../hooks/useTelegramButtons";

import { ServerNameField } from "./fields/ServerNameField";
import { ServerOSSelector } from "./fields/ServerOSSelector";
import { ServerCPUSlider } from "./fields/ServerCPUSlider";
import { ServerMemorySlider } from "./fields/ServerMemorySlider";
import { ServerDiskSlider } from "./fields/ServerDiskSlider";
import { ServerAutostartSwitch } from "./fields/ServerAutostartSwitch";
import { ServerSoftwareList } from "./fields/ServerSoftwareList";
import {createServerRequest} from "../../api/vms.ts";

type CreateServerProps = {
  isActive: boolean;
};

export function CreateServer({ isActive }: CreateServerProps) {
  const [name, setName] = useState("");
  const [os, setOS] = useState("ubuntu-22.04");
  const [cores, setCores] = useState(2);
  const [memoryGb, setMemoryGb] = useState(2048);
  const [diskGb, setDiskGb] = useState(20);
  const [autostart, setAutostart] = useState(false);
  const [software, setSoftware] = useState<string[]>([]);

  const valid = name.trim().length > 0;

  useMainButton(
    () => handleCreate(),
    {
      text: "Создать сервер",
      bgColor: valid ? themeParams.buttonColor() : themeParams.hintColor(),
      isVisible: isActive,
      isEnabled: valid,
    }
  );

  const handleCreate = async () => {
    try {
      const payload = {
        name,
        os,
        cores,
        memoryGb,
        diskGb,
        autostart,
        software,
      };

      const result = await createServerRequest(payload);

      alert("Сервер создаётся!");
      console.log(result);

    } catch (err: any) {
      console.error(err);
      alert("Ошибка: " + (err.response?.data?.detail || err.message));
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
      <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
        <CardContent>
          <ServerNameField value={name} onChange={setName} />
        </CardContent>
      </Card>

      <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
        <CardContent>
          <ServerOSSelector value={os} onChange={setOS} />
        </CardContent>
      </Card>

      <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
        <CardContent>
          <ServerCPUSlider value={cores} onChange={setCores} />
        </CardContent>
      </Card>

      <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
        <CardContent>
          <ServerMemorySlider value={memoryGb} onChange={setMemoryGb} />
        </CardContent>
      </Card>

      <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
        <CardContent>
          <ServerDiskSlider value={diskGb} onChange={setDiskGb} />
        </CardContent>
      </Card>

      <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
        <CardContent>
          <ServerAutostartSwitch value={autostart} onChange={setAutostart} />
        </CardContent>
      </Card>

      <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
        <CardContent>
          <ServerSoftwareList value={software} onChange={setSoftware} />
        </CardContent>
      </Card>
    </Box>
  );
}
