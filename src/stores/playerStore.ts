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
    console.log(player.value.data.region)
    playerCardSmall.value = player.value.data.card.small
    await getPlayerMatchList(nameTag, player.value.data.region) 
  }


  async function getPlayerMatchList (nameTag: string, region: string) {
    const data = await getMatchlist(nameTag, region)
    playerMatchlist.value = data
    console.log(playerMatchlist.value)
  }
  return { player, playerCardSmall, playerMatchlist, searchPlayer}
})
