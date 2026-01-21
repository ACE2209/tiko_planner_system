import React from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Image,
    Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function RegisterScreen() {
    return (
        <View style={styles.container}>
            {/* ===== HEADER ===== */}
            <View style={styles.header}>
                <View style={styles.logoWrapper}>
                    <Image
                        source={require('../../assets/leftLogo.png')}
                        style={styles.logo}
                    />
                </View>
            </View>

            {/* ===== CENTER FORM ===== */}
            <View style={styles.center}>
                <View style={styles.card}>
                    <Text style={styles.title}>Create your account</Text>

                    {/* Full name */}
                    <Text style={styles.label}>Full Name</Text>
                    <View style={styles.inputWrapper}>
                        <Ionicons name="person-outline" size={18} color="#7baea6" />
                        <TextInput
                            placeholder="John Doe"
                            style={styles.input}
                            placeholderTextColor="#9ca3af"
                        />
                    </View>

                    {/* Email */}
                    <Text style={styles.label}>Your Email</Text>
                    <View style={styles.inputWrapper}>
                        <Ionicons name="mail-outline" size={18} color="#7baea6" />
                        <TextInput
                            placeholder="john@example.com"
                            style={styles.input}
                            keyboardType="email-address"
                            placeholderTextColor="#9ca3af"
                        />
                    </View>

                    {/* Password */}
                    <Text style={styles.label}>Password</Text>
                    <View style={styles.inputWrapper}>
                        <Ionicons name="lock-closed-outline" size={18} color="#7baea6" />
                        <TextInput
                            placeholder="••••••••"
                            secureTextEntry
                            style={styles.input}
                            placeholderTextColor="#9ca3af"
                        />
                        <Ionicons name="eye-outline" size={18} color="#7baea6" />
                    </View>

                    {/* Button */}
                    <TouchableOpacity style={styles.nextBtn}>
                        <Text style={styles.nextText}>Next Step →</Text>
                    </TouchableOpacity>

                    <Text style={styles.footerText}>
                        Already have an account?{' '}
                        <Text style={styles.loginLink}>Login</Text>
                    </Text>

                    <Text style={styles.orText}>OR SIGN UP WITH</Text>

                    <View style={styles.socialRow}>
                        <TouchableOpacity style={styles.socialBtn}>
                            <Text>Google</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* ===== FOOTER ===== */}
            <Text style={styles.copyright}>
                © 2026 TIKO Planner. Helping mentors and students connect with pincher-perfect timing.
            </Text>
        </View>
    );
}

/* ===== STYLES ===== */
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eaf8f6',
    },

    /* Header */
    header: {
        height: 64,
        justifyContent: 'center',
        paddingHorizontal: 24,
    },

    logoWrapper: {
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 180,
    },

    logo: {
        width: 36,
        height: 36,
        resizeMode: 'contain',
        transform: [{ scale: 6 }],
    },

    /* Center */
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    /* Card */
    card: {
        width: width > 520 ? 420 : '90%',
        backgroundColor: '#fff',
        borderRadius: 28,
        padding: 24,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 8,
    },

    step: {
        color: '#53c6b2',
        fontSize: 12,
        fontWeight: '600',
        marginBottom: 8,
    },

    progressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },

    progressBarBg: {
        flex: 1,
        height: 6,
        backgroundColor: '#e5f3f1',
        borderRadius: 999,
        marginRight: 12,
    },

    progressBarFill: {
        width: '50%',
        height: '100%',
        backgroundColor: '#53c6b2',
        borderRadius: 999,
    },

    percent: {
        fontSize: 12,
        color: '#53c6b2',
        fontWeight: '600',
    },

    title: {
        fontSize: 22,
        fontWeight: '700',
        marginBottom: 20,
    },

    label: {
        fontSize: 13,
        fontWeight: '500',
        marginBottom: 6,
        color: '#374151',
    },

    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#d1f0eb',
        borderRadius: 14,
        paddingHorizontal: 12,
        marginBottom: 16,
        backgroundColor: '#f9fefe',
    },

    input: {
        flex: 1,
        paddingVertical: 12,
        marginHorizontal: 8,
    },

    nextBtn: {
        backgroundColor: '#53c6b2',
        paddingVertical: 16,
        borderRadius: 999,
        alignItems: 'center',
        marginTop: 8,
    },

    nextText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },

    footerText: {
        textAlign: 'center',
        marginTop: 16,
        color: '#6b7280',
    },

    loginLink: {
        color: '#53c6b2',
        fontWeight: '600',
    },

    orText: {
        textAlign: 'center',
        marginVertical: 16,
        color: '#9ca3af',
        fontSize: 12,
    },

    socialRow: {
        flexDirection: 'row',
        gap: 12,
    },

    socialBtn: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },

    /* Footer */
    copyright: {
        fontSize: 11,
        color: '#6b7280',
        textAlign: 'center',
        paddingVertical: 16,
    },
});
