import { type FC, useEffect } from 'react';
import { Box } from '@mui/material';
import 'leaflet/dist/leaflet.css';
import {MapView} from '@/pages/map/ui/map.tsx';
import {useStore} from '@/app/providers/store';
import type {MapObjectModel} from '@/entities/map-object/model';
import socketClient from '@/shared/lib/socket-client.ts';
import {useCheckObjects} from "@/pages/map/hooks/use-check-objects.ts";

const SOCKET_EVENT = 'data';

export const MapPage: FC = () => {
  const { mapObjectsStore } = useStore();
  const { check, clearCheckInterval } = useCheckObjects();

  useEffect(() => {
    const handleData = (objects: MapObjectModel[]) => {
      mapObjectsStore.updateObjects(objects);
    };

    socketClient.connect();
    socketClient.addMessageListener(SOCKET_EVENT, handleData);

    check();

    return () => {
      socketClient.removeMessageListener(SOCKET_EVENT, handleData);
      clearCheckInterval();
    };
  }, []);

  return (
    <Box sx={{ height: '100dvh', width: '100%' }}>
      <MapView />
    </Box>
  );
};
