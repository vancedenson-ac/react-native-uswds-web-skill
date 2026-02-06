import { Stack, useRouter } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { USATypography, USAGrid, USAButton } from '@/uswds';

export default function NotFoundScreen() {
  const router = useRouter();
  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <USAGrid paddingX={2} paddingY={4}>
        <USATypography variant="h3">This screen doesn&apos;t exist.</USATypography>
        <View style={styles.link}>
          <USAButton onPress={() => router.replace('/')}>Go to home</USAButton>
        </View>
      </USAGrid>
    </>
  );
}

const styles = StyleSheet.create({
  link: { marginTop: 16 },
});
