<template>
 <div>
  <button @click="deleteUser" title="Delete">Delete</button>
  <img :src="user.avatar" alt=""/>
  <h2>{{ user.name }}</h2>
  <p>{{ user.email }}</p>
 </div>
</template>

<script>
export default {
  name: 'UserCard',
  props: {
    user: {
      type: Object,
      required: true
    }
  },
  emits: ['delete'],
  methods: {
    deleteUser() {
      if (confirm('Are you sure you want to delete this user?')) {
        this.$emit('delete', this.user.id);
      }
    }
  }
}
</script>