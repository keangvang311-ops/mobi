

import UserCard from "@/components/UserCard";
import React from "react";
import { SafeAreaView, ScrollView, StyleSheet } from "react-native";


export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <UserCard
          name="Jane Doe"
          avatarUrl="https://randomuser.me/api/portraits/women/44.jpg"
        />
        <UserCard
          name="John Smith"
          avatarUrl="https://randomuser.me/api/portraits/men/22.jpg"
        />
        <UserCard
          name="Alice Johnson"
          avatarUrl="https://randomuser.me/api/portraits/women/12.jpg"
        />
        {/* ເພີ່ມຜູ້ໃຊ້ອື່ນໆ ຖ້າຕ້ອງການ */}
        <UserCard
          name="Bob Wilson"
          avatarUrl="https://randomuser.me/api/portraits/men/32.jpg"
        />
        <UserCard
          name="Emma Davis"
          avatarUrl="https://randomuser.me/api/portraits/women/65.jpg"
        />
        <UserCard
          name="Miss da"
          avatarUrl="https://tse2.mm.bing.net/th/id/OIP.APLq6sBOHiSy16LokdNwvwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3"
        />
        <UserCard
          name="Keang"
          avatarUrl="https://scontent.fvte1-1.fna.fbcdn.net/v/t39.30808-6/619062013_894009949772879_8246824201120637768_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeHz5V1ocnN0S6MnEGi8pFLO0XnEBLWtEOnRecQEta0Q6e_Hohy5jGP2x6bNUsOmxdSlmt368YHPZvEBJHoJ77nt&_nc_ohc=ngKUmk1FzLwQ7kNvwG2oXC1&_nc_oc=AdnITHO2lREAI2twnxEfzCL9oNFxjXJ-OnDYQj37jYrSei-X5eSljzVKseVKO3t-x60&_nc_zt=23&_nc_ht=scontent.fvte1-1.fna&_nc_gid=xrLyr4XObreIkdyfg3H30w&oh=00_AftXf48Hayd_m2VzMXRIU54782dfREm0I9ccWoMaymVl7A&oe=69866A04"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5", 
  },
  scrollViewContent: {
    padding: 16,
    paddingBottom: 20,
  },
});