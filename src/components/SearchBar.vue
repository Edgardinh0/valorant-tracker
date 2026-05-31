<script setup lang="ts">
import { getPlayerInfo } from '@/api/api';
import { usePlayerStore } from '@/stores/playerStore';
import { ref } from 'vue';

const playerStore = usePlayerStore()
const {searchPlayer} = playerStore

const nameTag = ref('')
    
const onSubmit = () => {
    console.log(nameTag.value)
    searchPlayer(nameTag.value)
    nameTag.value = ''
}
</script>

<template>
    <form @submit.prevent="onSubmit">
        <input type="text" v-model="nameTag" placeholder="Input players valorant id">
        <button type="submit">Search</button>
    </form>
</template>

<style lang="css" scoped></style>