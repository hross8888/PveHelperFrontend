import { makeAutoObservable, runInAction } from 'mobx';
import api from '../api/axios';
import type {NodeDTO, VmCombinedDTO} from "../types/pve.ts";


class NodeStore {
  items: NodeDTO[] = [];
  isLoading: boolean = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  load = async () => {
    this.isLoading = true;
    this.error = null;

    try {
      const { data } = await api.get<VmCombinedDTO[]>("/proxmox/templates");

      runInAction(() => {
        this.items = data;
      });
    } catch (e) {
      console.error("Ошибка загрузки нод:", e);
      runInAction(() => {
        this.error = "Не удалось загрузить список узлов";
      });
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  };
  reload = async () => {
    this.items = [];
    await this.load();
  }
}

export const nodeStore = new NodeStore();
