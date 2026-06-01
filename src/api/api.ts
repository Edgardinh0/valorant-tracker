const API_KEY = "HDEV-61eb7dfe-71f1-4f72-bfc7-0af13c251079"

export async function getPlayerInfo(nametag: string) {
    const name: string | undefined = nametag.split('#')[0]
    const tag: string | undefined = nametag.split('#')[1]
    
    if (name && tag) {
        try {
            const response = await fetch(`https://api.henrikdev.xyz/valorant/v1/account/${name}/${tag}?api_key=${API_KEY}`, {
                method: 'GET'
            })

            if (!response.ok) {
                throw new Error('daaaaaaaaaaaaaaamn')
            }

            const result = await response.json()
            return result
        } catch(error) {
            console.error(error)
        }
    }
}

export async function getMatchlist(nametag: string, region: string) {
    const name: string | undefined = nametag.split('#')[0]
    const tag: string | undefined = nametag.split('#')[1]
    
    if (name && tag) {
        try {
            const response = await fetch(`https://api.henrikdev.xyz/valorant/v3/matches/${region}/${name}/${tag}?api_key=${API_KEY}`, {
                method: 'GET'
            })  

            if (!response.ok) {
                throw new Error('daaaaaaaaaaaaaaamn')
            }

            const result = await response.json()
            return result
        } catch(error) {
            console.error(error)
        }
    }
}