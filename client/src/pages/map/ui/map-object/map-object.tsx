import * as React from 'react';
import { Marker, Popup } from 'react-leaflet';
import { divIcon } from 'leaflet';
import './map-object.scss';
import type {MapObjectStored} from '@/entities/map-object/model/map-object-stored.type.ts';

export interface MapObjectProps {
    object: MapObjectStored;
}

const ICON_SIZE: [number, number] = [40, 40];
const ICON_ANCHOR: [number, number] = [20, 20];
const POPUP_ANCHOR: [number, number] = [0, -20];

export const MapObject: React.FC<MapObjectProps> = React.memo(({ object: storedObject }) => {
    const { object, isActive } = storedObject;

    const icon = React.useMemo(() => {
        const iconClassName = isActive
            ? 'drone-marker__img'
            : 'drone-marker__img drone-marker__img--inactive';

        return divIcon({
            className: 'drone-marker',
            html: `
        <div class="drone-marker__wrapper">
          <img
            class="${iconClassName}"
            src="/aeroplane-plane-svgrepo-com.svg"
            style="transform: rotate(${object.direction}deg);"
            alt="drone-marker"
          />
        </div>
      `,
            iconSize: ICON_SIZE,
            iconAnchor: ICON_ANCHOR,
            popupAnchor: POPUP_ANCHOR,
        });
    }, [isActive, object.direction]);

    return (
        <Marker
            position={[object.coords.lat, object.coords.lng]}
            icon={icon}
        >
            <Popup>{object.id}</Popup>
        </Marker>
    );
});
