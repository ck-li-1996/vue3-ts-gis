<template>
<el-row>
  <el-col :span="4">
    <div class="logo">
      <img alt="Vue logo" src="@/assets/logo.svg" width="125" height="125" />
    </div>
  </el-col>
  <el-col :offset='6' :span="14">
    <el-row class="wrapper">
      <el-col :span='5'>{{time}}</el-col>
      <el-col :offset='1' :span='18'/>

    </el-row>
  </el-col>
</el-row>

</template>
<script setup lang="ts">
import {defineComponent,ref,onmount} from 'vue'
import useTime from '@/hooks/useTime'
import {useRouter} from 'vue-router'
defineComponent({
  name:'LayoutHeader'
})
const {getTimeFormat}=useTime()
const time=ref(getTimeFormat())


</script>
