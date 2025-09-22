<template>
  <div>
    <h3>地图图层控制面板</h3>
    <button @click="()=>!isAddTileLayer?pushTileLayer():removeLayer('tileLayer1')">{{isAddTileLayer?'移除瓦片地图':'添加瓦片地图'}}
    </button>
    <el-row :gutter="20" >
      <el-col :span="8">

        <div class="grid-content bg-purple "  @click="drawInteraction(DrawType.Point)">
          <span class="iconfont">&#xe769;</span>
        </div>
        <div class="grid-content bg-purple">
            标点
        </div>
      </el-col>
      <el-col :span="8" @click="drawInteraction(DrawType.LineString)">
        <div class="grid-content bg-purple " >
          <span class="iconfont">&#xe636;</span>
        </div>
        <div class="grid-content bg-purple">
            画线
        </div>
      </el-col>
     <el-col :span="8">
        <div class="grid-content bg-purple " @click="drawInteraction(DrawType.Polygon)">
          <span class="iconfont">&#xec1e;</span>
        </div>
        <div class="grid-content bg-purple">
            画面
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits, defineExpose, ref, onMounted ,watchEffect} from 'vue'
import {addTileLayer } from '@/gisCommon/ol/layer';
import { createInteraction,createDraw,removeOtherDraw } from '@/gisCommon/ol/interaction';
import type { View,Map } from 'ol';
import {DrawType} from '@/gisCommon/ol/type';
import { Vector as VectorSource } from 'ol/source'
import { Vector as VectorLayer } from 'ol/layer'
// 定义 props（可根据需要补充类型）
const props = defineProps<{
  map: Map
  view?: View
}>()



const isAddTileLayer = ref(false)
const isAddVectorLayer = ref(false)
let source:any=ref( )
onMounted(() => {
 source= new VectorSource({ wrapX: false })
})
const stopWatchMap= watchEffect(() => {
  if (props.map) {
    const vector = new VectorLayer({
      source: source,
      zIndex: 100,
    });
  props.map.addLayer(vector);
  stopWatchMap() // 停止监听
  }
})


const tileSrc="https://{a-c}.tile.thunderforest.com/cycle/{z}/{x}/{y}.png?apikey=a5dd6a2f1c934394bce6b0fb077203eb"

const drawInteraction=(type:DrawType) =>{
  removeOtherDraw(props.map,type)
  createDraw(props.map,type,source)
}

const pushTileLayer = (id:string='tileLayer1') => {
  addTileLayer(props.map, tileSrc, 11,{id:'tileLayer1'});
  isAddTileLayer.value = true;
};

const removeLayer = (id:string="",layerType:string="tile") => {
  const layer = props.map.getLayers()
  layer.forEach((layer) => {
    if (layer.get('id') === id) {
     props.map.removeLayer(layer);
    }
  });
   layerType==='tile'? isAddTileLayer.value = false:isAddVectorLayer.value = false;
};


// 定义 emits
const emit = defineEmits<{
  (e: 'clicked'): void
}>()

// 组件方法
function handleClick() {
  emit('clicked')
}


// 需要暴露给父组件的属性或方法
defineExpose({
  handleClick
})
</script>

<style scoped>
/* 样式内容 */
</style>
