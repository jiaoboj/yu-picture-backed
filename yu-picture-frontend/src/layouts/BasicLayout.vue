<template>
  <div id="basicLayout">
    <a-layout style="height: 100vh">
      <a-layout-header class="header"><GlobalHeader></GlobalHeader></a-layout-header>
      <a-layout-content>
        <router-view class="content"></router-view>
      </a-layout-content>
      <a-layout-footer class="footer">
        <a href="https://www.codefather.cn" target="_blank"> 编程导航 by 程序员鱼皮 </a>
      </a-layout-footer>
    </a-layout>
  </div>
</template>

<script lang="ts" setup>
import GlobalHeader from '@/components/GlobalHeader.vue'
</script>
<style scoped>
#basicLayout .footer{
  background: #efefef;
  padding: 16px;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
}
#basicLayout .content {
  padding: 25px;
  background: linear-gradient(to right, #fefefe, #fff);
  margin-bottom: 30px;

}
#basicLayout .header {
  color: unset;
  background: white;
  margin-bottom: 16px;
  padding-inline: 20px;
}
</style>
