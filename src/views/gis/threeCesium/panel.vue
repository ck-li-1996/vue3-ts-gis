<template>
  <div class="panel">
    <div v-for="(group, groupIndex) in actionGroups" :key="groupIndex" class="action-group">
      <div class="group-title">{{ group.title }}</div>
      <div class="group-actions">
        <button
          v-for="(action, actionIndex) in group.actions"
          :key="actionIndex"
          @click="action.handler"
          class="action-btn"
        >
          {{ action.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted ,defineProps} from 'vue';
import {drawPoint,drawLine, drawPolygon} from "@/gisCommon/cesiumUtils/draw";
import {ganerateRandomPoint} from "@/gisCommon/cesiumUtils/randomPoint";
import {loadGeoJson, loadGlbData,loadKmlData,loadTilesetData} from "@/gisCommon/cesiumUtils/loadDataSource";
 interface Action {
  label: string;
  handler: () => void;
}
 interface ActionGroup {
  title: string,
  actions: Action[],
}
const props = defineProps({
  viewer:{
    type: Object,
    required: true,
  },
});
const actionGroups= ref<ActionGroup[]|null>([
  {
    title: '操作',
    actions: [
      {
        label: '标点',
        handler: () => {
         drawPoint()
        },
      },
      {
        label: '距离线',
        handler: () => {
        drawLine()
        },
      },
      {
        label: '面积',
        handler: () => {
          drawPolygon()
        },
      },
      {
        label: '生成节点',
        handler: () => {
        ganerateRandomPoint()
        },
      },
      {
        label: '显示卫星轨道',
        handler: () => {
          console.log('操作2');
        },
      },
       {
        label: '扩散圈',
        handler: () => {
          console.log('操作2');
        },
      },
       {
        label: '加载GEOJSON',
        handler: () => {
          loadGeoJson()
        },
      },
       {
        label: '加载CZML',
        handler: () => {
        loadGlbData()
        },
      },
      {
        label: '加载KML',
        handler: () => {
        loadKmlData()
        },
      },
      {
        label: '加载Tileset',
        handler: () => {
         loadTilesetData()
        },
      },
      {
        label: '动态连线',
        handler: () => {
          console.log('操作2');
        },
      },
            {
        label: 'chart图表',
        handler: () => {
          console.log('操作2');
        },
      },
    ],
  },


]);

onMounted(() => {
  // 初始化逻辑
  console.log('Panel mounted');
});
</script>

<style lang="less" scoped>
.panel {
  padding: 16px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}
</style>
