import api from './axios';

export async function createServerRequest(data: {
  name: string;
  os: string;
  cores: number;
  memoryGb: number;
  diskGb: number;
  autostart: boolean;
  software: string[];
}) {
  const response = await api.post('/proxmox/create/custom', data);
  return response.data;
}
