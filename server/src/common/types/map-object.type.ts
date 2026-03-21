export interface MapObject {
  id: string
  coords: MapObjectCoords
  direction: number
}

export interface MapObjectCoords {
  lat: number
  lng: number
}
