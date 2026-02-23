// src/hooks/useItems.js
import { useEffect, useState } from 'react';
import {
  getItems,
  getItem,
  createItem,
  updateItem,
  deleteItem,
} from '../services/apiMock';

export const useItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await getItems();
      setItems(response.data);
      setError(null);
    } catch (e) {
      console.log(e);
      setError('Error fetching items');
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (item) => {
    setLoading(true);
    try {
      await createItem(item);
      await fetchItems();
    } catch (e) {
      console.log(e);
      setError('Error creating item');
    } finally {
      setLoading(false);
    }
  };

  const editItem = async (id, item) => {
    setLoading(true);
    try {
      await updateItem(id, item);
      await fetchItems();
    } catch (e) {
      console.log(e);
      setError('Error updating item');
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (id) => {
    setLoading(true);
    try {
      await deleteItem(id);
      await fetchItems();
    } catch (e) {
      console.log(e);
      setError('Error deleting item');
    } finally {
      setLoading(false);
    }
  };

  // Para detalle si lo necesitas
  const fetchItem = async (id) => {
    setLoading(true);
    try {
      const response = await getItem(id);
      setLoading(false);
      return response.data;
    } catch (e) {
      console.log(e);
      setError('Error fetching item');
      setLoading(false);
      return null;
    }
  };

  // useEffect removido para que las pantallas decidan cuándo cargar los datos

  return {
    items,
    loading,
    error,
    fetchItems,
    addItem,
    editItem,
    removeItem,
    fetchItem,
  };
};
