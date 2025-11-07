import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./src/config/queryClient";
import ProductsList from "./src/screens/ProductsList";
import ProductDetail from "./src/screens/ProductDetail";
import { SimplifiedProduct } from "./src/types/mercadona/simplifiedProduct";

export type RootStackParamList = {
  ProductsList: undefined;
  ProductDetail: { product: SimplifiedProduct };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppContent() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="ProductsList" component={ProductsList} />
        <Stack.Screen name="ProductDetail" component={ProductDetail} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
