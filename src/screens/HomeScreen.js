// src/screens/HomeScreen.js
import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Button,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import ItemCard from '../components/ItemCard';
import { useItems } from '../hooks/useItems';

const HomeScreen = ({ navigation }) => {
  const { items, loading, error, removeItem, fetchItems } = useItems();

  useFocusEffect(
    useCallback(() => {
      fetchItems();
    }, [])
  );

  const renderItem = ({ item }) => (
    <ItemCard
      item={item}
      onPress={() => navigation.navigate('AddEdit', { item })}
      onDelete={() => removeItem(item._id)}
    />
  );

  return (
    <View style={styles.container}>
      <Button
        title="Añadir item"
        onPress={() => navigation.navigate('AddEdit')}
      />
      {loading && <ActivityIndicator size="large" style={{ marginTop: 16 }} />}
      {error && <Text style={styles.error}>{error}</Text>}
      {!loading && (
        <FlatList
          data={items}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingVertical: 16 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f2f2f2',
  },
  error: {
    color: 'red',
    marginTop: 8,
  },
});

export default HomeScreen;
