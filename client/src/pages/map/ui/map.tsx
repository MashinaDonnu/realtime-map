import * as React from 'react';
import {MapContainer, TileLayer} from 'react-leaflet';
import {useStore} from '@/app/providers/store';
import {observer} from 'mobx-react-lite';
import {MapObjectCanvas} from '@/pages/map/ui/map-object-canvas.tsx';
import L from 'leaflet';

// const MAP_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
// const MAP_ATTRIBUTION = `Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community`

const MAP_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const MAP_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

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
                attribution={MAP_ATTRIBUTION}
                url={MAP_URL}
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
