<template>
  <div id="app">
      <UserDirectory />
  </div>
</template>

<script>
import UserDirectory from './components/UserDirectory.vue';

export default {
  name: 'App',
  components: {
    UserDirectory,
  },  
};
</script>

<style scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
