// App.js
import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  // form fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState(""); // "Male" or "Female"
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [submittedData, setSubmittedData] = useState(null); // for screen 2

  const showToast = (msg) => {
    ToastAndroid.show(msg, ToastAndroid.SHORT);
  };

  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  const validatePassword = (value) => {
    // at least 1 capital, 1 number, 1 special char, min length 8
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    return regex.test(value);
  };

  const handleSubmit = () => {
    // 1. all mandatory
    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !gender ||
      !password ||
      !confirmPassword
    ) {
      showToast("All fields are mandatory");
      return;
    }

    // 2. email format
    if (!validateEmail(email)) {
      showToast("Please enter a valid email");
      return;
    }

    // 3. phone: 10 digits
    if (phone.length !== 10) {
      showToast("Phone must be 10 digits");
      return;
    }

    // 4. gender one selection (already enforced by state, but double-check)
    if (gender !== "Male" && gender !== "Female") {
      showToast("Please select gender");
      return;
    }

    // 5. password rules
    if (!validatePassword(password)) {
      showToast(
        "Password must have 1 capital, 1 number, 1 special char & min 8 chars"
      );
      return;
    }

    // 6. password match
    if (password !== confirmPassword) {
      showToast("Password and Confirm Password must match");
      return;
    }

    // if all ok -> move to screen 2 with data
    const data = {
      firstName,
      lastName,
      email,
      phone,
      gender,
      password,
    };
    setSubmittedData(data);
  };

  // if submittedData exists -> Screen 2
  if (submittedData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>FORM</Text>
        </View>

        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Submitted Details</Text>
          <Text style={styles.summaryText}>
            First Name: {submittedData.firstName}
          </Text>
          <Text style={styles.summaryText}>
            Last Name: {submittedData.lastName}
          </Text>
          <Text style={styles.summaryText}>Email: {submittedData.email}</Text>
          <Text style={styles.summaryText}>Phone: {submittedData.phone}</Text>
          <Text style={styles.summaryText}>Gender: {submittedData.gender}</Text>
          <Text style={styles.summaryText}>
            Password: {submittedData.password}
          </Text>

          <TouchableOpacity
            style={[styles.button, { marginTop: 30 }]}
            onPress={() => setSubmittedData(null)}
          >
            <Text style={styles.buttonText}>BACK TO FORM</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Screen 1 (form)
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>FORM</Text>
      </View>

      <ScrollView contentContainerStyle={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="First Name"
          value={firstName}
          onChangeText={setFirstName}
        />
        <TextInput
          style={styles.input}
          placeholder="Last Name"
          value={lastName}
          onChangeText={setLastName}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Phone"
          value={phone}
          onChangeText={setPhone}
          keyboardType="number-pad" // opens number keypad
          maxLength={10} // 10 digits
        />

        {/* Gender radio buttons */}
        <View style={styles.genderRow}>
          <Text style={styles.genderLabel}>Gender</Text>
          <View style={styles.genderOptions}>
            <TouchableOpacity
              style={styles.genderOption}
              onPress={() => setGender("Male")}
            >
              <View
                style={[
                  styles.radioOuter,
                  gender === "Male" && styles.radioOuterSelected,
                ]}
              >
                {gender === "Male" && <View style={styles.radioInner} />}
              </View>
              <Text>Male</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.genderOption}
              onPress={() => setGender("Female")}
            >
              <View
                style={[
                  styles.radioOuter,
                  gender === "Female" && styles.radioOuterSelected,
                ]}
              >
                {gender === "Female" && <View style={styles.radioInner} />}
              </View>
              <Text>Female</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>SUBMIT</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingVertical: 16,
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  formContainer: {
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 12,
  },
  genderRow: {
    marginBottom: 12,
  },
  genderLabel: {
    marginBottom: 6,
    fontSize: 16,
  },
  genderOptions: {
    flexDirection: "row",
    alignItems: "center",
  },
  genderOption: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#000",
    marginRight: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  radioOuterSelected: {
    borderColor: "#000",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#000",
  },
  button: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#000",
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "bold",
  },
  summaryContainer: {
    padding: 16,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  summaryText: {
    fontSize: 16,
    marginBottom: 8,
  },
});
