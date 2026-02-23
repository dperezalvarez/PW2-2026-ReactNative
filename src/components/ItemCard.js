// src/components/ItemCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ItemCard = ({ item, onPress, onDelete }) => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <TouchableOpacity style={{ flex: 1 }} onPress={onPress}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>{item.description}</Text>
          {item.price != null && <Text>€{item.price}</Text>}
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete} style={{ padding: 8 }}>
          <Text style={styles.delete}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 10,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  delete: {
    color: 'red',
    marginLeft: 8,
  },
});

export default ItemCard;
