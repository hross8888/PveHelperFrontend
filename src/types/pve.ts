export interface NodeInfo {
  id: string;
  name: string;
  status: "online" | "offline";
  cpu: number;
  memory: number;
  vms: number;
  containers: number;
}

export interface VMInfo {
  id: number;
  name: string;
  type: "vm" | "lxc";
  status: "running" | "stopped";
  cpu: number;
  memory: number;
  maxMemory: number;
}


export interface VmCombinedDTO {
  node: string;
  vmid: number;
  name: string | null;
  type: 'qemu' | 'lxc';
  status: string; // 'running' | 'stopped'

  // Готовые строки для отображения
  cpuUsagePercent: string; // "15.5%"
  ramUsageStr: string;     // "2 GiB / 4 GiB"
  diskUsageStr: string;    // "10 GiB / 32 GiB"

  // Числа для прогресс-баров (0-100)
  cpuPercentInt: number;
  ramPercentInt: number;

  // Данные из БД
  onBoot: boolean | null;
  ipAddress: string | null;
  dbId: number | null;
  domain: string | null;
  ipv4: string | null;
  username: string | null;
}

export interface VmsAndTemplatesDTO {
  vms: VmCombinedDTO[];
  templates: VMInfo[];
}
export interface NodeDTO {
  node: string;
  status: string; // 'online' | 'offline'
  uptime: number;

  cpuUsage: number;
  ramUsage: number;
  diskUsage: number;
  vmCount: number;
  containerCount: number;
  templateCount: number;

  maxCpu: number;
  maxMem: number;
  maxDisk: number;
}
