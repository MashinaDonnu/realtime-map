import type {MapObjectModel} from '@/entities/map-object/model/map-object.type.ts';

export interface MapObjectStored {
    object: MapObjectModel;
    lastUpdated: Date;
    isActive: boolean;
}
