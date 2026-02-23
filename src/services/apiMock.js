// src/services/apiMock.js

let mockItems = [
  { _id: '1', name: 'Item 1', description: 'Mock desc 1', price: 10 },
  { _id: '2', name: 'Item 2', description: 'Mock desc 2', price: 20 },
];

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// GET all
export const getItems = async (page = 1, limit = 10) => {
  await delay(500);
  const start = (page - 1) * limit;
  const data = mockItems.slice(start, start + limit);
  return { data, total: mockItems.length };
};

// GET one
export const getItem = async (id) => {
  await delay(300);
  const item = mockItems.find((i) => i._id === id);
  if (!item) throw new Error('Item not found');
  return { data: item };
};

// POST create
export const createItem = async (item) => {
  await delay(800);
  const newItem = {
    _id: Date.now().toString() + Math.random().toString(36).substring(7),
    ...item,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  mockItems.push(newItem);
  return { data: newItem };
};

// PUT update
export const updateItem = async (id, updates) => {
  await delay(600);
  const index = mockItems.findIndex((i) => i._id === id);
  if (index === -1) throw new Error('Item not found');
  mockItems[index] = {
    ...mockItems[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  return { data: mockItems[index] };
};

// DELETE
export const deleteItem = async (id) => {
  await delay(400);
  const index = mockItems.findIndex((i) => i._id === id);
  if (index === -1) throw new Error('Item not found');
  mockItems.splice(index, 1);
  return;
};
