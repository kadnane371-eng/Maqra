import React from 'react';
import { View, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { Typography } from '../ui/Typography';
import { theme } from '../../lib/theme';
import { Feather } from '@expo/vector-icons';

interface WelcomeHeaderProps {
  userName: string;
  onSearch?: (query: string) => void;
  onFilter?: (filter: string) => void;
  activeFilter?: string;
}

const FILTERS = [
  { key: 'all', label: 'All Books' },
  { key: 'reading', label: 'Reading' },
  { key: 'completed', label: 'Completed' },
  { key: 'want_to_read', label: 'Want to Read' },
  { key: 'AR', label: 'Arabic' },
  { key: 'FR', label: 'French' },
];

export const WelcomeHeader: React.FC<WelcomeHeaderProps> = ({
  userName,
  onSearch,
  onFilter,
  activeFilter = 'all',
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Typography variant="caption" color={theme.colors.textLight}>
            Welcome back,
          </Typography>
          <Typography variant="h1" color={theme.colors.primary}>
            {userName}
          </Typography>
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <Feather name="user" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Feather name="search" size={20} color={theme.colors.textLight} style={styles.searchIcon} />
        <TextInput 
          style={styles.searchInput}
          placeholder="Search your library..."
          placeholderTextColor={theme.colors.textLight}
          onChangeText={onSearch}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
        {FILTERS.map((f) => {
          const isActive = activeFilter === f.key;
          return (
            <TouchableOpacity
              key={f.key}
              style={[styles.filterChip, isActive && styles.filterChipActive]}
              onPress={() => onFilter?.(f.key)}
            >
              <Typography
                variant="label"
                color={isActive ? theme.colors.surface : theme.colors.text}
              >
                {f.label}
              </Typography>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xxl,
    paddingBottom: theme.spacing.md,
    backgroundColor: theme.colors.surface,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    height: 48,
    marginBottom: theme.spacing.md,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.text,
  },
  filterScroll: {
    flexDirection: 'row',
  },
  filterChip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.background,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  filterChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
});
