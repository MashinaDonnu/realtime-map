import { type FC, useEffect } from 'react'
import { Box } from '@mui/material'
import 'leaflet/dist/leaflet.css'
import {useSocket} from "@/pages/map/hooks/use-socket.ts";
import {MapView} from "@/pages/map/ui/map.tsx";

export const MapPage: FC = () => {

  const { currentMessage } = useSocket();

  useEffect(() => {
    console.log('currentMessage', currentMessage)
  }, [currentMessage]);

  return (
    <Box sx={{ height: '100dvh', width: '100%' }}>
      <MapView />
    </Box>
  )
}
