import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useApp } from "../../context/AppContext";

export default function PublicUserProfileScreen() {
  const { username } = useLocalSearchParams();
  const router = useRouter();
  const { users, posts } = useApp();

  const targetUser = users.find((u) => u.username === username);
  const userPosts = posts.filter((p) => p.authorUsername === username);

  if (!targetUser || targetUser.role === "admin") {
    return (
      <View style={styles.centerBox}>
        <Text style={styles.infoText}>
          This profile is private or unavailable.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {targetUser.username[0].toUpperCase()}
          </Text>
        </View>
        <Text style={styles.username}>@{targetUser.username}</Text>
        <Text style={styles.meta}>
          {targetUser.dept} • {targetUser.campus}
        </Text>
      </View>

      {targetUser.isPrivate ? (
        <View style={styles.privateBox}>
          <Ionicons name="lock-closed-outline" size={34} color="#64748B" />
          <Text style={styles.privateTitle}>This Profile is Private</Text>
          <Text style={styles.privateSub}>
            @{targetUser.username} has hidden their profile activity.
          </Text>
        </View>
      ) : (
        <>
          <Text style={styles.sectionTitle}>
            Posts by @{targetUser.username} ({userPosts.length})
          </Text>

          {userPosts.map((item) => (
            <Pressable
              key={item.id}
              style={styles.postRow}
              onPress={() => router.push(`/item/${item.id}`)}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.postTitle}>{item.title}</Text>
                <Text style={styles.postMeta}>
                  {item.type} • {item.location}
                </Text>
              </View>
              {item.isResolved && (
                <Ionicons name="checkmark-circle" size={20} color="#15803D" />
              )}
            </Pressable>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centerBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  infoText: {
    color: "#64748B",
  },
  container: {
    padding: 16,
    backgroundColor: "#F1F5F9",
    flexGrow: 1,
  },
  headerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 20,
    alignItems: "center",
    marginBottom: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#1E40AF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
  },
  username: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
  },
  meta: {
    fontSize: 13,
    color: "#475569",
    marginTop: 2,
  },
  privateBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 30,
    alignItems: "center",
  },
  privateTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    marginTop: 10,
  },
  privateSub: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 10,
  },
  postRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
  },
  postTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
  },
  postMeta: {
    fontSize: 12,
    color: "#64748B",
  },
});