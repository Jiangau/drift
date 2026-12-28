import {Text, StyleSheet, View, Pressable, Image, useWindowDimensions} from 'react-native';
import {useState} from 'react';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import AppText from '../../src/components/AppText';
import DoDrink from '../../assets/images/do-drink.png';

const phaseLabels = { 
    'choose': 'pick a cup for \n the mountain', 
    'ritual': 'on the mountain...',
}

const virtualLines = [
    'settle onto the ledge with your cup', 
    'take a deep breath', 
    'imagine the gentle warmth rising into your hands', 
    'be grateful for this moment', 
    'appreciate that you are you in this present', 
    'take one slow and long sip', 
    'imagine the warmth of the drink',
    'imagine its flavour',
    'no need to rush', 
    'i am present',
    'i am here',
    'let your thoughts pass like clouds across the peak', 
    'love who you are and where you are now',
]

const ownDrinkLines = [
    'pause and notice the leaves, grounds, or cup in front of you',
    'take your time—warm it or mix your cup slowly',
    'gently pour the water, watching it fill the cup slowly',
    'notice the gentle sound and movement as everything comes together',
    'let it settle for a quiet moment—nothing else needs your attention right now',
    'wrap both hands around your cup and feel its temperature',
    'feel the warmth gather in your hands',
    'be grateful for this small pause you made for yourself',
    'take one slow and long sip',
    'feel the flavour, the warmth of the drink',
    'love who you are and where you are now'
]


export default function MountainScreen({onBack}: {onBack:()=>void}){
    const [phase, setPhase] = useState<'choose'|'ritual'>('choose');
    const [lineIndex, setLineIndex] = useState(0);

    const drinksInfo = {
        'jasmine tea':'floral, fragrant, and classic on a quiet ledge', 
        'coffee': 'warm, familiar, and grounding sip by sip', 
        'matcha': 'earthy, smooth, and quietly energizing',
        'cocoa': 'rich, velvety, and soothing warm blanket',
        'chamomile tea': 'warm, gentle, and naturally calming', 
        'brew my own' : 'make your own warm drink before settling in',
    };

    const drinksColour = {
        'jasmine tea':'#EDE8D1', 
        'coffee': '#85593E', 
        'matcha': '#688B4B',
        'cocoa': '#806257',
        'chamomile tea': '#E8D1A7',    
    };

    const [selectDrink, setSelectDrink] = useState<string | null>(null);
    const activeLines = selectDrink === 'brew my own' ? ownDrinkLines : virtualLines;
    const {width, height} = useWindowDimensions();

    return(
        <View style={mountain.mountain}>
            {phase === 'choose' ? ( <>
                {/* <======   SECTION 1: CHOOSE  ======> */}
                <AppText style={mountain.title}> {phaseLabels[phase]} </AppText>
                <View style={mountain.container}>
                    {
                        Object.entries(drinksInfo).map(([name, description]) => (
                            <Pressable key={name} style={[mountain.pill, {transform: [{rotate: (Math.random() * 14 - 7).toFixed(1) + 'deg'}]}]} onPress={() => setSelectDrink(name)}>
                                <AppText style={{fontSize: 16, marginTop: 3}}> {name} </AppText>
                            </Pressable>
                        ))
                }
                </View>
                <AppText style={mountain.description}> {selectDrink ? drinksInfo[selectDrink as keyof typeof drinksInfo] : 'tap a cup to see its note'}  </AppText>

                <Pressable style={mountain.climbButoon} onPress={() => {setPhase('ritual')}}>
                    <AppText style={mountain.climbText}> walk up to the ledge </AppText>
                </Pressable> 
            </>) : ( <>
                {/* <======   SECTION 2: RITUAL  ======> */}
                <View style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(18, 39, 43, 0.35)' }]} pointerEvents="none" />
                <Image source={DoDrink} style={{width: 200, height: 150, position: 'absolute', marginTop: 325, transform: [{rotate: (Math.random() * 25 - 0).toFixed(1) + 'deg'}]}}/>
                
                <Animated.View key={lineIndex} entering={FadeIn.duration(500)} exiting={FadeOut.duration(350)}>
                    <AppText style={ritual.text}>{activeLines[lineIndex]}</AppText>
                </Animated.View>

                <Pressable style={ritual.climbButoon} onPress={() => {
                    if (lineIndex < activeLines.length - 1){
                        setLineIndex(lineIndex+1)
                    } else {
                        onBack()
                    }
                }}>
                    <AppText style={ritual.climbText}> {lineIndex < activeLines.length - 1 ? 'next' : 'return down the mountain'} </AppText>
                </Pressable> 



            </>
            )}
        </View>
    )
}

const ritual = StyleSheet.create({
    text: {
        textAlign: 'center',
        width: 150,
        fontSize: 16
    }, 
    climbButoon: {
        width: 248,
        height: 46,
        backgroundColor: 'black',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        marginTop: 650,
        position: 'absolute'

    },
    climbText :{
        color: 'white',
    }

})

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
    climbButoon: {
        width: 248,
        height: 46,
        backgroundColor: 'black',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        marginTop: 650,
        position: 'absolute'

    },
    climbText :{
        color: 'white',
    }
});

const drink = StyleSheet.create({
    cup: {
        width: 562,
        height: 416,
        borderRadius: 208,
        backgroundColor: '#FFFFFF',
    },
    innerCup: {
        width: 369,
        height: 155,
        borderRadius: 208,
        backgroundColor: '#D9D9D9',
    }

});