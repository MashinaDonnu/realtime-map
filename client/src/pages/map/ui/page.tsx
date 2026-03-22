import { type FC, useEffect } from 'react';
import { Box } from '@mui/material';
import 'leaflet/dist/leaflet.css';
import {MapView} from "@/pages/map/ui/map.tsx";
import {useStore} from "@/app/providers/store";
import type {MapObjectModel} from "@/entities/map-object/model";
import socketClient from "@/shared/lib/socket-client.ts";


export const MapPage: FC = () => {
  const { mapObjectsStore } = useStore();

  useEffect(() => {
    const handleData = (objects: MapObjectModel[]) => {
      mapObjectsStore.updateObjects(objects);
    };

    socketClient.connect();
    socketClient.addMessageListener('data', handleData);

    return () => {
      socketClient.removeMessageListener('data', handleData);
    };
  }, []);

  return (
    <Box sx={{ height: '100dvh', width: '100%' }}>
      <MapView />
    </Box>
  );
};
