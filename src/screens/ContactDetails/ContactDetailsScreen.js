import React, { useCallback } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, Alert, Linking } from 'react-native';
import CustomButton from '../../components/common/CustomButton';
import { useContacts } from '../../utils/ContactContext';
import { Colors, Fonts, Spacing, GlobalStyles } from '../../styles/globalStyles';

const ContactDetailsScreen = ({ route, navigation }) => {
  const { contacts, toggleFavorite, deleteContact } = useContacts();

 
  const routeContact = route?.params?.contact;
  const routeContactId = route?.params?.contactId;
  const contact = routeContact ?? contacts.find(c => c.id === routeContactId);

  if (!contact) {
    return (
      <View style={[styles.center, GlobalStyles.container]}>
        <Text>No contact found.</Text>
      </View>
    );
  }

  const fullName = `${contact.firstName || ''} ${contact.lastName || ''}`.trim();
  const initials = `${(contact.firstName || ' ')[0]}${(contact.lastName || ' ')[0]}`.toUpperCase();

  const handleCall = useCallback(async (phone) => {
    if (!phone) {
      Alert.alert('No phone', 'This contact has no phone number');
      return;
    }
    const url = `tel:${phone}`;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Not supported', 'Phone calls are not supported on this device');
      }
    } catch (e) {
      Alert.alert('Error', 'Unable to place call');
    }
  }, []);

  const handleMessage = useCallback(async (phone) => {
    if (!phone) {
      Alert.alert('No phone', 'This contact has no phone number');
      return;
    }
    const url = `sms:${phone}`;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Not supported', 'SMS is not supported on this device');
      }
    } catch (e) {
      Alert.alert('Error', 'Unable to open messages');
    }
  }, []);

  const handleToggleFavorite = useCallback(async () => {
    try {
      await toggleFavorite(contact.id);
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Unable to update favorite');
    }
  }, [contact, toggleFavorite]);

  const handleEdit = useCallback(() => {
    navigation.navigate('AddContact', { contact });
  }, [navigation, contact]);

  const handleDelete = useCallback(() => {
    Alert.alert(
      'Delete contact',
      `Delete ${fullName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteContact(contact.id);
              navigation.goBack();
            } catch (e) {
              console.error(e);
              Alert.alert('Error', 'Unable to delete contact');
            }
          }
        }
      ]
    );
  }, [contact, deleteContact, navigation, fullName]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.avatarContainer}>
        {contact.avatar ? (
          <Image source={{ uri: contact.avatar }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
        )}
      </View>

      <Text style={styles.name}>{fullName}</Text>
      <Text style={styles.company}>{contact.company || 'No company'}</Text>
      <Text style={styles.phone}>{contact.phone || 'No phone'}</Text>

      {contact.notes ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notes</Text>
          <Text style={styles.notes}>{contact.notes}</Text>
        </View>
      ) : null}

      <View style={styles.buttonsContainer}>
        <CustomButton title={contact.favorite ? 'Unfavorite' : 'Favorite'} onPress={handleToggleFavorite} style={styles.button} />
        <CustomButton title="Call" onPress={() => handleCall(contact.phone)} style={[styles.button, styles.primaryButton]} />
        <CustomButton title="Message" onPress={() => handleMessage(contact.phone)} style={[styles.button, styles.primaryButton]} />
        <CustomButton title="Edit" onPress={handleEdit} style={styles.button} />
        <CustomButton title="Delete" onPress={handleDelete} style={[styles.button, styles.dangerButton]} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    ...GlobalStyles.container,
    alignItems: 'center',
    padding: Spacing.md,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  avatarPlaceholder: {
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.text.light,
    fontSize: Fonts.xlarge,
    fontWeight: 'bold',
  },
  name: {
    fontSize: Fonts.xlarge,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginTop: Spacing.sm,
  },
  company: {
    fontSize: Fonts.medium,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },
  phone: {
    fontSize: Fonts.medium,
    color: Colors.text.secondary,
    marginTop: Spacing.sm,
  },
  section: {
    width: '100%',
    marginTop: Spacing.lg,
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: Fonts.medium,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  notes: {
    fontSize: Fonts.small,
    color: Colors.text.primary,
  },
  buttonsContainer: {
    width: '100%',
    marginTop: Spacing.lg,
  },
  button: {
    marginBottom: Spacing.sm,
  },
  primaryButton: {
  
  },
  dangerButton: {
    
  },
});

export default ContactDetailsScreen;
