import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ProductProvider } from './context/ProductContext';
import { Ionicons } from '@expo/vector-icons';

// Telas
import CatalogScreen from './screens/CatalogScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import RegisterProductScreen from './screens/RegisterProductScreen';

// Telas Modais (PROJETO 1)
import ImagePickerCameraScreen from './screens/ImagePickerCameraScreen';
import ImagePickerGalleryScreen from './screens/ImagePickerGalleryScreen';

// --- TIPAGEM ---
// 1. Pilha do Catálogo
export type CatalogStackParamList = {
  CatalogList: undefined;
  ProductDetail: { productId: string };
};
// 2. Abas
export type RootTabParamList = {
  Catalog: undefined;
  Register: undefined;
};
// 3. Pilha Raiz (Abas + Modais)
export type RootStackParamList = {
  MainTabs: undefined;
  ImagePickerCamera: undefined;
  ImagePickerGallery: undefined;
};

// --- NAVEGADORES ---
const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();
const CatalogStack = createStackNavigator<CatalogStackParamList>();

// --- COMPONENTES DE NAVEGAÇÃO ---

// Pilha para (Lista de Produtos -> Detalhe do Produto)
function CatalogNavigator() {
  return (
    <CatalogStack.Navigator>
      <CatalogStack.Screen name="CatalogList" component={CatalogScreen} options={{ title: 'Catálogo' }} />
      <CatalogStack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Detalhe do Produto' }} />
    </CatalogStack.Navigator>
  );
}

// Abas (Catálogo vs Cadastrar)
function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const iconName = route.name === 'Catalog'
            ? focused ? 'list' : 'list-outline'
            : focused ? 'add-circle' : 'add-circle-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Catalog" component={CatalogNavigator} options={{ headerShown: false, title: 'Catálogo' }} />
      <Tab.Screen name="Register" component={RegisterProductScreen} options={{ title: 'Cadastrar Produto' }} />
    </Tab.Navigator>
  );
}

// App principal (Abas + Modais)
export default function App() {
  return (
    <ProductProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="MainTabs" component={MainTabNavigator} options={{ headerShown: false }} />
          <Stack.Group screenOptions={{ presentation: 'modal' }}>
            <Stack.Screen name="ImagePickerCamera" component={ImagePickerCameraScreen} options={{ title: 'Tirar Foto' }} />
            <Stack.Screen name="ImagePickerGallery" component={ImagePickerGalleryScreen} options={{ title: 'Escolher da Galeria' }} />
          </Stack.Group>
        </Stack.Navigator>
      </NavigationContainer>
    </ProductProvider>
  );
}