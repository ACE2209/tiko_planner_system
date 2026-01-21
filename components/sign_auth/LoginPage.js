import React, { useRef, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Image,
    Animated,
    Easing,
    useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
    const navigation = useNavigation();
    const { width, height } = useWindowDimensions();
    const isDesktop = width >= 768;

    const FORM_WIDTH = 520;
    const bannerWidth = width - FORM_WIDTH;

    const scrollRef = useRef(null);
    const scrollX = useRef(new Animated.Value(0)).current;
    const currentIndex = useRef(0);

    const banners = [
        require('../../assets/login_page/banner1.png'),
        require('../../assets/login_page/banner2.png'),
        require('../../assets/login_page/banner3.png'),
        require('../../assets/login_page/banner4.png'),

    ];

    useEffect(() => {
        if (!isDesktop) return;

        const interval = setInterval(() => {
            currentIndex.current =
                (currentIndex.current + 1) % banners.length;

            Animated.timing(scrollX, {
                toValue: currentIndex.current * bannerWidth,
                duration: 900,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: false,
            }).start();
        }, 3500);

        return () => clearInterval(interval);
    }, [bannerWidth, isDesktop]);

    useEffect(() => {
        const listener = scrollX.addListener(({ value }) => {
            scrollRef.current?.scrollTo({ x: value, animated: false });
        });

        return () => scrollX.removeListener(listener);
    }, []);

    return (
        <View style={styles.container}>
            {isDesktop && (
                <Animated.ScrollView
                    ref={scrollRef}
                    horizontal
                    pagingEnabled
                    scrollEnabled={false}
                    showsHorizontalScrollIndicator={false}
                    style={{ width: bannerWidth }}
                >
                    {banners.map((img, index) => (
                        <Image
                            key={index}
                            source={img}
                            style={{ width: bannerWidth, height }}
                            resizeMode="cover"
                        />
                    ))}
                </Animated.ScrollView>
            )}

            <View style={styles.right}>
                <View style={styles.formWrapper}>
                    <Text style={styles.logo}>🦀 TIKO planner</Text>

                    <Text style={styles.heading}>Welcome back 👋</Text>
                    <Text style={styles.subheading}>
                        Let’s get you back to your learning plan
                    </Text>

                    <TextInput
                        placeholder="Email"
                        style={styles.input}
                        placeholderTextColor="#aaa"

                    />

                    <View style={styles.passwordWrapper}>
                        <TextInput
                            placeholder="Password"
                            secureTextEntry
                            style={styles.passwordInput}
                            placeholderTextColor="#aaa"
                        />
                        <Ionicons name="eye-outline" size={20} color="#777" />
                    </View>

                    <View style={styles.forgotWrapper}>
                        <Text
                            style={styles.forgotText}
                            onPress={() => navigation.navigate('ForgotPassword')}
                        >
                            Forgot password?
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.loginBtn}>
                        <Text style={styles.loginText}>Login</Text>
                    </TouchableOpacity>

                    <Text style={styles.signup}>
                        New to TIKO?{' '}
                        <Text
                            style={styles.signupLink}
                            onPress={() => navigation.navigate('Register')}
                        >
                            Sign Up
                        </Text>
                    </Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, flexDirection: 'row', backgroundColor: '#fff' },
    right: { width: 520, justifyContent: 'center', padding: 32 },
    formWrapper: { maxWidth: 420, alignSelf: 'center', width: '100%' },

    logo: { fontSize: 18, fontWeight: '600', marginBottom: 32 },
    heading: { fontSize: 26, fontWeight: '700' },
    subheading: { color: '#666', marginBottom: 24 },

    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 12,
        padding: 14,
        marginBottom: 16,
    },

    passwordWrapper: {
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 12,
        paddingHorizontal: 14,
        alignItems: 'center',
        marginBottom: 24,
    },

    passwordInput: { flex: 1, paddingVertical: 14 },

    forgotWrapper: {
        alignItems: 'flex-end',
        marginBottom: 24,
    },

    forgotText: {
        fontSize: 13,
        color: '#5ac88f',
        fontWeight: '500',
    },


    loginBtn: {
        backgroundColor: '#9ee6b8',
        paddingVertical: 16,
        borderRadius: 999,
        alignItems: 'center',
        marginBottom: 24,
    },

    loginText: { fontWeight: '600' },

    signup: { textAlign: 'center', color: '#555' },
    signupLink: {
        color: '#5ac88f',
        fontWeight: '600',
        textDecorationLine: 'underline',
    },
});
