import {Text, StyleSheet, View, Pressable, Image, useWindowDimensions} from 'react-native';
import {useState} from 'react';
import AppText from '../../src/components/AppText';


const phaseLabels = { 
    choose: 'pick a cup for \n the mountain', 
    ritual: '',
}

export default function MountainScreen({onBack}: {onBack:()=>void}){
    const [phase, setPhase] = useState<'choose'|'ritual'>('choose');
    const drinks = {
        'jasmine tea':'floral, fragrant, and classic for a peaceful mountain ledge', 
        'coffee': 'warm, familiar, and grounding one sip at a time', 
        'warm water': 'simple, grounding, and zero-fuss', 
        'chamomile tea': 'warm, gentle, and naturally calming', 
        'matcha': 'earthy, smooth, and quietly energizing',
        'mint tea': 'crisp, cooling, and refreshing when your head feels hot',
    };
    const [selectDrink, setSelectDrink] = useState<string | null>(null);

    return(
    <View style={mountain.mountain}>

        <AppText style={mountain.title}> {phaseLabels[phase]} </AppText>
        <View style={mountain.container}>
            {
                Object.entries(drinks).map(([name, description]) => (
                    <Pressable key={name} style={[mountain.pill, {transform: [{rotate: (Math.random() * 14 - 7).toFixed(1) + 'deg'}]}]} onPress={() => setSelectDrink(name)}>
                        <AppText style={{fontSize: 16, marginTop: 3}}> {name} </AppText>
                    </Pressable>
                ))
        }
        </View>
        <AppText style={mountain.description} {selectDrink ? drinks[selectDrink as keyof typeof drinks] : 'tap a cup to see its note'}>  </AppText>
    </View>)
}


const mountain = StyleSheet.create({
    mountain: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F5F5F5',
    },
    title: {
        position: 'absolute',
        zIndex: 1,
        fontSize: 32,
        top: 135,
        color: '#12272B',
        textAlign: 'center'
    },
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
        gap: 14
    },
    pill: {
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 999,
        gap: 8
    },
    description: {

    }
});