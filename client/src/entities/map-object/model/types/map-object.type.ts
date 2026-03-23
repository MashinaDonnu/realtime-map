export interface MapObjectModel {
  id: string
  coords: MapObjectCoords
  direction: number
}

export interface MapObjectCoords {
  lat: number
  lng: number
}
