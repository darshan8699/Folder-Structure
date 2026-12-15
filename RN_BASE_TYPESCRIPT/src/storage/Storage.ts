import AsyncStorage from '@react-native-async-storage/async-storage'
export const IS_AUTHENTICATED = '@IS_AUTHENTICATED'

export async function storeString(key: string, value: string) {
    await AsyncStorage.setItem(key, value)
}

export async function readString(key: string) {
    return AsyncStorage.getItem(key)
}

export async function deleteString(key: string) {
    return AsyncStorage.removeItem(key)
}
