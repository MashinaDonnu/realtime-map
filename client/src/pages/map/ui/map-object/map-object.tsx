import * as React from 'react';
import type { MapObjectModel } from '@/entities/map-object/model';
import { Marker, Popup } from 'react-leaflet';
import { divIcon } from 'leaflet';
import './map-object.scss';

export interface MapObjectProps {
    object: MapObjectModel;
}

const ICON_SIZE: [number, number] = [40, 40];
const ICON_ANCHOR: [number, number] = [20, 20];
const POPUP_ANCHOR: [number, number] = [0, -20];

export const MapObject: React.FC<MapObjectProps> = React.memo(({ object }) => {
    const icon = React.useMemo(() => {
        return divIcon({
            className: 'drone-marker',
            html: `
        <div class="marker__wrapper">
          <img
            class="drone-marker__img"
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
    }, [object.direction]);

    return (
        <Marker
            position={[object.coords.lat, object.coords.lng]}
            icon={icon}
        >
            <Popup>{object.id}</Popup>
        </Marker>
    );
});
