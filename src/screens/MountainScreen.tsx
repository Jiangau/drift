import {Text, StyleSheet, View, Pressable, Image, useWindowDimensions} from 'react-native';
import {useState} from 'react';
import AppText from '../../src/components/AppText';


const phaseLabels = { 
    choose: 'pick a cup for \n the mountain', 
    ritual: 'on the mountain...',
}

export default function MountainScreen({onBack}: {onBack:()=>void}){
    const [phase, setPhase] = useState<'choose'|'ritual'>('choose');
    const drinks = {
        'jasmine tea':'floral, fragrant, and classic on a quiet ledge', 
        'coffee': 'warm, familiar, and grounding sip by sip', 
        'matcha': 'earthy, smooth, and quietly energizing',
        'cocoa': 'rich, velvety, and soothing warm blanket',
        'chamomile tea': 'warm, gentle, and naturally calming', 
        'brew my own' : 'make your own warm drink before settling in',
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
        <AppText style={mountain.description}> {selectDrink ? drinks[selectDrink as keyof typeof drinks] : 'tap a cup to see its note'}  </AppText>

        <Pressable style={mountain.collectButton} onPress={() => {setPhase(ritual)}}>
            <AppText style={mountain.collectText}> walk up to the ledge </AppText>
        </Pressable>
    </View>
    )
}

/*
1. Close the Opening Tag First: Put > right after style={mountain.description} (<AppText style={mountain.description}>).
2. Place Children Between the Tags: Move {selectDrink ? drinks[selectDrink as keyof typeof drinks] : 'tap a cup to see its note'} after that > and before </AppText> (React Writing Markup with JSX Docs).

*/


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
        fontSize: 14,
        color: '#595959',
        width: 170,
        textAlign: 'center',
        position: 'absolute',
        marginTop: 470
    },
    collectButton: {
        width: 248,
        height: 46,
        backgroundColor: 'black',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        marginTop: 650,
        position: 'absolute'

    },
    collectText :{

        color: 'white',
    }
});