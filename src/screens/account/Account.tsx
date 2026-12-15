import React from 'react';
import { View, Text } from 'react-native';
import { getTenant, getStyles } from '../../TenantResolver';

const AccountScreen: React.FC = () => {
  const tenant = getTenant().default;
  const styles = getStyles().default;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account</Text>
      <Text>App Version: {tenant.appVersion}</Text>
    </View>
  );
};

export default AccountScreen;