import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, Image } from 'react-native';
import Colors from '../assets/styles/Colors';
import homeStyles from '../assets/styles/HomeStyles';
import { Images } from '../assets/styles/Images';

const SearchBar = ({
    value,
    onChangeText,
    placeholder = 'Search...',
    containerStyle = {},
}) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View
            style={[
                homeStyles.searchContainer,
                isFocused && styles.focused,
                containerStyle,
            ]}
        >
            <View style={homeStyles.searchIcon}>
                <Image source={Images.search} style={homeStyles.img} />
            </View>
            <TextInput
                style={homeStyles.searchInput}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={Colors.searchIcon}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                returnKeyType="search"
                selectionColor={Colors.primary}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    focused: {
        borderColor: Colors.primary,
    },
});

export default SearchBar;
