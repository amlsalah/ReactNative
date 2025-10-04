import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Provider } from "react-redux";
import { store } from "./redux/store"; 

import Task1Screen from "./screens/Task1Screen"; 
import Task2Screen from "./screens/Task2Screen";
import MovieDetailsScreen from "./screens/MovieDetailsScreen"; 
import Task3LoginScreen from "./screens/Task3LoginScreen";
import Task3TodoScreen from "./screens/Task3TodoScreen"; 
import Task4FavoritesScreen from "./screens/Task4FavoritesScreen";


const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Drawer.Navigator initialRouteName="Movies">
          <Drawer.Screen name="CV" component={Task1Screen} />
          <Drawer.Screen name="Movies" component={Task2Screen} />
          <Drawer.Screen
            name="MovieDetails"
            component={MovieDetailsScreen}
            options={{ drawerItemStyle: { display: "none" } }}
          />
          <Drawer.Screen name="Login" component={Task3LoginScreen} />
          <Drawer.Screen name="Todo" component={Task3TodoScreen} />
<Drawer.Screen name="Favorites" component={Task4FavoritesScreen} />
        </Drawer.Navigator>
      </NavigationContainer>
    </Provider>
  );
}

