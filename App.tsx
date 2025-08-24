import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import PushNotification from 'react-native-push-notification';
import { useEffect } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  useEffect(() => {
    // Ask notification permission
    if (Platform.OS === 'ios') {
      // iOS request
      PushNotification.requestPermissions().then(res => {
        console.log('iOS Permission:', res);
      });
    } else if (Platform.OS === 'android' && Platform.Version >= 33) {
      // Android 13+ request
      PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      ).then(result => {
        console.log('Android Permission:', result);
      });
    }

    // Create channel
    PushNotification.createChannel(
      {
        channelId: 'bhakti',
        channelName: 'Bhakti Alert Channel',
      },
      created => console.log(`Channel created: ${created}`),
    );

    // Show local notification after permission
    PushNotification.localNotification({
      channelId: 'bhakti',
      title: '🙏 Bhakti',
      message: 'Hello world, I am working!',
      playSound: true,
      soundName: 'default',
      importance: 'max',
      vibrate: true,
    });
  }, []);

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
