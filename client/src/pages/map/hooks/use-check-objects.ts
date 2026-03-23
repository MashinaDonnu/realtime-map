import {useStore} from '@/app/providers/store';
import {env} from '@/shared/lib/utils/env-ultil.ts';
import {useRef} from 'react';
import {getUrlParam} from '@/shared/lib/utils/get-url-param.ts';

const MAP_OBJECTS_DEACTIVATE_INTERVAL = getUrlParam('deactivateInterval') ?? env('MAP_OBJECTS_DEACTIVATE_INTERVAL_MS') ?? 10 * 1000;
const MAP_OBJECTS_REMOVE_INTERVAL = getUrlParam('removeInterval') ?? env('MAP_OBJECTS_REMOVE_INTERVAL_MS') ?? 5 * 60 * 1000;

export const useCheckObjects = () => {
    const intervalIdRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const { mapObjectsStore } = useStore();

    const check = (ms: number = 1000) => {
        if (intervalIdRef.current) {
            return;
        }

        intervalIdRef.current = setInterval(() => {
            const deactivatedObjectsIds: string[] = [];
            const removedObjectsIds: string[] = [];

            for (const object of mapObjectsStore.uniqueObjects) {
                if (!object.isActive) {
                    continue;
                }

                if (Date.now() - object.lastUpdated.getTime() >= MAP_OBJECTS_DEACTIVATE_INTERVAL) {
                    deactivatedObjectsIds.push(object.object.id);
                }
            }

            for (const id of mapObjectsStore.inactiveObjects) {
                const object = mapObjectsStore.uniqueObjectsMap.get(id);
                if (object&& Date.now() - object.lastUpdated.getTime() >= MAP_OBJECTS_REMOVE_INTERVAL) {
                    removedObjectsIds.push(object.object.id);
                }
            }

            mapObjectsStore.deactivateObjects(deactivatedObjectsIds);
            mapObjectsStore.removeObjects(removedObjectsIds);
        }, ms);
    };

    const clearCheckInterval = () => {
        if (intervalIdRef.current) {
            clearInterval(intervalIdRef.current);
            intervalIdRef.current = null;
        }
    };

    return { check, clearCheckInterval };
};
