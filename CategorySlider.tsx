import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';

export interface Category {
  id: string;
  name: string;
  emoji: string;
}

interface CategorySliderProps {
  categories: Category[];
}

const CategorySlider: React.FC<CategorySliderProps> = ({ categories }) => {
  // Текущая страница слайдера
  const [currentPage, setCurrentPage] = useState(0);
  
  // Получаем размеры экрана
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;
  
  // Вычисляем ширину одного элемента
  // От ширины экрана отнимаем padding (16 с каждой стороны = 32) и gap между элементами (20 * 2 = 40)
  // Делим на 3, потому что у нас 3 колонки
  const itemWidth = (screenWidth - 32 - 40) / 3;
  
  // Высота одного элемента
  const itemHeight = 120;
  
  // Высота одного ряда (элемент + отступ между рядами)
  const rowHeight = 140;
  
  // Вычисляем сколько рядов помещается на странице
  // От высоты экрана отнимаем padding сверху/снизу (16*2=32) и место для точек пагинации (14)
  const availableHeight = screenHeight - 32 - 14;
  const rowsPerPage = Math.floor(availableHeight / rowHeight);
  
  // Вычисляем сколько элементов помещается на одной странице
  // Умножаем количество рядов на 3 (потому что 3 колонки)
  const itemsPerPage = rowsPerPage * 3;

  // Разбиваем все категории на страницы
  const pages: Category[][] = [];
  for (let i = 0; i < categories.length; i += itemsPerPage) {
    const pageCategories = categories.slice(i, i + itemsPerPage);
    pages.push(pageCategories);
  }

  // Обработчик скролла для обновления текущей страницы
  const handleScroll = (event: any) => {
    const scrollX = event.nativeEvent?.contentOffset?.x || 0;
    const newPage = Math.round(scrollX / screenWidth);
    setCurrentPage(newPage);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {pages.map((pageCategories, pageIndex) => {
          return (
            <View key={pageIndex} style={{ width: screenWidth }}>
              <View style={styles.list}>
                {pageCategories.map((category) => {
                  return (
                    <View 
                      key={category.id} 
                      style={[styles.item, { width: itemWidth, height: itemHeight }]}
                    >
                      <View style={styles.emojiBox}>
                        <Text style={styles.emoji}>{category.emoji}</Text>
                      </View>
                      <Text style={styles.name}>{category.name}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          );
        })}
      </ScrollView>
      
      {/* Показываем точки пагинации только если страниц больше одной */}
      {pages.length > 1 && (
        <View style={styles.indicators}>
          {pages.map((_, index) => {
            const isActive = index === currentPage;
            return (
              <View 
                key={index} 
                style={[styles.dot, isActive && styles.dotActive]} 
              />
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000000',
    flex: 1,
  },
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 20,
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  emoji: {
    fontSize: 40,
  },
  name: {
    color: '#ffffff',
    fontSize: 14,
    textAlign: 'center',
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 10,
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  dotActive: {
    backgroundColor: '#ffffff',
  },
});

export default CategorySlider;
