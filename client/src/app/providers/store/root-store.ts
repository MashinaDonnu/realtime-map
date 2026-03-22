import { SessionStore } from '@/entities/session/model/session.store.ts';
import {MapObjectsStore} from '@/entities/map-object/model/map-objects.store.ts';

export class RootStore {
  sessionStore = new SessionStore();
  mapObjectsStore = new MapObjectsStore();
}

export const createRootStore = () => {
  return new RootStore();
};
