import { registerRootComponent } from 'expo';

import { ResizeObserver } from '@juggle/resize-observer';

if(!global.ResizeObserver){
    global.ResizeObserver = ResizeObserver;
}

import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
