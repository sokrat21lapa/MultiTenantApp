import React from 'react';
import { Appearance, View, Text, Switch } from 'react-native';
import { getTenant, getTheme, getStyles } from '../../TenantResolver';

const HomeScreen: React.FC = () => {
  const tenant = getTenant().default;
  const { lightTheme, darkTheme } = getTheme();
  const styles = getStyles().default;
  const [isDarkMode, setIsDarkMode] = React.useState<boolean>(
    Appearance.getColorScheme() === 'dark',
  );

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>
        Welcome to {tenant.brandName}
      </Text>
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Theme Toggler
        </Text>
        <View style={styles.switchContainer}>
          <Text style={{ color: theme.text }}>Light</Text>
          <Switch
            value={isDarkMode}
            onValueChange={() => setIsDarkMode(prev => !prev)}
            thumbColor={theme.switchThumbColor}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
          />
          <Text style={{ color: theme.text }}>Dark</Text>
        </View>
      </View>

    </View>
  );
};

export default HomeScreen;