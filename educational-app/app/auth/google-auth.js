import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { ArrowRight, Apple } from "lucide-react-native";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function LoginIntro() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >

          <View style={styles.centerArea}>
            <Text style={styles.heading}>Let's you in</Text>

            {/* Google Login */}
            <TouchableOpacity style={styles.loginOption}
              onPress={() => router.push("/auth/google-auth")}
            >
              <Image
                source={require("../../assets/images/google.png")}
                style={{ width: 24, height: 24 }}
              />
              <Text style={styles.loginText}>Continue with Google</Text>
            </TouchableOpacity>

            {/* Apple Login */}
            <TouchableOpacity style={styles.loginOption}>
            <Image
              source={require("../../assets/images/apple.png")}
              style={{ width: 20, height: 20 }}
            />
              <Text style={styles.loginText}>Continue with Apple</Text>
            </TouchableOpacity>

            <Text style={styles.orText}>( Or )</Text>

            <TouchableOpacity style={styles.emailBtn}
              onPress={() => router.push("/auth/signin")}
            >
              <Text style={styles.emailBtnText}>Sign in with Your Account</Text>
              <ArrowRight size={22} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/auth/signup")}>
              <Text style={styles.bottomText}>
                Don't have an Account? <Text style={styles.signup}>SIGN UP</Text>
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f8ff",
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: width * 0.08,
    justifyContent: "center",
  },
  centerArea: {
    alignItems: "center",
  },
  heading: {
    fontSize: width * 0.075,
    fontWeight: "700",
    marginBottom: height * 0.04,
    color: "#0c1025",
  },
  loginOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e3e5ea",
    paddingVertical: height * 0.018,
    borderRadius: 14,
    width: "100%",
    paddingHorizontal: width * 0.04,
    marginBottom: height * 0.015,
    gap: 12,
  },
  loginText: {
    fontSize: width * 0.042,
    color: "#222",
  },
  orText: {
    fontSize: width * 0.038,
    color: "#555",
    marginVertical: height * 0.02,
  },
  emailBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0057ff",
    paddingVertical: height * 0.02,
    borderRadius: 30,
    width: "100%",
    justifyContent: "center",
    gap: 10,
    marginBottom: height * 0.04,
  },
  emailBtnText: {
    fontSize: width * 0.044,
    color: "#fff",
    fontWeight: "600",
  },
  bottomText: {
    fontSize: width * 0.04,
    color: "#333",
  },
  signup: {
    color: "#0057ff",
    fontWeight: "700",
  },
});
