import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search } from 'lucide-react-native';
import VibeGrid from '../components/VibeGrid';

const HomeScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');

  const vibes = [
    'Sunset', 'Cafe', 'Party', 'Night Life', 'Photos', 'Nature', 
    'Live Music', 'Quiet Study', 'Foodie', 'Date Night'
  ];

  const handleVibeSelect = (vibeTitle) => {
    navigation.navigate('Loading', { vibe: vibeTitle });
  };

  // Filter vibes based on search
  const filteredVibes = vibes.filter(vibe =>
    vibe.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentContainer}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>What's your</Text>
          <Text style={styles.headerTitle}>vibe today?</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#6366F1" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for a vibe..."
            placeholderTextColor="#9CA3AF"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* Search Results or Grid */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {searchText.length > 0 ? (
            // Search results view
            <View style={styles.searchResults}>
              {filteredVibes.length > 0 ? (
                filteredVibes.map((vibe) => (
                  <View key={vibe} style={styles.searchResultItem}>
                    <TouchableOpacity
                      onPress={() => handleVibeSelect(vibe)}
                      style={styles.resultButton}
                    >
                      <Text style={styles.resultText}>{vibe}</Text>
                    </TouchableOpacity>
                  </View>
                ))
              ) : (
                <Text style={styles.noResultsText}>No vibes found</Text>
              )}
            </View>
          ) : (
            // Grid view
            <VibeGrid onSelectVibe={handleVibeSelect} />
          )}
        </ScrollView>

      </View>
    </SafeAreaView>
  );
};

import { TouchableOpacity } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3E8FF',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    marginTop: 20,
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
    lineHeight: 40,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 32,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  searchResults: {
    gap: 12,
    paddingBottom: 40,
  },
  searchResultItem: {
    marginBottom: 8,
  },
  resultButton: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
  },
  resultText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  noResultsText: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default HomeScreen;