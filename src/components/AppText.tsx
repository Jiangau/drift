import {Text, TextProps} from 'react-native';

export default function AppText(props: TextProps){
    return (<Text {...props} style={[{ fontFamily: 'PlusJakartaSans_400Regular' }, props.style]}/>);
}

export function DecoText(props: TextProps){
    return (<Text {...props} style={[{ fontFamily: 'Gaegu_400Regular' }, props.style]}/>);
}