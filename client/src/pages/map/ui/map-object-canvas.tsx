import * as React from 'react';
import type {LatLngExpression, Renderer} from 'leaflet';
import {Polygon, Popup} from 'react-leaflet';
import type {MapObjectStored} from "@/entities/map-object/model/map-object-stored.type.ts";

export interface MapObjectProps {
    object: MapObjectStored;
    renderer: Renderer;
}

const METERS_PER_DEGREE_LAT = 111_320;

const projectPoint = (
    lat: number,
    lng: number,
    bearingDeg: number,
    distanceMeters: number,
): [number, number] => {
    const bearingRad = bearingDeg * Math.PI / 180;
    const deltaLat = Math.cos(bearingRad) * distanceMeters / METERS_PER_DEGREE_LAT;
    const metersPerDegreeLng = METERS_PER_DEGREE_LAT * Math.cos(lat * Math.PI / 180);
    const safeMetersPerDegreeLng = Math.max(Math.abs(metersPerDegreeLng), 1);
    const deltaLng = Math.sin(bearingRad) * distanceMeters / safeMetersPerDegreeLng;

    return [lat + deltaLat, lng + deltaLng];
};

const buildAircraftShape = (
    lat: number,
    lng: number,
    direction: number,
): LatLngExpression[] => {
    const nose = projectPoint(lat, lng, direction, 4200);
    const leftWing = projectPoint(lat, lng, direction - 118, 2200);
    const tail = projectPoint(lat, lng, direction + 180, 1600);
    const rightWing = projectPoint(lat, lng, direction + 118, 2200);

    return [nose, leftWing, tail, rightWing];
};

export const MapObjectCanvas: React.FC<MapObjectProps> = React.memo(({ object: storedObject, renderer }) => {
    const { object, isActive } = storedObject;
    const positions = React.useMemo(
        () => buildAircraftShape(object.coords.lat, object.coords.lng, object.direction),
        [object.coords.lat, object.coords.lng, object.direction],
    );
    const pathOptions = React.useMemo(() => ({
        renderer,
        color: isActive ? '#9f1717' : '#7a7f87',
        fillColor: isActive ? '#e14a4a' : '#9ca3af',
        fillOpacity: 0.85,
        weight: 1,
        opacity: 0.95,
    }), [isActive, renderer]);

    return (
        <Polygon
            positions={positions}
            pathOptions={pathOptions}
            renderer={renderer}
        >
            <Popup>{object.id}</Popup>
        </Polygon>
    );
});
