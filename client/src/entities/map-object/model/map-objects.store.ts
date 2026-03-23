import type {MapObjectModel} from '@/entities/map-object/model/map-object.type.ts';
import {action, computed, makeObservable, observable} from 'mobx';
import type {MapObjectStored} from '@/entities/map-object/model/map-object-stored.type.ts';

export class MapObjectsStore {
    uniqueObjectsMap = new Map<string, MapObjectStored>();
    inactiveObjects = new Set<string>();

    constructor() {
        makeObservable(this, {
            uniqueObjectsMap: observable,
            inactiveObjects: observable,
            uniqueObjects: computed,
            updateObjects: action,
            deactivateObjects: action,
            removeObjects: action,
        });
    }

    get uniqueObjects(): MapObjectStored[] {
        return Array.from(this.uniqueObjectsMap.values());
    }

    updateObjects(objects: MapObjectModel[]): void {
        const lastUpdated = new Date();
        objects.forEach((object) => {
            // TODO Shall we activate?
            if (!this.inactiveObjects.has(object.id)) {
                this.uniqueObjectsMap.set(object.id, {
                    object,
                    lastUpdated,
                    isActive: true,
                });
            }
        });
    }

    deactivateObjects(objectsIds: string[]): void {
        const lastUpdated = new Date();
        objectsIds.forEach((id) => {
            const object = this.uniqueObjectsMap.get(id);
            if (object?.isActive) {
                this.inactiveObjects.add(id);
                this.uniqueObjectsMap.set(id, { ...object, lastUpdated, isActive: false });
            }
        });
    }

    removeObjects(objectsIds: string[]): void {
        objectsIds.forEach((id) => {
            this.uniqueObjectsMap.delete(id);
            this.inactiveObjects.delete(id);
        });
    }
}


export default new MapObjectsStore();
