import type {MapObjectModel} from './map-object.type.ts';

export interface MapObjectStored {
    object: MapObjectModel;
    lastUpdated: Date;
    isActive: boolean;
}
