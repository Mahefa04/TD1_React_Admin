// src/dataProvider.ts
import jsonServerProvider from 'ra-data-json-server';

const dataProvider = jsonServerProvider('http://localhost:3002');

export default dataProvider;