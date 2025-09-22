<template>
  <el-menu>
    <template v-for="(item,index) in menuList" :key="item.path">
      <el-menu-item v-if="!item.children" :index="index.toString()"  @click=" router.go(item.path)">
       {{ item.name }}
      </el-menu-item>
      <el-sub-menu v-else :index="index.toString()">
          <template #title>
            <el-icon :value="item.meta.icon"/>
            <span> {{item.name}}</span>
          </template>
          <!-- <el-menu-item-group :title="item.name" v-for="(child,ind) in item.children" :key="child.path"> -->
            <el-menu-item :title="item.name" v-for="(child,ind) in item.children" :key="child.path" :index="index+'-'+ind" @click=" router.push(child.path)">{{child.name}}</el-menu-item>
          <!-- </el-menu-item-group> -->
      </el-sub-menu>
    </template>

  </el-menu>
</template>
<script setup lang="ts">
import {ref,onMounted,defineOptions} from 'vue'
import {useRouter} from 'vue-router'
defineOptions({
  name:'LayoutMenu'
})
const router = useRouter()
const menuList=ref()
onMounted(()=>{

  menuList.value=router.getRoutes().filter(item=>!item.meta?.isHidden&&item.meta?.isFinite)
})
const routerGo=(item)=>{

}

</script>


