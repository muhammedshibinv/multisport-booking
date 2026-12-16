import React, { useEffect, useState } from 'react';
import { ScrollView, Text, ActivityIndicator, StyleSheet } from 'react-native';
import api from '../../services/api';

export default function BookingDetails({ route }) {
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/booking/${route.params.bookingId}`)
      .then((res) => res.data.status === 'success' ? setBooking(res.data.data) : setError(res.data.error))
      .catch((e) => setError(e.response?.data?.error || e.message));
  }, [route.params.bookingId]);

  if (error) return <Text style={styles.row}>{error}</Text>;
  if (!booking) return <ActivityIndicator style={styles.row} />;

  return (
    <ScrollView contentContainerStyle={styles.box}>
      {Object.entries(booking).filter(([, v]) => v !== null && typeof v !== 'object').map(([k, v]) => (
        <Text key={k} style={styles.row}>{k.replace(/_/g, ' ')}: {String(v)}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({ box: { padding: 16 }, row: { fontSize: 16, padding: 6 } });
