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

type CreateServerProps = {
  isActive: boolean;
};

export function CreateServer({ isActive }: CreateServerProps) {
  const [name, setName] = useState("");
  const [os, setOS] = useState("ubuntu-22.04");
  const [cores, setCores] = useState(2);
  const [memory, setMemory] = useState(2048);
  const [disk, setDisk] = useState(20);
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

  const handleCreate = () => {
    alert(JSON.stringify({
      name,
      os,
      cores,
      memory,
      disk,
      autostart,
      software
    }, null, 2));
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
          <ServerMemorySlider value={memory} onChange={setMemory} />
        </CardContent>
      </Card>

      <Card elevation={0} sx={{ border: 1, borderColor: "divider" }}>
        <CardContent>
          <ServerDiskSlider value={disk} onChange={setDisk} />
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
