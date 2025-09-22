import Cesium from '@g/cesiumUtils'
import { getInstanceViewer } from '@g/cesiumUtils/initCesium'
import type { Cartesian3, ScreenSpaceEventHandler, Viewer } from 'cesium'
import { distance } from 'ol/coordinate'
let pointEntity = []
let viewer: Viewer
let drawEventHander: ScreenSpaceEventHandler


const initControl = () => {
  if (!viewer) viewer = getInstanceViewer()
  if (!drawEventHander) drawEventHander = new Cesium.ScreenSpaceEventHandler(viewer!.scene.canvas);
}
const ininPoint = async (position: Cartesian3) => {
  const config = {
    position: position,
    name: Math.random().toString(),
    id: Math.random().toString(),
    point: {
      pixelSize: 30,
      color: Cesium.Color.YELLOW,
      outlineColor: Cesium.Color.BLUE,
      outlineWidth: 3, // 轮廓宽度3像素
      heightReference: Cesium.HeightReference.CLAMP_TO_GROUND, // 贴地显示
      distanceDisplayCondition: new Cesium.DistanceDisplayCondition(10, 1000000),
      translucencyByDistance: new Cesium.NearFarScalar(
        5000,
        1.0, // 5000米时完全不透明
        20000,
        0.2 // 20000米时20%透明度
      ),
      scaleByDistance: new Cesium.NearFarScalar(
        10000, // 相机距离10000米时
        2.0, // 缩放至2倍大小
        50000, // 相机距离50000米时
        0.5 // 缩放至0.5倍大小
      )
    }
  }
  const pointEntity = await viewer.entities.add(config)


  // drawEventHander.removeInputAction(
  //   Cesium.ScreenSpaceEventType.LEFT_CLICK
  // )
}

// Line
const initLine = (positions: Cartesian3[]) => {
  const defaultConf = {
    id: `${Math.random()}`,
    // distanceDisplayCondition: new Cesium.DistanceDisplayCondition(100, 1000),
    point: {
      pixelSize: 2,
      outlineWidth: 2,
      outlineColor: Cesium.Color.RED
    },
    polyline: {
      positions,
      width: 1,
      material: new Cesium.PolylineDashMaterialProperty({
        dashLength: 5,
        color: Cesium.Color.GOLD
        // gapColor: Cesium.Color.GOLD
      })
      // material: new Cesium.PolylineGlowMaterialProperty({
      //   color: Cesium.Color.BLUE
      // })
    }
  }
  viewer!.entities.add(defaultConf)
}

export const drawPoint = () => {
  initControl()
  drawEventHander.setInputAction((movement: any): void => {

    let p = viewer.scene.pickPosition(movement.position);
    // p = Cesium.Cartographic.fromCartesian(p);
    const pointEntity = ininPoint(p)
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK)
  // drawEventHander.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK)
}
export const drawLine = () => {
  initControl()
  const points: Cartesian3[] = []
  drawEventHander.setInputAction((movement: any): void => {
    const p = viewer.scene.pickPosition(movement.position);
    if (!p) return;
    ininPoint(p)
    points.push(p)
    initLine(points)
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK)

}

