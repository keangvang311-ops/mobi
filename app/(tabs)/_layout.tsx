import { Link } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

const UserCard = ({ name, avatarUrl }) => {
  return (
    // ໃຊ້ Link ເພື່ອໄປຫາໜ້າ user/[name] ໂດຍສົ່ງຄ່າ name ໄປນຳ
    <Link href={`/user/${name}`} asChild>
      <Pressable style={styles.card}>
        <Image source={{ uri: avatarUrl }} style={styles.avatar} />
        <View style={styles.textContainer}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.subtitle}>Click to see profile</Text>
        </View>
      </Pressable>
    </Link>
  );
};