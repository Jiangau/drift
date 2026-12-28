import { View, Pressable, StyleSheet, Vibration, ImageBackground } from 'react-native';
import AppText, { DecoText } from '../components/AppText';
import Stamp from '../../assets/images/scallop-stamp.png';

const punchSet = {
  mind: {
    title: 'did one thing mindfully',
    description:
      'Whether it was sipping tea slowly, feeling the breeze, or taking one unhurried breath—you paused and truly noticed today.',
    topColor: '#F8F7F5',
    bottomColor: '#5563BC',
  },
  bound: {
    title: 'kept one boundary',
    description:
      'You honored your energy by stepping back, saying no, or taking space before reacting. Calm starts with clear boundaries.',
    topColor: '#FFF3E3' ,
    bottomColor: '#6294C5',
  },
  calm: {
    title: 'chose calm over heat',
    description:
      'Even when things felt tense, you took a quiet pause and let the heat pass. Every steady choice builds your strength.',
    topColor: '#FFF0B5',
    bottomColor: '#5C4734',
  },
};

export default function PunchCardScreen({cardId,count,onPunch,onBack,}: {cardId: 'mind' | 'bound' | 'calm';count: number;onPunch: () => void;onBack: () => void;}) {
    const current = punchSet[cardId];

    function vibratePunch() {
        Vibration.vibrate(1);
        onPunch();
    }

  return (
    <View style={styles.container}>
      <View style={[styles.topSection, { backgroundColor: current.topColor }]}>
        <Pressable style={styles.backButton} onPress={onBack}>
          <AppText style={styles.backText}>← back</AppText>
        </Pressable>

        <View style={styles.contentWrapper}>
          <DecoText style={styles.title}>{current.title}</DecoText>
          <AppText style={styles.description}>{current.description}</AppText>
        </View>
      </View>

      <View style={[styles.bottomSection, { backgroundColor: current.bottomColor }]}>
        <Pressable style={({ pressed }) => [pressed && { transform: [{ scale: 0.94 }], opacity: 0.9 },]}onPress={vibratePunch}>
          <ImageBackground source={Stamp} style={styles.punchStamp} resizeMode="contain">
            <DecoText style={styles.punchCount}>{count}/12</DecoText>
            <AppText style={styles.punchLabel}>tap to punch</AppText>
          </ImageBackground>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topSection: {
    flex: 3,
    paddingHorizontal: 36,
    paddingTop: 64,
    justifyContent: 'space-between',
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  backText: {
    fontSize: 15,
    color: '#6D6D6D',
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
  },
  title: {
    fontSize: 34,
    textAlign: 'center',
    color: '#160606',
    marginBottom: 16,
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    color: '#5A5A5A',
  },
  bottomSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  punchStamp: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  punchCount: {
    fontSize: 26,
    color: '#160606',
  },
  punchLabel: {
    fontSize: 11,
    color: '#6D6D6D',
    marginTop: 2,
  },
});
