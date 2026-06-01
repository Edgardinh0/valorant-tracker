<script setup lang="ts">
import SearchBar from '@/components/SearchBar.vue';
import { usePlayerStore } from '@/stores/playerStore';
import { storeToRefs } from 'pinia';

const playerStore = usePlayerStore()
const {player, playerCardSmall} = storeToRefs(playerStore)

</script>

<template>
    <SearchBar></SearchBar>
    
</template>

<style lang="css" scoped></style>