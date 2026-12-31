<template>
  <LeafletMap />
</template>

<script setup>
import LeafletMap from './components/Main.vue'
</script>

<style>
 #app {
   display: flex;
   flex-direction: column;
   align-items: center;
   justify-content: center;
   width: 100%;
   height: 100%;
 }

 html {
   font-family: ui-sans-serif, system-ui, sans-serif;
   line-height: 1.5;
 }

 *, *::before, *::after {
   box-sizing: border-box;
 }

 html, body {
   width: 100%;
   height: 100%;
   margin: 0;
   padding: 0;
 }
</style>
