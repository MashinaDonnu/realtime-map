import * as React from "react";
import {MapContainer, TileLayer} from "react-leaflet";
import {MapObject} from "@/pages/map/ui/map-object.tsx";
import {useStore} from "@/app/providers/store";
import {observer} from "mobx-react-lite";

export const MapView: React.FC = observer(() => {
    const { mapObjectsStore } = useStore();

    return (
        <MapContainer
            center={[48.69, 29.59]}
            zoom={6}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {
                mapObjectsStore.uniqueObjects.map((element) =>
                    <MapObject
                        key={element.object.id}
                        object={element.object}
                    />
                )
            }
        </MapContainer>
    );
});
