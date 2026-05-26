import * as Location from 'expo-location';
import React, { useEffect, useRef, useState } from 'react';
import { FlatList, StatusBar, Text, TextInput, TouchableOpacity, View, ScrollView, Linking } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

const locationsData = [
  {
    id: '1',
    name: 'Vedanta Building',
    lat: 30.399587059268836,
    lng: 78.07674488842873,
    desc: 'Academic block',
    timing: '9 AM - 5 PM',
    category: 'academic'
  },
  {
    id: '2',
    name: 'Cafe Coffee Day',
    lat: 30.39951400231189,
    lng: 78.07642944654853,
    desc: 'Cafe',
    timing: '9 AM - 8 PM',
    category: 'food'
  },
  {
    id: '3',
    name: 'Vastu Building',
    lat: 30.399415066455113,
    lng: 78.07635034842214,
    desc: 'Architecture department',
    timing: '9 AM - 5 PM',
    category: 'academic'
  },
  {
    id: '4',
    name: 'Administration Block DITU',
    lat: 30.39870467581223,
    lng: 78.07563520591938,
    desc: 'Admin offices',
    timing: '9 AM - 4 PM',
    category: 'admin'
  },
  {
    id: '5',
    name: 'Dispensary',
    lat: 30.398984076858888,
    lng: 78.0765363806993,
    desc: 'Medical facility',
    timing: '24 hrs',
    category: 'medical'
  },
  {
    id: '6',
    name: 'Charak Pharmacy',
    lat: 30.39927149965375,
    lng: 78.07668288790923,
    desc: 'Pharmacy department',
    timing: '9 AM - 5 PM',
     category: 'medical'
  },
  {
    id: '7',
    name: 'Chanakya Block',
    lat: 30.398583,
    lng: 78.075444,
    desc: 'Administration extension',
    timing: '9 AM - 5 PM',
    category: 'academic'
  },
  {
    id: '8',
    name: 'Alopaz Restaurant',
    lat: 30.397987084609014,
    lng: 78.07515859743461,
    desc: 'Restaurant',
    timing: '9 AM - 8 PM',
     category: 'food'
  },
  {
    id: '9',
    name: 'Big Bite Cafe',
    lat: 30.397866393804172,
    lng: 78.07537246833843,
    desc: 'Food outlet',
    timing: '9 AM - 8 PM',
    category: 'food'
  },
  {
    id: '10',
    name: 'First Year Building (Viswakarma)',
    lat: 30.398292843116604,
    lng: 78.07465619982567,
    desc: 'First year classes',
    timing: '9 AM - 5 PM',
    category: 'academic'
  },
  {
    id: '11',
    name: 'Visvesarya Building',
    lat: 30.398964163889396,
    lng: 78.07491503968679,
    desc: 'Academic building',
    timing: '9 AM - 5 PM',
    category: 'academic' 
  },
  {
    id: '12',
    name: 'Sarabhai Boys Hostel',
    lat: 30.397674378076484,
    lng: 78.07501207476079,
    desc: 'Hostel',
    timing: '24 hrs',
    category: 'hostel'
  }
];


export default function App() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  useEffect(() => {
  mapRef.current?.animateToRegion({
    latitude: 30.39870467581223,
    longitude: 78.07563520591938,
    latitudeDelta: 0.0008,
    longitudeDelta: 0.0008,
  }
);
}, []);
  const [selectedPlace, setSelectedPlace] = useState<any>(null);
  const mapRef = useRef<MapView | null>(null);
  const [source, setSource] = useState<any>(null);
  const [destination, setDestination] = useState<any>(null);
   useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('Permission denied');
        return;
      }
    })();
  }, []);

  const filteredLocations = locationsData.filter(loc => {
  const matchSearch = loc.name.toLowerCase().includes(search.toLowerCase());
  const matchCategory =
    selectedCategory === 'all' || loc.category === selectedCategory;

  return matchSearch && matchCategory;
});

 const focusLocation = (loc: any) => {
  setSelectedPlace(loc);
  mapRef.current?.animateToRegion({
    latitude: loc.lat,
    longitude: loc.lng,
    latitudeDelta: 0.001,
    longitudeDelta: 0.001,
  });
};
const openNavigation = (lat: number, lng: number) => {
  const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  Linking.openURL(url);
};
return (
  <SafeAreaView style={{ flex: 1 }}>

    <StatusBar barStyle="dark-content" />

    {/* 🔹 Map Full Screen */}
    <MapView
      ref={mapRef}
      style={{ flex: 1 }}
      showsUserLocation={true}
      showsMyLocationButton={true}
      initialRegion={{
        latitude: 30.39870467581223,
        longitude: 78.07563520591938,
        latitudeDelta: 0.0008,
        longitudeDelta: 0.0008,
      }}
    >
      {locationsData.map(loc => (
        <Marker
          key={loc.id}
          coordinate={{ latitude: loc.lat, longitude: loc.lng }}
          title={loc.name}
        />
      ))}

      {source && destination && (
        <Polyline
          coordinates={[
            { latitude: source.lat, longitude: source.lng },
            { latitude: destination.lat, longitude: destination.lng },
          ]}
          strokeWidth={4}
          strokeColor="#007AFF"
        />
      )}
    </MapView>
    

  <View
  pointerEvents="box-none"
  style={{
    position: 'absolute',
    top: 50,
    left: 15,
    right: 15,
  }}
>
  <View style={{
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 12,
    elevation: 6
  }}>

    {/* 🔹 Heading */}
    <Text style={{
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 8
    }}>
      Campus Navigator
    </Text>

    {/* 🔹 Category Scroll */}
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ marginBottom: 8 }}
    >
      {['all', 'food', 'academic', 'medical', 'hostel', 'admin'].map(cat => (
        <TouchableOpacity
          key={cat}
          onPress={() => setSelectedCategory(cat)}
          style={{
            paddingVertical: 6,
            paddingHorizontal: 12,
            backgroundColor: selectedCategory === cat ? '#007AFF' : '#eee',
            borderRadius: 12,
            marginRight: 6
          }}
        >
          <Text style={{
            color: selectedCategory === cat ? 'white' : 'black',
            fontSize: 13
          }}>
            {cat.toUpperCase()}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>

    {/* 🔹 Search Bar */}
    <TextInput
      placeholder="Search location..."
      value={search}
      onChangeText={setSearch}
      style={{
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 10,
        marginBottom: 8,
        borderRadius: 10
      }}
    />

    {/* 🔹 Location List */}
    <FlatList
      data={filteredLocations}
      keyExtractor={(item) => item.id}
      renderItem={({ item }: { item: any }) => (
        <TouchableOpacity onPress={() => focusLocation(item)}>
          <Text style={{
            padding: 10,
            backgroundColor: '#f5f5f5',
            marginBottom: 6,
            borderRadius: 8
          }}>
            {item.name}
          </Text>
        </TouchableOpacity>
      )}
      style={{ maxHeight: 120 }}
    />

  </View>
</View>


    {/* 🔹 Bottom Card */}
{selectedPlace && (
  <View style={{
    position: 'absolute',
    bottom: 25,
    left: 15,
    right: 15,
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 16,
    elevation: 6
  }}>
    <Text style={{ fontWeight: 'bold', fontSize: 17 }}>
      {selectedPlace.name}
    </Text>

    <Text style={{ color: '#666', marginTop: 4 }}>
      📍 {selectedPlace.desc}
    </Text>

    <Text style={{ marginTop: 2 }}>
      ⏰ {selectedPlace.timing}
    </Text>

    {/* 🔥 NAVIGATION BUTTON */}
    <TouchableOpacity
      onPress={() => {
        const url = `https://www.google.com/maps/dir/?api=1&destination=${selectedPlace.lat},${selectedPlace.lng}`;
        Linking.openURL(url);
      }}
      style={{
        marginTop: 10,
        backgroundColor: '#007AFF',
        padding: 10,
        borderRadius: 10,
        alignItems: 'center'
      }}
    >
      <Text style={{ color: 'white', fontWeight: 'bold' }}>
        🚀 Navigate
      </Text>
    </TouchableOpacity>

  </View>
)}

  </SafeAreaView>
  
)};