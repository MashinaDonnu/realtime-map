import * as React from "react";
import type { MapObjectModel } from '@/entities/map-object/model';
import {Marker, Popup} from "react-leaflet";
import {Icon} from "leaflet";

export interface MapObjectProps {
    object: MapObjectModel
}

const planeIcon = new Icon({
    iconUrl: '/aeroplane-plane-svgrepo-com.svg',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
});


export const MapObject: React.FC<MapObjectProps> = ({object}: MapObjectProps) => {
    return (
        <Marker position={[object.coords.lat, object.coords.lng]} icon={planeIcon}>
            <Popup>
                Popup content
            </Popup>
        </Marker>
    );
};
