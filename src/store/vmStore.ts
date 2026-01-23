import { makeAutoObservable, runInAction } from "mobx";
import api from "../api/axios";
import type {VmCombinedDTO, VMInfo, VmsAndTemplatesDTO} from "../types/pve.ts";

class VmStore {
  items: VmCombinedDTO[] = [];
  templates: VMInfo[] = [];
  isLoading = false;
  isInit = false;


  selectedVMId: number | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  get selectedVM() {
    if (this.selectedVMId == null) return null;
    return this.items.find(vm => vm.vmid === this.selectedVMId) ?? null;
  }

  setSelectedVM(id: number | null) {
    this.selectedVMId = id;
  }

  load = async () => {
    this.isLoading = true;
    this.isInit = true;
    try {
      const { data } = await api.get<VmsAndTemplatesDTO[]>("/proxmox/vms");
      runInAction(() => {
        this.items = data.vms;
        this.templates = data.templates;
      });
    } catch (e) {
      console.error(e);
    } finally {
      runInAction(() => (this.isLoading = false));
    }
  };

  reload = async () => {
    this.items = [];
    await this.load();
  };

  getById(id: number) {
    return this.items.find(vm => vm.vmid === id);
  }
}

export const vmStore = new VmStore();
