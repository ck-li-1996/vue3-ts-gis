import {
  type Control,
  Attribution,
  FullScreen,
  MousePosition,
  OverviewMap,
  ScaleLine,
  ZoomSlider,
  ZoomToExtent, defaults as defaultControls
} from 'ol/control';
const createControl = (arr?: Control[]) => {
  const extendList = [... new Set([...DefineExtend, ...arr])]
  const controlInstance = defaultControls({ attribution: true }).extend(extendList)
  return controlInstance
}
const DefineExtend = [
  new FullScreen(),
  // new MousePosition(),
  new OverviewMap(),
  new ScaleLine(),
  new ZoomSlider(),
  new ZoomToExtent(),
  new Attribution(),
]

export { createControl }
