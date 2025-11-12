import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import CategorySlider from './CategorySlider';
import { mockCategories } from './mockData';

const App: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <CategorySlider categories={mockCategories} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    flex: 1,
  },
});

export default App;

