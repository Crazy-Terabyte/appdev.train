import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import SpotCard from '../components/SpotCard';

// Mock Data for the list
// In a real app, you would fetch this data from an API based on the 'vibe'
const spots = [
  {
    id: '1',
    name: 'Chamundi Hill Viewpoint',
    description: 'Iconic city view, popular.',
    match: '98%',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/640px-Mysore_Palace_Morning.jpg',
  },
  {
    id: '2',
    name: 'Kukkarahalli Lake',
    description: 'Serene, good for walks.',
    match: '85%',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kukkarahalli_Lake_Mysore.jpg/640px-Kukkarahalli_Lake_Mysore.jpg',
  },
  {
    id: '3',
    name: 'Lalitha Mahal Palace',
    description: 'Royal heritage tea spot.',
    match: '82%',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Lalitha_Mahal_Palace.jpg/640px-Lalitha_Mahal_Palace.jpg',
  },
];

const RecommendationsScreen = ({ navigation, route }) => {
  // Get the vibe parameter, default to 'Spots' if not found
  const { vibe } = route.params || { vibe: 'Spots' };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.backButton}>
          <ChevronLeft size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Top {vibe}</Text>
        <View style={{ width: 24 }} /> {/* Spacer to center the title */}
      </View>

      {/* List of Spots */}
      <FlatList
        data={spots}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SpotCard 
            item={item} 
            onPress={() => console.log('Clicked', item.name)} 
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB', // Light gray background
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  listContent: {
    padding: 20,
  },
});

export default RecommendationsScreen;