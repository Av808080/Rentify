import { MapIcon } from "@/constants/MapIcon"
import { LocationSelector } from "@/types/stepProps.type";
import { MapContainer, Marker, Popup, TileLayer, useMapEvents } from "react-leaflet"

const LocationSeletor = ({ onSetLocation }:{onSetLocation: (lat: number, lng: number) => void}) => {
    useMapEvents({
        click: (e) => {
            onSetLocation(e.latlng.lat, e.latlng.lng)
        }
    })
    return null
}

const Map = ({ onSetLocation, lat = 35.74, lng = 51.3 , zoom=13 }: LocationSelector) => {

    return (
        <MapContainer className="w-full h-full" center={[lat, lng]} zoom={zoom} scrollWheelZoom={false}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[lat, lng]} icon={MapIcon}>
                {/* <Popup>
                </Popup> */}
               { onSetLocation && <LocationSeletor onSetLocation={onSetLocation} />}
            </Marker>
        </MapContainer>
    )
}

export default Map