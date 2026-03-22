import {useStore} from '@/app/providers/store';
import {env} from "@/shared/lib/utils/env-ultil.ts";

const INACTIVE_TIME_MS = env('MAP_OBJECTS_CHECK_INTERVAL_MS') ?? 5 * 60 * 1000;

export const useCheckObjects = () => {
    const { mapObjectsStore } = useStore();

    const check = (ms: number = 1000) => {
        setInterval(() => {
            const deactivatedObjectsIds: string[] = [];
            const removedObjectsIds: string[] = [];

            for (const object of mapObjectsStore.uniqueObjects) {
                if (Date.now() - object.lastUpdated.getTime() >= INACTIVE_TIME_MS) {
                    deactivatedObjectsIds.push(object.object.id);
                }
            }

            for (const id of mapObjectsStore.inactiveObjects) {
                const object = mapObjectsStore.uniqueObjectsMap.get(id);
                if (object&& Date.now() - object.lastUpdated.getTime() >= INACTIVE_TIME_MS) {
                    removedObjectsIds.push(object.object.id);
                }
            }

            mapObjectsStore.deactivateObjects(deactivatedObjectsIds);
            mapObjectsStore.removeObjects(removedObjectsIds);
        }, ms);
    };

    return { check };
};
