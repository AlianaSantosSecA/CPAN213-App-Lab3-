import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ContactProvider } from './src/utils/ContactContext';

// Import your screens
import ContactListScreen from './src/screens/ContactList/ContactListScreen';
import AddContactScreen from './src/screens/AddContact/AddContactScreen';
// If you have a ContactDetails screen, import it; otherwise remove the Stack.Screen below
import ContactDetailsScreen from './src/screens/ContactDetails/ContactDetailsScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <ContactProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Contacts"
          screenOptions={{
            headerStyle: { backgroundColor: '#9f6f56' }, // optional header color
            headerTintColor: '#fff', // optional header text color
          }}
        >
          <Stack.Screen
            name="Contacts"
            component={ContactListScreen}
            options={{ title: 'My Contacts' }}
          />
          <Stack.Screen
            name="AddContact"
            component={AddContactScreen}
            options={{ title: 'Add Contact' }}
          />
          <Stack.Screen
            name="ContactDetails"
            component={ContactDetailsScreen}
            options={{ title: 'Contact Details' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ContactProvider>
  );
};

export default App;
