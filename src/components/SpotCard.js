import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { MapPin } from 'lucide-react-native';

const SpotCard = ({ item, onPress, vibeColor }) => {
  const cardColor = vibeColor || '#6366F1';

  const openGoogleMaps = () => {
    const encodedPlace = encodeURIComponent(item.name);
    const mapsUrl = `https://www.google.com/maps/search/${encodedPlace}/`;
    
    Linking.openURL(mapsUrl).catch(err => {
      console.error('Error opening Google Maps:', err);
      Linking.openURL(`geo:0,0?q=${encodedPlace}`);
    });
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.95} 
      onPress={openGoogleMaps}
    >
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: item.image }} 
          style={styles.cardImage} 
          resizeMode="cover"
        />
        <View style={[styles.matchBadge, { backgroundColor: `${cardColor}30` }]}>
          <Text style={[styles.matchText, { color: cardColor }]}>{item.match} Match</Text>
        </View>
        
        {/* Location Tag */}
        <View style={[styles.locationTag, { backgroundColor: cardColor }]}>
          <MapPin size={14} color="white" />
          <Text style={styles.locationText}>View on Maps</Text>
        </View>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardDesc}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  imageContainer: {
    height: 180,
    width: '100%',
    position: 'relative',
    backgroundColor: '#E5E7EB',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E5E7EB',
  },
  matchBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  matchText: {
    fontSize: 12,
    fontWeight: '700',
  },
  locationTag: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 14,
    color: '#6B7280',
  },
});

export default SpotCard;