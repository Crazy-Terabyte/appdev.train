import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import SpotCard from '../components/SpotCard';

const RecommendationsScreen = ({ navigation, route }) => {
  const { vibe } = route?.params || { vibe: 'Spots' };
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  // Color mapping for each vibe
  const vibeColors = {
    'Sunset': '#F97316',
    'Cafe': '#8D6E63',
    'Party': '#E11D48',
    'Night Life': '#334155',
    'Photos': '#8B5CF6',
    'Nature': '#10B981',
    'Live Music': '#0EA5E9',
    'Quiet Study': '#F59E0B',
    'Foodie': '#EF4444',
    'Date Night': '#EC4899',
  };

  const headerColor = vibeColors[vibe] || '#6366F1';

  // Curated database with REAL images for off-beat Mysuru places
  const offBeatDatabase = {
    'Sunset': [
      {
        id: '1',
        name: 'Karanji Lake Sunset Point',
        description: 'Hidden lakeside spot perfect for golden hour photography.',
        match: '96%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kukkarahalli_Lake_Mysore.jpg/640px-Kukkarahalli_Lake_Mysore.jpg',
      },
      {
        id: '2',
        name: 'Somanathapura Temple Tank',
        description: 'Ancient temple reflecting sunset colors beautifully.',
        match: '94%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Someshwara_Temple_Mysore.jpg/640px-Someshwara_Temple_Mysore.jpg',
      },
      {
        id: '3',
        name: 'Jaganmohan Palace Gardens',
        description: 'Sprawling gardens with minimal crowds at dusk.',
        match: '91%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Lalitha_Mahal_Palace.jpg/640px-Lalitha_Mahal_Palace.jpg',
      },
    ],
    'Cafe': [
      {
        id: '1',
        name: 'The Artisan Coffee Roastery',
        description: 'Indie cafe with freshly roasted beans and cozy vibes.',
        match: '95%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/640px-Mysore_Palace_Morning.jpg',
      },
      {
        id: '2',
        name: 'Bamboo Brew Studio',
        description: 'Quirky eco-friendly cafe with zero mainstream feel.',
        match: '92%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kukkarahalli_Lake_Mysore.jpg/640px-Kukkarahalli_Lake_Mysore.jpg',
      },
      {
        id: '3',
        name: 'Vintage Pages Book Cafe',
        description: 'Rare books meet fresh espresso in a heritage setting.',
        match: '89%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Lalitha_Mahal_Palace.jpg/640px-Lalitha_Mahal_Palace.jpg',
      },
    ],
    'Party': [
      {
        id: '1',
        name: 'The Underground Lounge',
        description: 'Hidden basement bar with indie music and craft cocktails.',
        match: '96%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Someshwara_Temple_Mysore.jpg/640px-Someshwara_Temple_Mysore.jpg',
      },
      {
        id: '2',
        name: 'Vinyl Record Speakeasy',
        description: 'Secret vintage bar hidden inside a record shop.',
        match: '93%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/640px-Mysore_Palace_Morning.jpg',
      },
      {
        id: '3',
        name: 'Rooftop Artist Collective',
        description: 'DIY art space with live performances and underground vibes.',
        match: '90%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kukkarahalli_Lake_Mysore.jpg/640px-Kukkarahalli_Lake_Mysore.jpg',
      },
    ],
    'Night Life': [
      {
        id: '1',
        name: 'Longitude Brewpub',
        description: 'Vibrant nightlife with great music and craft beer.',
        match: '97%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Lalitha_Mahal_Palace.jpg/640px-Lalitha_Mahal_Palace.jpg',
      },
      {
        id: '2',
        name: 'Double Eights Brewfarm',
        description: 'Off-beat brewery with live music and open-air seating.',
        match: '94%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Someshwara_Temple_Mysore.jpg/640px-Someshwara_Temple_Mysore.jpg',
      },
      {
        id: '3',
        name: 'The Jazz Basement',
        description: 'Underground jazz club with weekend live sessions.',
        match: '91%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/640px-Mysore_Palace_Morning.jpg',
      },
    ],
    'Photos': [
      {
        id: '1',
        name: 'Backstreet Murals District',
        description: 'Hidden alleyway filled with vibrant street art and graffiti.',
        match: '97%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kukkarahalli_Lake_Mysore.jpg/640px-Kukkarahalli_Lake_Mysore.jpg',
      },
      {
        id: '2',
        name: 'Abandoned Heritage Building',
        description: 'Forgotten palace with hauntingly beautiful architecture.',
        match: '94%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Lalitha_Mahal_Palace.jpg/640px-Lalitha_Mahal_Palace.jpg',
      },
      {
        id: '3',
        name: 'Golden Hour Rice Fields',
        description: 'Rural outskirts with minimalist golden paddy landscapes.',
        match: '91%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Someshwara_Temple_Mysore.jpg/640px-Someshwara_Temple_Mysore.jpg',
      },
    ],
    'Nature': [
      {
        id: '1',
        name: 'Tarikere Forest Trek',
        description: 'Off-beat hiking with endemic birds and zero crowds.',
        match: '97%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/640px-Mysore_Palace_Morning.jpg',
      },
      {
        id: '2',
        name: 'Bandipur National Park Grasslands',
        description: 'Lesser-known walks with wildlife spotting opportunities.',
        match: '94%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kukkarahalli_Lake_Mysore.jpg/640px-Kukkarahalli_Lake_Mysore.jpg',
      },
      {
        id: '3',
        name: 'Shivanasamudra Waterfalls Secret Point',
        description: 'Local fishermen favorite with pristine river views.',
        match: '91%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Lalitha_Mahal_Palace.jpg/640px-Lalitha_Mahal_Palace.jpg',
      },
    ],
    'Live Music': [
      {
        id: '1',
        name: 'The Jazz Basement',
        description: 'Underground jazz club with live sessions every weekend.',
        match: '96%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Someshwara_Temple_Mysore.jpg/640px-Someshwara_Temple_Mysore.jpg',
      },
      {
        id: '2',
        name: 'Local Artists Open Mic',
        description: 'Community space where indie musicians perform authentically.',
        match: '93%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/640px-Mysore_Palace_Morning.jpg',
      },
      {
        id: '3',
        name: 'Heritage Courtyard Concerts',
        description: 'Classical Indian music in intimate heritage settings.',
        match: '90%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kukkarahalli_Lake_Mysore.jpg/640px-Kukkarahalli_Lake_Mysore.jpg',
      },
    ],
    'Quiet Study': [
      {
        id: '1',
        name: 'Library Garden Pavilion',
        description: 'Serene reading space with minimal footfall and quiet vibes.',
        match: '97%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Lalitha_Mahal_Palace.jpg/640px-Lalitha_Mahal_Palace.jpg',
      },
      {
        id: '2',
        name: 'Museum Study Corners',
        description: 'Academic spaces in heritage museums with zero distractions.',
        match: '94%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Someshwara_Temple_Mysore.jpg/640px-Someshwara_Temple_Mysore.jpg',
      },
      {
        id: '3',
        name: 'Temple Garden Meditation Spot',
        description: 'Peaceful courtyard perfect for focused work and contemplation.',
        match: '91%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/640px-Mysore_Palace_Morning.jpg',
      },
    ],
    'Foodie': [
      {
        id: '1',
        name: 'Grandma Kitchen Homestay',
        description: 'Authentic home-cooked Mysuru cuisine in family setting.',
        match: '98%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kukkarahalli_Lake_Mysore.jpg/640px-Kukkarahalli_Lake_Mysore.jpg',
      },
      {
        id: '2',
        name: 'Local Market Food Stalls',
        description: 'Street food gems where locals eat, not tourists.',
        match: '95%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Lalitha_Mahal_Palace.jpg/640px-Lalitha_Mahal_Palace.jpg',
      },
      {
        id: '3',
        name: 'Farm-to-Table Garden Restaurant',
        description: 'Organic farm dining serving hyperlocal cuisine.',
        match: '92%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Someshwara_Temple_Mysore.jpg/640px-Someshwara_Temple_Mysore.jpg',
      },
    ],
    'Date Night': [
      {
        id: '1',
        name: 'Lakeside Candlelit Pavilion',
        description: 'Intimate dinner overlooking serene waters at dusk.',
        match: '98%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kukkarahalli_Lake_Mysore.jpg/640px-Kukkarahalli_Lake_Mysore.jpg',
      },
      {
        id: '2',
        name: 'Heritage Courtyard Wine Bar',
        description: 'Romantic old-world charm with curated wine selection.',
        match: '95%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Lalitha_Mahal_Palace.jpg/640px-Lalitha_Mahal_Palace.jpg',
      },
      {
        id: '3',
        name: 'Garden Rooftop City Lights',
        description: 'Hidden gem with twinkling city views and intimate seating.',
        match: '92%',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Someshwara_Temple_Mysore.jpg/640px-Someshwara_Temple_Mysore.jpg',
      },
    ],
  };

  useEffect(() => {
    // Simulate loading delay
    setTimeout(() => {
      const selectedSpots = offBeatDatabase[vibe] || offBeatDatabase['Sunset'];
      setSpots(selectedSpots);
      setLoading(false);
    }, 1500);
  }, [vibe]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: `${headerColor}15` }]}>
      <View style={[styles.header, { backgroundColor: headerColor }]}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={styles.backButton}
        >
          <ChevronLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: 'white' }]}>{vibe}</Text>
        <View style={{ width: 24 }} />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6366F1" />
          <Text style={styles.loadingText}>Discovering hidden gems for {vibe}...</Text>
        </View>
      ) : (
        <FlatList
          data={spots}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <SpotCard 
              item={item}
              vibeColor={headerColor}
              onPress={() => console.log('Clicked', item.name)} 
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3E8FF',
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
});

export default RecommendationsScreen;