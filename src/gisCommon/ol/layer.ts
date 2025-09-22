import { OSM, Vector as VectorSource, XYZ, WMTS } from 'ol/source'
import GeoJSON from 'ol/format/GeoJSON'
import { Tile as TileLayer, Vector as VectorLayer } from 'ol/layer'

import TileSource from 'ol/source/Tile'
import Style from 'ol/style/Style'
import Stroke from 'ol/style/Stroke'
import Fill from 'ol/style/Fill'
import Icon from 'ol/style/Icon'
import { Feature, Map } from 'ol'

import WMTSTileGrid from 'ol/tilegrid/WMTS'
import { get as getProjection } from 'ol/proj'
import { getWidth, getTopLeft } from 'ol/extent'



// TileLayer
const createTileLayer = (source: TileSource, zIndex: number,) => {
  return new TileLayer({
    source: source,
    zIndex: zIndex
  })
}// VectorLayer
const createVectorLayer = (VectorName = 'geojson', layerOption?: object, styleCallback?: Function | null, zIndex: number = 1, dataProjection: string = 'EPSG:4326', featureProjection: string = 'EPSG:3857') => {
  const layer = new VectorLayer({
    properties: {
      ...layerOption
    },
    source: new VectorSource(),
    opacity: 1,
    zIndex: zIndex,
    style: styleCallback && typeof styleCallback === 'function' ? styleCallback() : VectorStyle(VectorName)
  })
  return layer
}

// VectorStyle
const VectorStyle = (VectorName: string, strokeColor: string = '#ececec', fillColor: string = '#33ccff'): Style[] => {

  switch (VectorName) {
    case 'province':
      return strokeStyle(strokeColor)
    case 'pollute':
      return strokeStyle(strokeColor).concat(fillStyle(fillColor))
    case 'supervise':
      return pointStyle("", 0.8)
    case 'farmland':
      return strokeStyle(strokeColor).concat(fillStyle(fillColor))
    default:
      return strokeStyle(strokeColor)
  }

}

const strokeStyle = (strokeColor: string, width = 2) => [
  new Style({
    stroke: new Stroke({
      color: strokeColor,
      width: width
    })
  })
]


const fillStyle = (fillColor: string): Style[] => [
  new Style({
    fill: new Fill({
      color: fillColor
    })
  })
]


const pointStyle = (src: string, scale: number, offset = [0, 0]): Style[] => [
  new Style({
    image: new Icon({
      src: src,
      anchor: [0.5, 60],
      anchorOrigin: 'top-right',
      anchorXUnits: 'fraction',
      anchorYUnits: 'pixels',
      offsetOrigin: 'top-left',
      offset: offset,
      scale: scale
    })
  })
]




const OMSSource = () => new OSM()
// xyz
const XYZSource = (URL: string, projection = 'EPSG:3857') => {
  let source = new XYZ({
    url: URL,
    projection: projection,
    wrapX: true
  })
  return source
}

const VectorSourceCustom = (src: string, dataProjection: string = 'EPSG:4326', featureProjection: string = 'EPSG:3857') => {
  return new Vector({
    features: new GeoJSON().readFeatures(src, {
      //readFeature可以重新设置坐标系
      dataProjection, // 设定JSON数据使用的坐标系
      featureProjection  // 设定当前地图使用的feature的坐标系
    })
  })
}

const addTileLayer = (map: Map, url: string, zIndex: number = 10, layerOption?: object, projection?: string,) => {
  const source = XYZSource(url, projection)
  const layer = createTileLayer(source, zIndex)
  layer.setProperties(layerOption || {})
  map.addLayer(layer)
}
const addVectorLayer = (map: Map, layerOption?: object, dataProjection: string = 'EPSG:4326', featureProjection: string = 'EPSG:3857') => {
  const vector = createVectorLayer("", layerOption, null, 10, dataProjection, featureProjection)
  // vector.setProperties(layerOption || {})
  console.log(vector)
  map.addLayer(vector)
}

// const tianditu_key = import.meta.env.VITE_TIANDITU_KEY
// const getWMTSLayer = (url: string, layer: string, visible: boolean = true, layerOption?: object,) => {
//   const epsg = 'EPSG:4326';
//   const projection = getProjection(epsg);
//   const projectionExtent = projection!.getExtent();
//   const size = getWidth(projectionExtent) / 256;
//   const length = 17;
//   const resolutions = new Array(length);
//   const matrixIds = new Array(length);
//   for (let i = 0; i < length; i += 1) {
//     const pow = Math.pow(2, i);
//     resolutions[i] = size / pow;
//     matrixIds[i] = i;
//   }
//   const source = new WMTS({

//     url: url,
//     layer: layer,
//     style: 'default',
//     crossOrigin: 'anonymous',
//     matrixSet: 'c',
//     format: 'tiles',
//     wrapX: true,
//     tileGrid: new WMTSTileGrid({
//       origin: getTopLeft(projectionExtent),
//       resolutions,
//       matrixIds,
//     }),
//   });
//   const tileLayer = new TileLayer({
//     source,
//     visible: visible,
//     properties: layerOption
//   });
//   return tileLayer;
// }

// const get_vec_c = (map: Map, title: string, visible: boolean) => {
//   const layers: TileLayer = getWMTSLayer('http://t{0-7}.tianditu.gov.cn/vec_c/wmts?tk=' + tianditu_key, 'vec', visible)

//   //矢量底图
//   //矢量注记
//   // getWMTSLayer('http://t{0-7}.tianditu.gov.cn/cva_c/wmts?tk=' + tianditu_key, 'cva', visible)

//   map.addLayer(layers);

// }


export { createTileLayer, createVectorLayer, OMSSource, XYZSource, addTileLayer, addVectorLayer, get_vec_c }
