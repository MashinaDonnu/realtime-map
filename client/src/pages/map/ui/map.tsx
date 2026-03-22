import * as React from 'react';
import {MapContainer, TileLayer} from 'react-leaflet';
import {useStore} from '@/app/providers/store';
import {observer} from 'mobx-react-lite';
import {MapObjectCanvas} from "@/pages/map/ui/map-object-canvas.tsx";
import L from "leaflet";

export const MapView: React.FC = observer(() => {
    const { mapObjectsStore } = useStore();
    const canvasRenderer = React.useMemo(() => L.canvas({ padding: 0.5 }), []);

    return (
        <MapContainer
            center={[50.99, 37.7]}
            zoom={9}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {
                mapObjectsStore.uniqueObjects.map((element) =>
                    <MapObjectCanvas
                        key={element.object.id}
                        object={element}
                        renderer={canvasRenderer}
                    />
                )
            }
        </MapContainer>
    );
});
