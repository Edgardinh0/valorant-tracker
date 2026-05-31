import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getPlayerInfo } from '@/api/api'

export const usePlayerStore = defineStore('player', () => {
  const player = ref()
  
  async function searchPlayer (nameTag: string) {
    const data = await getPlayerInfo(nameTag)
    player.value = data
  }

  return { player, searchPlayer }
})
