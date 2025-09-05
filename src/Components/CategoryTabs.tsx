import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';

interface CategoryTabsProps {
  categories: string[];
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
}

const CategoryTabs = ({
  categories,
  selectedCategory,
  onCategorySelect,
}: CategoryTabsProps) => {
  return (
    <View style={styles.container}>
        {
          <FlatList
            data={categories}
            horizontal
            renderItem={({ item, index }) => {
              const isSelected = item === selectedCategory;
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.tab, isSelected && styles.selectedTab]}
                  onPress={() => onCategorySelect(item)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.tabText,
                      isSelected && styles.selectedTabText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            }}
            keyExtractor={item => item}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            ItemSeparatorComponent={() => {
              return (
                <View style={styles.separatorContainer}>
                  <View style={styles.separator} />
                </View>
              );
            }}
          />
        }
    </View>
  );
};

export default CategoryTabs;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPercent('5%'),
    marginBottom: heightPercent('2%'),
  },
  scrollContent: {
    paddingRight: widthPercent('5%'),
  },
  tab: {
    paddingHorizontal: widthPercent('6%'),
    height: heightPercent('4.6%'),
    borderRadius: 20,
    backgroundColor: Colors.white_color,
    justifyContent: 'center',
  },
  selectedTab: {
    backgroundColor: Colors.primary_color,
  },
  tabText: {
    ...CommonStyles.textSize16Medium,
    color: Colors.grey,
  },
  selectedTabText: {
    ...CommonStyles.textSize14Bold,
    color: Colors.white_color,
  },
  separator: {
    height: '60%',
    width: 2.5,
    backgroundColor: Colors.border_grey_color,
  },
  separatorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: heightPercent('4.6%'),
    marginHorizontal: 8,
  },
});
