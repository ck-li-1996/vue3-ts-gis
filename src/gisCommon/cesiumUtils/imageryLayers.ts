import Cesium from "@g/cesiumUtils"



const tiandituToken = import.meta.env.VITE_APP_TIANDITU_TOKEN

export const createTDTMapTileServer = (url: string, options?: object, styleCallback?: Function, creditText?: string) => {
  return new Cesium.WebMapTileServiceImageryProvider({
    url: url + tiandituToken,
    style: styleCallback && styleCallback instanceof Function ? styleCallback() : "default",
    format: "tiles",
    tileMatrixSetID: "w",
    subdomains: ["t0", "t1", "t2", "t3", "t4", "t5", "t6", "t7"], // 子域名
    maximumLevel: 18,
    credit: new Cesium.Credit(creditText),
    layer: "img",
    ...options
  });
};

