import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
} from "react-native";
import { useApp } from "../../context/AppContext";

export default function ProfileScreen() {
  const router = useRouter();
  const {
    currentUser,
    setCurrentUser,
    posts,
    users,
    toggleProfilePrivacy,
    deletePost,
    toggleSuspendUser,
  } = useApp();

  if (!currentUser) return null;

  const isAdmin = currentUser.role === "admin";
  const myPosts = posts.filter(
    (p) => p.authorUsername === currentUser.username,
  );

  const handleLogout = () => {
    setCurrentUser(null);
    router.replace("/(auth)/login");
  };

  const confirmDeletePost = (postId) => {
    Alert.alert("Delete Post?", "Remove this post permanently from the app?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deletePost(postId),
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View
          style={[
            styles.avatarLarge,
            isAdmin && { backgroundColor: "#0F172A" },
          ]}
        >
          <Text style={styles.avatarLargeText}>
            {currentUser.username[0].toUpperCase()}
          </Text>
        </View>

        <Text style={styles.username}>@{currentUser.username}</Text>
        <Text style={styles.subInfo}>
          {isAdmin
            ? "System Administrator • Hidden Profile"
            : `${currentUser.dept} • ${currentUser.campus}`}
        </Text>

        {/* Privacy Toggle sirf normal users ke liye (Admin hamesha hidden/private hai) */}
        {!isAdmin ? (
          <View style={styles.privacyRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.privacyTitle}>Private Profile</Text>
              <Text style={styles.privacyDesc}>
                {currentUser.isPrivate
                  ? "Other users cannot view your profile history."
                  : "Your profile and reported items are public."}
              </Text>
            </View>
            <Switch
              value={currentUser.isPrivate}
              onValueChange={toggleProfilePrivacy}
              trackColor={{ false: "#CBD5E1", true: "#93C5FD" }}
              thumbColor={currentUser.isPrivate ? "#1E40AF" : "#F8FAFC"}
            />
          </View>
        ) : (
          <View style={styles.adminShieldBanner}>
            <Ionicons name="shield-checkmark" size={18} color="#1E40AF" />
            <Text style={styles.adminShieldText}>
              Your profile is permanently hidden from all users. You have full
              moderation control below.
            </Text>
          </View>
        )}

        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={18} color="#DC2626" />
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </View>

      {/* ADMIN VIEW: Manage All Users & All Posts */}
      {isAdmin ? (
        <>
          <Text style={styles.sectionTitle}>
            Manage Users ({users.filter((u) => u.role !== "admin").length})
          </Text>
          {users
            .filter((u) => u.role !== "admin")
            .map((u) => (
              <View key={u.email} style={styles.adminRowCard}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.miniTitle}>@{u.username}</Text>
                  <Text style={styles.miniMeta}>
                    {u.email} • {u.campus}
                  </Text>
                </View>

                <Pressable
                  style={[
                    styles.suspendBtn,
                    { backgroundColor: u.isSuspended ? "#15803D" : "#DC2626" },
                  ]}
                  onPress={() => toggleSuspendUser(u.email)}
                >
                  <Text style={styles.suspendBtnText}>
                    {u.isSuspended ? "Unsuspend" : "Suspend"}
                  </Text>
                </Pressable>
              </View>
            ))}

          <Text style={[styles.sectionTitle, { marginTop: 18 }]}>
            Manage All App Posts ({posts.length})
          </Text>
          {posts.map((item) => (
            <View key={item.id} style={styles.adminRowCard}>
              <Pressable
                style={{ flex: 1 }}
                onPress={() => router.push(`/item/${item.id}`)}
              >
                <Text style={styles.miniTitle}>
                  [{item.type}] {item.title}
                </Text>
                <Text style={styles.miniMeta}>
                  By @{item.authorUsername} • {item.location}
                </Text>
              </Pressable>

              <Pressable
                style={styles.deleteIconBtn}
                onPress={() => confirmDeletePost(item.id)}
              >
                <Ionicons name="trash-outline" size={18} color="#DC2626" />
              </Pressable>
            </View>
          ))}
        </>
      ) : (
        /* NORMAL USER VIEW: My Reported Items */
        <>
          <Text style={styles.sectionTitle}>
            My Reported Items ({myPosts.length})
          </Text>
          {myPosts.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                You haven't posted any items yet.
              </Text>
            </View>
          ) : (
            myPosts.map((item) => (
              <Pressable
                key={item.id}
                style={styles.miniPostCard}
                onPress={() => router.push(`/item/${item.id}`)}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.miniTitle}>{item.title}</Text>
                  <Text style={styles.miniMeta}>
                    {item.type} • {item.location} • {item.dateTime}
                  </Text>
                </View>
                {item.isResolved ? (
                  <Ionicons name="checkmark-circle" size={22} color="#15803D" />
                ) : (
                  <Ionicons name="chevron-forward" size={20} color="#64748B" />
                )}
              </Pressable>
            ))
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingTop: 46,
    paddingBottom: 40,
    backgroundColor: "#F1F5F9",
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    elevation: 2,
    marginBottom: 20,
  },
  avatarLarge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#1E40AF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  avatarLargeText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
  },
  username: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0F172A",
  },
  subInfo: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1E40AF",
    marginTop: 2,
  },
  privacyRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    padding: 12,
    borderRadius: 12,
    marginTop: 16,
    width: "100%",
    gap: 10,
  },
  privacyTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
  },
  privacyDesc: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 2,
  },
  adminShieldBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFF6FF",
    padding: 12,
    borderRadius: 12,
    marginTop: 14,
    gap: 8,
  },
  adminShieldText: {
    flex: 1,
    fontSize: 12,
    color: "#1E3A8A",
    fontWeight: "600",
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: "#FEE2E2",
    gap: 6,
  },
  logoutText: {
    color: "#DC2626",
    fontWeight: "700",
    fontSize: 13,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 10,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  emptyText: {
    color: "#64748B",
    fontSize: 13,
  },
  miniPostCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
  },
  adminRowCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    elevation: 1,
  },
  miniTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
  },
  miniMeta: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 2,
  },
  suspendBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  suspendBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  deleteIconBtn: {
    padding: 8,
    backgroundColor: "#FEE2E2",
    borderRadius: 8,
  },
});
