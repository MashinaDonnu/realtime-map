import * as React from "react";
import type { MapObjectModel } from '@/entities/map-object/model'
import {Marker, Popup} from "react-leaflet";
import {Icon} from "leaflet";

export interface MapObjectProps {
    mapObject: MapObjectModel
}

const planeIcon = new Icon({
    iconUrl: '/aeroplane-plane-svgrepo-com.svg',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
})


export const MapObject: React.FC = () => (
    <Marker position={[51.505, -0.09]} icon={planeIcon}>
        <Popup>
            Popup content
        </Popup>
    </Marker>
)
