import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
} from 'react-native';
import { Images } from '../assets/styles/Images';
import Colors from '../assets/styles/Colors';

const CustomDropdown = ({
    label = 'Status',
    placeholder = 'Select Status',
    dropdownArr = [],
    value = null,   // expects { label, value } object or null
    onChange,
}) => {
 
    const [selected, setSelected] = useState(value);
    const [visible, setVisible] = useState(false);

    React.useEffect(() => {
        setSelected(value);
    }, [value]);

    const handleSelect = (item) => {
        setSelected(item);
        setVisible(false);
        onChange?.(item);
    };

    return (
        <View style={styles.wrapper}>
            {label ? <Text style={styles.label}>{label}</Text> : null}

            {/* Trigger */}
            <TouchableOpacity
                style={styles.dropdownBox}
                onPress={() => setVisible(!visible)}
                activeOpacity={0.8}
            >
                <Text style={selected ? styles.selectedText : styles.placeholderText}>
                    {selected?.label ?? placeholder}
                </Text>
                <View style={styles.arrow} >
                    <Image
                        source={visible ? Images.arrowUp : Images.arrowDown}
                        style={styles.img}
                        tintColor={Colors.textPlaceholder}
                    />
                </View>
            </TouchableOpacity>

            {/* Inline dropdown list */}
            {visible && (
                <View style={styles.dropdown}>
                    {dropdownArr.map((item, index) => (
                        <TouchableOpacity
                            key={item.value}
                            style={[
                                styles.option,
                                selected?.value === item.value && styles.activeOption,
                                index === dropdownArr.length - 1 && styles.lastOption,
                            ]}
                            onPress={() => handleSelect(item)}
                            activeOpacity={0.7}
                        >
                            <Text
                                style={[
                                    styles.optionText,
                                    selected?.value === item.value && styles.activeOptionText,
                                ]}
                            >
                                {item.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        marginTop: 12,
    },
    label: {
        fontSize: 15,
        color: '#6b7280',
        marginBottom: 8,
        fontWeight: '500',
    },
    dropdownBox: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#f1f5f9',
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    arrow: {
        height: 14,
        width: 14,
    },
    img: {
        height: '100%',
        width: '100%',
        resizeMode: 'contain',
    },
    placeholderText: {
        color: '#9ca3af',
        fontSize: 15,
    },
    selectedText: {
        color: '#1f2937',
        fontSize: 15,
        fontWeight: '500',
    },
    dropdown: {
        marginTop: 6,
        backgroundColor: '#fff',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f5f9',
    },
    lastOption: {
        borderBottomWidth: 0,
    },
    activeOption: {
        backgroundColor: '#eff6ff',
    },
    optionText: {
        fontSize: 15,
        color: '#374151',
    },
    activeOptionText: {
        color: '#2563eb',
        fontWeight: '600',
    },
    checkmark: {
        color: '#2563eb',
        fontSize: 15,
        fontWeight: '700',
    },
});

export default CustomDropdown;
