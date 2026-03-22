import type {MapObjectModel} from "@/entities/map-object/model/map-object.type.ts";
import {action, computed, makeObservable, observable} from "mobx";
import type {MapObjectStored} from "@/entities/map-object/model/map-object-stored.type.ts";

export class MapObjectsStore {
    uniqueObjectsMap = new Map<string, MapObjectStored>();
    inactiveObjectsMap = new Map<string, MapObjectStored>();

    constructor() {
        makeObservable(this, {
            uniqueObjectsMap: observable,
            inactiveObjectsMap: observable,
            uniqueObjects: computed,
            updateObjects: action,
        });
    }

    get uniqueObjects(): MapObjectStored[] {
        return Array.from(this.uniqueObjectsMap.values());
    }

    updateObjects(objects: MapObjectModel[]) {
        const lastUpdated = new Date();
        objects.forEach((object) => {
            this.uniqueObjectsMap.set(object.id, {
                object,
                lastUpdated
            });
        });
    }
}


export default new MapObjectsStore();
