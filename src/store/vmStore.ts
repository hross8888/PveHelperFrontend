import { makeAutoObservable, runInAction } from 'mobx';
import api from '../api/axios';
import type {VmCombinedDTO} from "../types/pve.ts";

class VmStore {
  items: VmCombinedDTO[] = [];
  isLoading = false;
  isInit = false;

  constructor() {
    makeAutoObservable(this);
  }

  load = async () => {
    this.isLoading = true;
    this.isInit = true;
    try {
      const { data } = await api.get<VmCombinedDTO[]>('/proxmox/vms');
      runInAction(() => {
        this.items = data;
      });
    } catch (e) {
      console.error(e);
    } finally {
      runInAction(() => this.isLoading = false);
    }
  };
  reload = async () => {
    this.items = [];
    await this.load();
  }

  getById(id: number) {
    return this.items.find(vm => vm.vmid === id);
  }
}

export const vmStore = new VmStore();
