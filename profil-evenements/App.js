import React, { useState } from 'react';
import { View, Text, Image, TextInput, Button, ScrollView, StyleSheet, Pressable, Alert } from 'react-native';

export default function ProfilInteractif() {

    const [nom, setNom] = useState("Ali");
    const [message, setMessage] = useState("Bonjour ");
    const [focusNom, setFocusNom] = useState(false);
    const [focusMessage, setFocusMessage] = useState(false);
    const [scrollY, setScrollY] = useState(0);

    // Exercice 1
    const handlePhotoPress = () => {
        Alert.alert("Photo cliquée !");
    };


    const handlePressAfficher = () => {
        Alert.alert("Profil", `Nom : ${nom}\nMessage : ${message}`);
    };

    // Exercice 2


    const handleLongPress = () => {
        Alert.alert("Appui long", "Vous avez maintenu le bouton.");
    };

    const handleLayout = (event) => {
        const { width, height } = event.nativeEvent.layout;
        console.log("Layout:", width, height);
    };

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            onScroll={(e) => setScrollY(e.nativeEvent.contentOffset.y)}
            scrollEventThrottle={16}
        >
            <View onLayout={handleLayout} style={styles.header}>
                {/* Exercice 1*/}
                <Pressable onPress={handlePhotoPress}>
                    <Image
                        source={{uri: "https://i.pravatar.cc/150?img=5"}}
                        style={styles.avatar}
                    />
                </Pressable>

                <Text style={styles.title}>Profil interactif</Text>
            </View>

            {/* Nom */}
            <Text style={styles.label}>Nom:</Text>
            <TextInput
                style={[styles.input, focusNom && { borderColor: "blue" }]}
                placeholder="Entrez votre nom"
                value={nom}
                onChangeText={setNom}
                onFocus={() => setFocusNom(true)}
                onBlur={() => setFocusNom(false)}
                onSubmitEditing={() => Alert.alert("Validation", "Nom saisi avec succès")}
            />

            {/* Message */}
            <Text style={styles.label}>Message:</Text>
            <TextInput
                style={[styles.input, focusMessage && { borderColor: "blue" }]}
                placeholder="Votre message..."
                value={message}
                onChangeText={setMessage}
                onFocus={() => setFocusMessage(true)}
                onBlur={() => setFocusMessage(false)}
            />

            {/* Exercice 2 : longueur du message */}
            <Text style={styles.helperText}>
                Longueur du message: {message.length} caractères
            </Text>


            <Button
                title="Afficher un message"
                onPress={handlePressAfficher}
            />

            <Pressable
                style={styles.pressable}
                onLongPress={handleLongPress}
                delayLongPress={500}
            >
                <Text style={styles.pressableText}>Appui long ici</Text>
            </Pressable>

            <Text style={styles.scrollInfo}>
                Position du scroll: {scrollY.toFixed(0)} px
            </Text>

        </ScrollView>
    );
}

// ---------------------
// STYLES
// ---------------------
const styles = StyleSheet.create({
    container: {
        padding: 20,
        alignItems: "center",
    },
    header: {
        alignItems: "center",
        marginBottom: 20,
    },
    avatar: {
        width: 150,
        height: 150,
        borderRadius: 75,
        marginBottom: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
    },
    label: {
        alignSelf: "flex-start",
        fontSize: 16,
        marginTop: 10,
    },
    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
    },
    pressable: {
        marginTop: 20,
        backgroundColor: "#007BFF",
        padding: 12,
        borderRadius: 8,
    },
    pressableText: {
        color: "white",
        fontWeight: "bold",
    },
    scrollInfo: {
        marginTop: 30,
        fontSize: 14,
        color: "gray",
    },
    helper: {
        marginTop: 8,
    },
    helperText: {
        fontSize: 13,
        color: "gray",
    },
});