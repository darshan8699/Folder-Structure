import { TinyEmitter } from 'tiny-emitter'
import { IS_AUTHENTICATED, readString, storeString } from '../storage/Storage'


export const GlobalState: {
    isAuthenticated: boolean

} = {
    isAuthenticated: false,

}

export const emitter = new TinyEmitter()

// Restore from Persisted Storgae
export const initializationComplete = (async () => {

    GlobalState.isAuthenticated = (await readString(IS_AUTHENTICATED)) === 'true'

})()

export async function setIsAuthenticated(value: boolean, persist: boolean = true) {
    GlobalState.isAuthenticated = value
    if (persist) {
        await storeString(IS_AUTHENTICATED, value.toString())
    }
    emitter.emit('is-authenticated', value)
}


