import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../../context/AppContext";

export default function ItemDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { currentUser, posts, chats, sendMessage, markPostResolved } = useApp();

  const [messageText, setMessageText] = useState("");

  const post = posts.find((p) => p.id === id);
  const itemMessages = chats[id] || [];

  if (!post) {
    return (
      <View style={styles.centerBox}>
        <Text style={styles.notFoundText}>Item not found or removed.</Text>
      </View>
    );
  }

  const isOwner = currentUser?.username === post.authorUsername;

  const handleSend = () => {
    if (!messageText.trim()) return;
    sendMessage(post.id, messageText);
    setMessageText("");
  };

  const handleResolve = () => {
    Alert.alert(
      "Mark as Resolved?",
      "Once marked resolved, a green tick will appear and further messages will be disabled.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Yes, Mark Resolved",
          onPress: () => markPostResolved(post.id),
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 85}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          {/* Item Card */}
          <View style={styles.card}>
            <View style={styles.topRow}>
              <Pressable
                onPress={() => router.push(`/user/${post.authorUsername}`)}
              >
                <Text style={styles.authorLink}>
                  Posted by @{post.authorUsername}
                </Text>
              </Pressable>

              {post.isResolved ? (
                <View style={styles.resolvedBadge}>
                  <Ionicons name="checkmark-circle" size={16} color="#15803D" />
                  <Text style={styles.resolvedText}>Resolved</Text>
                </View>
              ) : (
                <Text style={styles.typePill}>{post.type}</Text>
              )}
            </View>

            {post.image && (
              <Image source={{ uri: post.image }} style={styles.image} />
            )}

            <Text style={styles.title}>{post.title}</Text>
            <Text style={styles.meta}>
              Category: {post.category} • {post.campus}
            </Text>
            <Text style={styles.meta}>📍 {post.location}</Text>
            <Text style={styles.meta}>🕒 {post.dateTime}</Text>
            <Text style={styles.description}>{post.description}</Text>

            {/* Owner button to Mark as Resolved */}
            {isOwner && !post.isResolved && (
              <Pressable style={styles.resolveBtn} onPress={handleResolve}>
                <Ionicons
                  name="checkmark-done-circle"
                  size={20}
                  color="#FFFFFF"
                />
                <Text style={styles.resolveBtnText}>Mark as Resolved</Text>
              </Pressable>
            )}
          </View>

          {/* Chat Section */}
          <View style={styles.chatSection}>
            <Text style={styles.chatHeading}>
              {post.type === "Found"
                ? "Claim & Verification Chat"
                : "Item Updates & Leads"}
            </Text>

            {itemMessages.length === 0 ? (
              <Text style={styles.noMsgText}>
                No messages yet. Start a conversation regarding this item.
              </Text>
            ) : (
              itemMessages.map((msg) => {
                const isMe = msg.sender === currentUser?.username;
                return (
                  <View
                    key={msg.id}
                    style={[
                      styles.msgBubble,
                      isMe ? styles.myMsg : styles.otherMsg,
                    ]}
                  >
                    <Text
                      style={[styles.msgSender, isMe && { color: "#DBEAFE" }]}
                    >
                      @{msg.sender} • {msg.time}
                    </Text>
                    <Text
                      style={[styles.msgText, isMe && { color: "#FFFFFF" }]}
                    >
                      {msg.text}
                    </Text>
                  </View>
                );
              })
            )}
          </View>
        </ScrollView>

        {/* Bottom Message Input OR Locked Banner */}
        {post.isResolved ? (
          <View style={styles.lockedBar}>
            <Ionicons name="lock-closed" size={16} color="#15803D" />
            <Text style={styles.lockedText}>
              This post is marked as resolved. Further messages are disabled.
            </Text>
          </View>
        ) : (
          <View style={styles.inputBar}>
            <TextInput
              style={styles.chatInput}
              placeholder={
                post.type === "Found"
                  ? "Describe your item to claim it..."
                  : "Write a message..."
              }
              value={messageText}
              onChangeText={setMessageText}
            />
            <Pressable style={styles.sendBtn} onPress={handleSend}>
              <Ionicons name="send" size={18} color="#FFFFFF" />
            </Pressable>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  centerBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  notFoundText: {
    color: "#64748B",
    fontSize: 15,
  },
  container: {
    padding: 16,
    paddingBottom: 24,
    backgroundColor: "#F1F5F9",
    flexGrow: 1,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    elevation: 2,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  authorLink: {
    color: "#1E40AF",
    fontWeight: "700",
    fontSize: 13,
  },
  resolvedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  resolvedText: {
    color: "#15803D",
    fontWeight: "700",
    fontSize: 12,
  },
  typePill: {
    backgroundColor: "#E2E8F0",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
  },
  image: {
    width: "100%",
    height: 210,
    borderRadius: 10,
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 6,
  },
  meta: {
    fontSize: 13,
    color: "#475569",
    marginBottom: 3,
  },
  description: {
    fontSize: 14,
    color: "#1E293B",
    marginTop: 8,
    lineHeight: 20,
  },
  resolveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#15803D",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 14,
    gap: 6,
  },
  resolveBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },
  chatSection: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    elevation: 1,
  },
  chatHeading: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 10,
  },
  noMsgText: {
    fontSize: 13,
    color: "#64748B",
    fontStyle: "italic",
  },
  msgBubble: {
    padding: 10,
    borderRadius: 10,
    marginBottom: 8,
    maxWidth: "85%",
  },
  myMsg: {
    backgroundColor: "#1E40AF",
    alignSelf: "flex-end",
  },
  otherMsg: {
    backgroundColor: "#E2E8F0",
    alignSelf: "flex-start",
  },
  msgSender: {
    fontSize: 10,
    fontWeight: "700",
    color: "#475569",
    marginBottom: 3,
  },
  msgText: {
    fontSize: 13,
    color: "#0F172A",
  },
  inputBar: {
    flexDirection: "row",
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#CBD5E1",
    gap: 8,
  },
  chatInput: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 20,
    paddingHorizontal: 14,
    height: 44,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1E40AF",
    justifyContent: "center",
    alignItems: "center",
  },
  lockedBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#DCFCE7",
    padding: 14,
    gap: 6,
  },
  lockedText: {
    color: "#166534",
    fontSize: 12,
    fontWeight: "700",
  },
});
