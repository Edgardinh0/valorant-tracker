import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getMatchlist, getPlayerInfo } from '@/api/api'

export const usePlayerStore = defineStore('player', () => {
  const player = ref()
  const playerCardSmall = ref()
  const playerMatchlist = ref()
  
  async function searchPlayer (nameTag: string) {
    const data = await getPlayerInfo(nameTag)
    player.value = data
    console.log(player.value)
    playerCardSmall.value = player.value.data.card.small
    getPlayerMatchList(nameTag) 
  }


  async function getPlayerMatchList (nameTag: string) {
    const data = await getMatchlist(nameTag, player.value.data.region)
    playerMatchlist.value = data
    console.log(playerMatchlist.value)
  }
  return { player, playerCardSmall, playerMatchlist, searchPlayer}
})
