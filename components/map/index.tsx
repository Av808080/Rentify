"use client"
import dynamic from "next/dynamic"
import 'leaflet/dist/leaflet.css'
import { LocationSelector } from "@/types/stepProps.type"

const _Map = dynamic(() => import("@/components/map/map"), { ssr: false })

const Map = ({ onSetLocation , lat , lng ,zoom } :LocationSelector) => {
  return (
    <_Map onSetLocation={onSetLocation} lat={lat} lng={lng} zoom={zoom} />
  )
}

export default Map