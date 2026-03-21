import { SessionStore } from '@/entities/session/model/session.store.ts'

export class RootStore {
  sessionStore = new SessionStore()
}

export const createRootStore = () => {
  return new RootStore()
}
