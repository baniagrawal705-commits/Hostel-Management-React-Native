import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// This small startup shell will be replaced by the splash and login flow in Phase 2.
export default function Index() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <ActivityIndicator color="#0B2E59" size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    flex: 1,
    justifyContent: 'center',
  },
});
