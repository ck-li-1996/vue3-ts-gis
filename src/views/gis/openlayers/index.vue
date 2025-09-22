<template>
  <div id="fullscreen">
    <!-- OpenLayers map will be rendered here -->
    <div id="map" ></div>
    <panel  v-show="showPanel" @updateShowPanel="updateShowPanel" class="panel" :map="map" >
    </panel>
  </div>
</template>

<script setup lang="ts">
import { createMap,   } from '@/gisCommon/ol/map';
import {createView } from '@/gisCommon/ol/view'

import {Map, View} from 'ol';
import { createTileLayer, createVectorLayer, OMSSource, XYZSource, VectorSourceCustom ,addTileLayer,addVectorLayer } from '@/gisCommon/ol/layer';
import { createControl } from '@/gisCommon/ol/control';
import { FullScreen } from 'ol/control';
import { onMounted, ref ,onUnmounted} from 'vue';
import panel from '@/views/gis/openlayers/component/panel.vue';
let map=ref<Map|null>() ;
let view: View;
// defineOptions({
//   name: 'openlayerMap',
// })
const showPanel=ref(true)
const updateShowPanel=()=>{
  showPanel.value=!showPanel.value
}
onMounted(() => {
  view = createView();
  const fullscreen=new FullScreen(  {source: 'fullscreen'},);
  const control = createControl([fullscreen]);
  const layers = [
    createTileLayer(OMSSource(),10),
    // createVectorLayer(
    //   'geojson',
    //   gooleSrc
    // ),
  ];
   map.value = createMap(
    view,
    layers,
    { controls: control }
  );
});
onUnmounted(() => {
  if (map.value) {
    map.value.dispose();
    map.value.getInteractions().clear();
    map.value.getOverlays().clear();
    map.value.setView(null);
    map.value.setTarget('');
    map.value = null;
    if(document.getElementById('map')){
      document.getElementById('map')!.innerHTML=''
    }
  }
});

</script>

<style lang="less" scoped>
#fullscreen {
  width: 100%;
  height: 100vh;
  position: relative;
  display: flex;
  #map {
    border: 1px solid #ccc;
    flex: 1;
    // width: calc(100% - 200px);
    height: 100%;
  }
  .panel{
    width: 200px;
    background-color: #fff;

  }
}

</style>
