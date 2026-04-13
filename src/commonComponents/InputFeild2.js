import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Image } from 'react-native';
import colors from '../assets/styles/Colors';

const InputField2 = ({
  label,
  placeholder,
  value,
  onChangeText,
  multiline = false,
  numberOfLines = 1,
  keyboardType = 'default',
  prefixIcon = null,
  error = null,
  required = false,
  editable = true,
  style = {},
  inputStyle = {},
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.wrapper, style]}>
      {label ? (
        <Text style={styles.label}>
          {label}
          {required ? <Text style={styles.required}> *</Text> : null}
        </Text>
      ) : null}
      <View
        style={[
          styles.inputContainer,
          multiline && styles.multilineContainer,
          focused && styles.inputContainerFocused,
          error && styles.inputContainerError,
          !editable && styles.inputContainerDisabled,
        ]}
      >
        {prefixIcon ? <View style={styles.prefixIcon}>{
          <Image
            source={prefixIcon}
            style={styles.img}
            resizeMode='contain'
            tintColor={colors.inputIcon}
          />
          // prefixIcon
        }</View> : null}
        <TextInput
          style={[
            styles.input,
            multiline && styles.multilineInput,
            prefixIcon ? styles.inputWithPrefix : null,
            inputStyle,
          ]}
          placeholder={placeholder}
          placeholderTextColor={colors.textPlaceholder}
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          numberOfLines={multiline ? numberOfLines : 1}
          keyboardType={keyboardType}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          editable={editable}
          textAlignVertical={multiline ? 'top' : 'center'}
        />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.labelText,
    marginBottom: 6,
  },
  required: {
    color: colors.inputText,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'transparent',
    paddingHorizontal: 14,
    minHeight: 48,
  },
  multilineContainer: {
    alignItems: 'flex-start',
    minHeight: 90,
    paddingTop: 12,
    paddingBottom: 12,
  },
  inputContainerFocused: {
    borderColor: colors.inputBorderFocus,
    backgroundColor: '#F8F9FF',
  },
  inputContainerError: {
    borderColor: colors.errorRed,
  },
  inputContainerDisabled: {
    opacity: 0.6,
  },
  prefixIcon: {
    width: 20,
    height: 20
  },
  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  multilineInput: {
    paddingTop: 0,
  },
  inputWithPrefix: {
    marginLeft: 4,
  },
  error: {
    marginTop: 4,
    fontSize: 12,
    color: colors.errorRed,
  },
});

export default InputField2;
