import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { 
  Sun, Coffee, PartyPopper, Moon, Camera, Trees, 
  Music, BookOpen, Utensils, Heart 
} from 'lucide-react-native';

const vibes = [
  { id: 1, title: 'Sunset', iconName: 'Sun', color: '#F97316' },
  { id: 2, title: 'Cafe', iconName: 'Coffee', color: '#8D6E63' },
  { id: 3, title: 'Party', iconName: 'PartyPopper', color: '#E11D48' },
  { id: 4, title: 'Night Life', iconName: 'Moon', color: '#334155' },
  { id: 5, title: 'Photos', iconName: 'Camera', color: '#8B5CF6' },
  { id: 6, title: 'Nature', iconName: 'Trees', color: '#10B981' },
  { id: 7, title: 'Live Music', iconName: 'Music', color: '#0EA5E9' },
  { id: 8, title: 'Quiet Study', iconName: 'BookOpen', color: '#F59E0B' },
  { id: 9, title: 'Foodie', iconName: 'Utensils', color: '#EF4444' },
  { id: 10, title: 'Date Night', iconName: 'Heart', color: '#EC4899' },
];

const iconMap = {
  Sun: Sun,
  Coffee: Coffee,
  PartyPopper: PartyPopper,
  Moon: Moon,
  Camera: Camera,
  Trees: Trees,
  Music: Music,
  BookOpen: BookOpen,
  Utensils: Utensils,
  Heart: Heart,
};

const VibeGrid = ({ onSelectVibe }) => {
  const renderIcon = (iconName) => {
    const IconComponent = iconMap[iconName];
    return <IconComponent size={28} color="white" strokeWidth={2} />;
  };

  return (
    <View style={styles.grid}>
      {vibes.map((vibe) => (
        <TouchableOpacity
          key={vibe.id}
          style={[styles.card, { backgroundColor: vibe.color }]}
          onPress={() => onSelectVibe(vibe.title)}
          activeOpacity={0.8}
        >
          <View style={styles.iconWrapper}>
            {renderIcon(vibe.iconName)}
          </View>
          <Text style={styles.cardText}>{vibe.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  card: {
    width: '48%', 
    height: 110,
    borderRadius: 20,
    padding: 12,
    marginBottom: 14,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  iconWrapper: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 8,
    borderRadius: 12,
  },
  cardText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '700',
    alignSelf: 'flex-end',
  },
});

export default VibeGrid;