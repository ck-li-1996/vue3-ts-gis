import {
  DoubleClickZoom,
  Interaction,
  Pointer as PointerInteraction,
  defaults as defaultInteractions,
  Snap,

} from 'ol/interaction'
import Draw from 'ol/interaction/Draw.js';
import { Vector as VectorSource } from 'ol/source'
import { getArea, getLength } from 'ol/sphere.js';

import { DrawType } from './type'
import { Feature, type Map } from 'ol'
import type { Geometry } from 'ol/geom';

const createInteraction = (arr?: Interaction[]) => {
  return defaultInteractions().extend(arr || [])

}


const createDraw = (map: Map, type: any, source: any) => {

  const draw = new Draw({
    type,
    source: source,
  });
  map.addInteraction(draw);
  if (type === DrawType.Polygon) createSnap(map, source)
  let featureTarget: any = null
  draw.on('drawstart', function (event) {
    featureTarget = event.feature
  })
  draw.on('drawend', function (event) {
    const geometry: Geometry = event.feature.getGeometry() as Geometry; // 获取绘制的要素

    if (type === DrawType.Point) {
      const coordinates = geometry!.getCoordinates(); // 获取点的坐标
      console.log('绘制的点坐标为：', coordinates);
    } else if (type === DrawType.LineString) {
      const length = formatLength(geometry);
      console.log('绘制的线坐标为：', length);
    } else if (type === DrawType.Polygon) {
      const area = formatArea(geometry);
      console.log('绘制的多边形面积为：', area);
    }

    const drawInter = map.getInteractions().getArray().find(interaction => interaction instanceof Draw) as Draw;
    map.removeInteraction(drawInter);
  });
}

const removeDraw = (map: Map, type: any) => {
  map.getInteractions().forEach((interaction) => {
    if (interaction instanceof Draw && interaction!.type === type) {
      map.removeInteraction(interaction);
    }
  });
}

const removeOtherDraw = (map: Map, type: any) => {
  map.getInteractions().forEach((interaction) => {
    if (interaction instanceof Draw && interaction!.type !== type) {
      map.removeInteraction(interaction);

    }
  });
}
const createSnap = (map: Map, source: VectorSource) => {
  const snap = new Snap({ source });
  map.addInteraction(snap);

}

const formatArea = (polygon) => {
  const area = getArea(polygon);
  let output;
  if (area > 10000) {
    output = Math.round((area / 1000000) * 100) / 100 + ' ' + 'km<sup>2</sup>';
  } else {
    output = Math.round(area * 100) / 100 + ' ' + 'm<sup>2</sup>';
  }
  return output;
};

const formatLength = (line) => {
  const length = getLength(line);
  let output;
  if (length > 100) {
    output = Math.round((length / 1000) * 100) / 100 + ' ' + 'km';
  } else {
    output = Math.round(length * 100) / 100 + ' ' + 'm';
  }
  return output;
};

export { createInteraction, createDraw, removeDraw, removeOtherDraw }
