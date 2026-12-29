import AsyncStorage from '@react-native-async-storage/async-storage';


export const keys={
    username: '@drift/username',
    tokens: '@drift/garden-tokens',
    punches: '@drift/punches',
}

export const saveData = async (key:string, value:any) => { // key is the keys being store while value is the value acutal of that key that you want to store
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value)); // they only accept string for the second value. so use JSON.stringify
  } catch (e) {
    // saving error
  }
};

export const loadData = async (key:string,  fallback: any) => { // you are not writing anything to loadData so do not need a second arg name value, change it to fall back (the default value)
  try {
    const value = await AsyncStorage.getItem(key); // you are not writing anything to loadData so do not need a second arg name value
    if (value !== null) { // JSON.parse is use to convert string into real javascript value
      return JSON.parse(value);
    } else {
        return fallback;
    }
  } catch (e) {
    return fallback;
  }
};


// try{} catche(e){} only works when there's an error. so ensure the handline of value === null too