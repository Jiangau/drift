import AppText, {DecoText} from '../../src/components/AppText';
import {View, Pressable, StyleSheet} from 'react-native';
import {useState} from 'react';

const steps = [
    {
        count: 5,
        sense: 'see',
        title: '5 Things You',
        subtitle: 'Look around or picture a calm room. Tap each item as you spot it.',
        items: [
            'A source of light',
            'Something soft',
            'A straight edge or corner',
            'Something with color',
            'A shadow',
        ],
    },
    {
        count: 4,
        sense: 'feel',
        title: '4 Things You',
        subtitle: 'Notice physical contact and tap each check as you do it.',
        items: [
            'Press both feet flat onto the floor',
            'Rub your palms gently together',
            'Feel the texture of your clothe',
            'Touch a cool or solid surface nearby'
        ],
    },
    {
        count: 3,
        sense: 'hear',
        title: '3 Things You',
        subtitle: 'Now, focus on the sounds around you. Just notice what’s already there. \nHere are some examples:',
        items: [
            'Your breathing',
            'Rustling leaves',
            'A distant wind chime'
        ],
    },
    {
        count: 2,
        sense: 'smell',
        title: '2 Things You',
        subtitle: 'You may notice the scent of your soap, shampoo or fresh air outside. ',
        items: [
            'The cool air entering your nose',
            'A faint scent nearby (soap, fabric, or fresh air)'
        ],
    },
    {
        count: 1,
        sense: 'taste',
        title: '1 thing you',
        subtitle: 'Release any tension held in your jaw.',
        items: [
            'Unclench your jaw, swallow, and notice the neutral taste in your mouth',
            'Maybe it’s the lingering flavor of your toothpaste, a sip of tea or coffee or a mint you’ve been sucking on.',
        ],
    },
]

export default function GroundingScreen({ onBack, onFinish }: { onBack: () => void; onFinish: () => void }){
    const [sense, setSense] = useState< 0 | 1 | 2 | 3 | 4 >(0);
    const [pressedPill, setPressedPill] = useState<number[]>([]) // type, to store pill
    const currentStep = steps[sense];
    const angles = ['-4deg', '3deg', '-2deg', '5deg', '-3deg'];

    function checkedPill(index:number) { // function needs to declare the type, there are only three types: (number, string, boolean).
        setPressedPill([...pressedPill, index]); // ... is the unboxing guide
    }
    
    return (
        <View style={[grounding.grounding, { flex: 1 }]} >
            <AppText style={grounding.title}>{currentStep.title}  <DecoText style={{color:'#7CA9A2', fontSize: 36}}>{currentStep.sense}</DecoText></AppText>
            <AppText style={grounding.description}>{currentStep.subtitle}</AppText>
            <View style={grounding.container}>
                {
                    currentStep.items.map((item, index) => {
                        return(
                            <Pressable key={index} style={(pressedPill.includes(index)) ? (grounding.checkedPill):([grounding.pill, {transform: [{rotate: angles[index]}]}])} onPress={() => checkedPill(index)}>
                                <AppText>{item}</AppText>
                            </Pressable>
                        )
                    })
                }
            </View>

            <Pressable style={(pressedPill.length >= currentStep.count) ? (grounding.climbButoon):([grounding.climbButoon, { backgroundColor: '#CCCCCC' }])} onPress={()=> (pressedPill.length >= currentStep.count)?(sense < 4?(setSense(sense+1)):(onBack()), setPressedPill([])):(null)}>
                <AppText >continue</AppText>
            </Pressable>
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
        backgroundColor: '#63959F',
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

const grounding = StyleSheet.create({
    grounding: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F5F5F5',
    },
    title: {
        position: 'absolute',
        zIndex: 1,
        fontSize: 32,
        top: 175,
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
        width: 250,
        textAlign: 'center',
        position: 'absolute',
        marginTop: -400
    },
    climbButoon: {
        width: 248,
        height: 46,
        backgroundColor: '#ffffff',
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        marginTop: 650,
        position: 'absolute'

    },
    climbText :{
        color: 'white',
    },
    checkedPill: {
        backgroundColor: '#c4dbd8',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 999,
        gap: 8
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