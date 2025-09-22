<template>
  <div>
    <div ref="cesiumContainer" class="cesium-container"></div>
    <panel :viewer="viewer" class="panel" ></panel>
  </div>

</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { initCesium ,destroyViewer} from '@g/cesiumUtils/initCesium'
import panel from './panel.vue';
const cesiumContainer = ref<HTMLDivElement | null>(null)
let viewer:any = null;
let measureTool:any = null;
onMounted( async()=> {
  viewer =await initCesium(cesiumContainer.value)
})
onUnmounted(()=>{
  destroyViewer()
})
  // 加载天地图
</script>

<style lang="less" scoped>
@import url('./cesium.less');
.cesium-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
}
.panel{
  position: fixed;
  top: calc( 50% - 150px);
  right: 0px;
  width: 300px;
  height: 300px;
  background: rgba(255,255,255,0.5);
  z-index: 999;
}


</style>
