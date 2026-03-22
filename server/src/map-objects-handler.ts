import { WsHandler } from '@/common/types/ws-handler.type';
import { WsServerAgent } from '@/ws-server';
import * as fs from "node:fs";
import * as path from "node:path";
import {MapObject} from "@/common/types/map-object.type";
import * as process from "node:process";

export class MapObjectsHandler implements WsHandler {
  chunkIndex = 0;
  mapObjects?: Array<Array<MapObject>>;
  intervalId?: NodeJS.Timeout;

  protected wsAgent!: WsServerAgent;

  constructor() {
    this.loadData();
  }

  run(agent: WsServerAgent): void {
    this.wsAgent = agent;
    agent.connection.on('disconnect', () => this.destroy());
    agent.connection.on('error', () => this.destroy());

    this.intervalId = setInterval(() => {
      if (this.mapObjects && this.chunkIndex >= this.mapObjects.length) {
        this.chunkIndex = 0;
        // clearInterval(this.intervalId);
        // this.intervalId = undefined;
        // this.wsAgent.sendMessage('end', null);
      }

      if (this.mapObjects) {
        const chunk = this.mapObjects[this.chunkIndex++];
        this.wsAgent.sendMessage('data', chunk);
      }

    }, 100);
  }

  destroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }

  protected loadData(): void {
    const json = fs.readFileSync(path.resolve(__dirname, '..', 'data', String(process.env.PLAYBACK_FILE)), 'utf8');
    this.mapObjects = JSON.parse(json) as Array<Array<MapObject>>;
  }
}
