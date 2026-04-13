import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Image, Text } from 'react-native';
import DatePicker from 'react-native-date-picker';
import { Images } from '../assets/styles/Images';
import Colors from '../assets/styles/Colors';

const CustomDatePicker = ({
    value,
    onChange,
    placeholder = 'Select Date',
}) => {
    const [open, setOpen] = useState(false);

    const formattedDate =
        value && !isNaN(new Date(value))
            ? new Date(value).toLocaleDateString('en-GB')
            : '';

    return (
        <View>
            {/* Input Field with Icon */}
            <Text style={styles.label}>Start Date</Text>
            <TouchableOpacity onPress={() => setOpen(true)}>
                <View style={styles.inputContainer}>
                    <View style={styles.icon}>
                        <Image
                            source={Images.calender}
                            style={styles.img}
                        />
                    </View>
                    <TextInput
                        style={styles.input}
                        placeholder={placeholder}
                        placeholderTextColor={Colors.textPlaceholder}
                        value={formattedDate}
                        editable={false}
                        pointerEvents="none"
                    />
                </View>
            </TouchableOpacity>
            <DatePicker
                modal
                open={open}
                date={value && !isNaN(new Date(value)) ? new Date(value) : new Date()}
                mode="date"
                onConfirm={(date) => {
                    setOpen(false);
                    onChange(date);
                }}
                onCancel={() => setOpen(false)}
            />
        </View>
    );
};

export default CustomDatePicker;

const styles = StyleSheet.create({
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.inputBackground,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: 'transparent',
        paddingHorizontal: 14,
        minHeight: 48,
    },
    label: {
        fontSize: 13,
        fontWeight: '500',
        color: Colors.labelText,
        marginBottom: 6,
    },
    icon: {
        height: 20,
        width: 20,
        marginRight: 8,
    },
    img: {
        height: '100%',
        width: '100%',
        resizeMode: 'contain',
    },
    input: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 16,
    },
});