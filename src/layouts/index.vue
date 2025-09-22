<template>
<div class="container">
  <!-- <LayoutHeader/> -->

  <el-row :gutter="0">
    <el-col :span="4" style="border-right:1px solid #eee">
      <LayoutMenu/>
    </el-col>
    <el-col :span="20" style="padding: '0 20px'">

    <router-view v-slot="{ Component }">
        <component :is="Component" />
    </router-view>

    </el-col>
  </el-row>
</div>

</template>
<script setup lang="ts">
import LayoutHeader from '@/layouts/header/index.vue'
import LayoutMenu from '@/layouts/menu/index.vue'
import {defineComponent} from 'vue'
defineComponent({
  name:'LayoutIndex'
})
</script>

<style lang="less" scoped>
// @import "@/styles/layout.scss";
// @import "@/styles/variables.scss";
.container{
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
}
</style>
