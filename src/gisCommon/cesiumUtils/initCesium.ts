import Cesium from '@g/cesiumUtils'
import { createTDTMapTileServer } from '@g/cesiumUtils/imageryLayers'
import { toRaw, markRaw, ref } from 'vue'
// import { useCesiumStore } from '@/stores/cesium'
const accessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJmZmExZmIzZS0xMTg4LTRmODMtOTNiNi1jNzE1MGU5MjJmNjAiLCJpZCI6MzM5ODU4LCJpYXQiOjE3NTc0MzM4MTh9.RxMW7jDQsTXGmWaoRDEx39ULMAjCadN9cPT7HQ6Yuys'
const TDT_MAP_TILE_SERVER = 'http://{s}.tianditu.gov.cn/img_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=img&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk='
const TDT_MAP_TILE_SERVER_LABEL = 'http://{s}.tianditu.gov.cn/img_w/wmts?service=wmts&request=GetTile&version=1.0.0&LAYER=img&tileMatrixSet=w&TileMatrix={TileMatrix}&TileRow={TileRow}&TileCol={TileCol}&style=default&format=tiles&tk='

const baseConf = {
  // imageryProvider: false,
  geocoder: false,
  navigationHelpButton: false,
  selectionIndicator: false,
  baseLayerPicker: false,
  showRenderLoopErrors: false,
  infoBox: false,
  timeline: false,
  animation: false,

}
let instanceViewer: Cesium.Viewer
// const { setCesiumViewer } = useCesiumStore()// const extendConf = {}
const initCesium = (containerName: any, extendConf: object = {}) => {
  // DEFAULT_VIEW in China
  Cesium.Camera.DEFAULT_VIEW_RECTANGLE = Cesium.Rectangle.fromDegrees(80, 22, 130, 50)
  Cesium.Ion.defaultAccessToken = accessToken

  // load terrain from Cesium IonResource site, also load your own terrain optionally

  const viewer = markRaw(new Cesium.Viewer(containerName, { ...baseConf, ...extendConf }))
  instanceViewer = viewer
  const tdtLayer = createTDTMapTileServer(TDT_MAP_TILE_SERVER, { layer: '' }, undefined, '天地图全球影像服务')
  const tdtLaberLayer = createTDTMapTileServer(TDT_MAP_TILE_SERVER_LABEL, undefined, '天地图全球影像标注')
  viewer.imageryLayers.addImageryProvider(tdtLayer);
  viewer.imageryLayers.addImageryProvider(tdtLaberLayer);


  // const terrainLayer = new Cesium.CesiumTerrainProvider({
  //   // url: terrainUrl,
  //   url: Cesium.IonResource.fromAssetId(1),
  //   requestWaterMask: true,
  //   requestVertexNormals: true
  // })
  viewer.scene.terrainProvider = tdtLayer

  viewer.scene.globe.enableLighting = true
  // viewer.imageryLayers.addImageryProvider(
  //   new Cesium.IonImageryProvider({ assetId: 3 })
  // )
  viewer.camera.setView({
    destination: Cesium.Cartesian3.fromDegrees(...[104, 30, 10000000]),
    orientation: {
      // heading
      heading: Cesium.Math.toRadians(0, 0),
      // pitch
      pitch: Cesium.Math.toRadians(-90),
      roll: 0.0
    }
  })
  viewer.clock.shouldAnimate = true

  return viewer
}
const getInstanceViewer = (): any => instanceViewer
const destroyViewer = (): void => {
  if (instanceViewer) {
    instanceViewer.destroy();
    instanceViewer = null;
  }
}


export { initCesium, destroyViewer, getInstanceViewer }
