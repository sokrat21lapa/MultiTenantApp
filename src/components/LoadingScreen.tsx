import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { getTenant } from '../TenantResolver';

const LoadingScreen = () => {
  const tenant = getTenant().default;
  const isCodeductor = tenant.brandName === 'Codeductor';
  
  // Derive circle text from brandName initials (e.g., "MultiTenantApp" -> "MTA")
  const getInitials = (name: string) => {
    return name
      .split(/\s+/)
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  return (
    <View style={[styles.container, { backgroundColor: tenant.primaryColor }]}>
      {isCodeductor ? (
        <>
          <Text style={styles.title}>{'<'} Code {'>'}</Text>
          <Text style={styles.brand}>{tenant.brandName}</Text>
        </>
      ) : (
        <>
          <View style={styles.circle}>
            <Text style={styles.circleText}>{getInitials(tenant.brandName)}</Text>
          </View>
          <Text style={styles.brand}>{tenant.brandName}</Text>
        </>
      )}
      <ActivityIndicator size="large" color="white" style={styles.spinner} />
      <Text style={styles.loadingText}>Loading...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  circleText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4a90e2',
  },
  brand: {
    fontSize: 32,
    fontWeight: '600',
    color: 'white',
    marginBottom: 20,
    textAlign: 'center',
  },
  spinner: {
    marginVertical: 20,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
});

export default LoadingScreen;
