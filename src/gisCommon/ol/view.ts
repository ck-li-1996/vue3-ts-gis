import { View } from 'ol'
import { transform } from 'ol/proj'
// import type { ViewOptions } from 'ol/View'

const createView = (options?: any) => {
  return new View({
    center: transform([102.529257, 30.174407], 'EPSG:4326', 'EPSG:3857'),
    projection: 'EPSG:3857',
    zoom: 7,
    maxZoom: 19,
    minZoom: 2,
    constrainResolution: true,
    ...options
  })
}

const setView = (view: View, center: number[], zoom: number) => {
  view.setCenter(transform(center, 'EPSG:4326', 'EPSG:3857'))
  view.setZoom(zoom)
}

export { createView, setView }
