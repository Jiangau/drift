import {Text, StyleSheet, View, Pressable, Image, useWindowDimensions} from 'react-native';
import {useState} from 'react';
import AppText from '../../src/components/AppText';
import GratitudeField from '../../assets/images/gratitude-field.jpg';

// Be sure to rename this to MindsetScreen later on

export default function GratitudeScreen({ onClose }: { onClose: () => void }){
    const mindsets = ['hopeful', 'optimistic', 'confident', 'energized', 'refreshed', 'motivated', 'at ease', 'grateful'];
    const [selectedMindset, setSelectedMindset] = useState<string | null>(null);
    const { width, height } = useWindowDimensions();
    
    return(
    <View style={gratitude.gratitude}>
        <AppText style={gratitude.title}> Pick a mindset {"\n"} for today </AppText>
        <View style={gratitude.container}>
            {
                mindsets.map((item) => (
                    <Pressable key={item} style={[gratitude.pill, {transform: [{rotate: (Math.random() * 14 - 7).toFixed(1) + 'deg'}]}]} onPress={() => setSelectedMindset(item)}>
                        <Image style={{ width: 40, height: 42 }} source={require('../../assets/images/garden-tokens.png') }/>
                        <AppText style={{fontSize: 16, marginTop: 3}}> {item} </AppText>
                    </Pressable>
                ))
            }

        </View>
        <Pressable style={gratitude.collectButton}onPress={onClose}>
            <AppText style={gratitude.collectText}> Collect Calm Drops </AppText>
        </Pressable>
    </View>);   
}

const gratitude = StyleSheet.create({
    gratitude: {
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
        position: 'absolute',
        flexDirection: 'row',
        flexWrap: 'wrap',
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
    collectButton: {
        width: 348,
        height: 46,
        backgroundColor: 'black',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        marginTop: 500

    },
    collectText :{

        color: 'white',
    }
});