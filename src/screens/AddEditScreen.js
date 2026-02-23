// src/screens/AddEditScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useItems } from '../hooks/useItems';

const AddEditScreen = ({ route, navigation }) => {
  const { addItem, editItem, loading } = useItems();
  const item = route?.params?.item || null;

  const [name, setName] = useState(item ? item.name : '');
  const [description, setDescription] = useState(
    item ? item.description : ''
  );
  const [price, setPrice] = useState(
    item && item.price != null ? String(item.price) : ''
  );

  const isEdit = !!item;

  const handleSave = async () => {
    const payload = {
      name,
      description,
      price: price ? Number(price) : undefined,
    };

    if (isEdit) {
      await editItem(item._id, payload);
    } else {
      await addItem(payload);
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Home');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.label}>Nombre</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={styles.input}
        placeholder="Descripción"
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.label}>Precio (€)</Text>
      <TextInput
        style={styles.input}
        placeholder="Precio"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      <Button 
        title={loading ? 'Guardando...' : (isEdit ? 'Guardar cambios' : 'Crear')} 
        onPress={handleSave} 
        disabled={loading} 
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  label: {
    marginTop: 12,
    marginBottom: 4,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
});

export default AddEditScreen;
