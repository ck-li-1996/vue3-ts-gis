import 'ol/ol.css';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import BaseLayer from 'ol/layer/Base'
import type { MapOptions } from 'ol/Map'

export const createMap = (view: View, layer: BaseLayer[], options?: MapOptions, target?: string = 'map') => {
  const map = new Map({
    target, // The id of the div where the map will be rendered
    layers: layer,
    view,
    // controls: createControl(),
    ...options
  });
  return map;
}

