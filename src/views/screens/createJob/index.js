import React, { useState, useRef, useMemo } from 'react';
import {
  View,
  ScrollView,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NetInfo from '@react-native-community/netinfo';

import Header from '../../../commonComponents/InternalHeader';
import SectionCard from '../../../commonComponents/SectionCard';
import InputField from '../../../commonComponents/InputFeild2';
import Button from '../../../commonComponents/Button2';
import CustomDatePicker from '../../../commonComponents/CustomDatePicker';
import CustomDropdown from '../../../commonComponents/customDropdown';

import colors from '../../../assets/styles/Colors';
import { Images } from '../../../assets/styles/Images';
import styles from './styles';

import {
  createJobLocal,
  updateJobLocal,
  markJobSynced,
  markJobFailed,
} from '../../../database/jobService';
import { createJobAPI, updateJobAPI } from '../../../api/jobApi';


const STATUS_OPTIONS = [
  { label: 'Pending', value: 'pending' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];


const findStatusOption = (value) =>
  STATUS_OPTIONS.find((opt) => opt.value === value) ?? null;


const validate = ({ jobTitle, clientName, city, budget }) => {
  const errors = {};
  if (!jobTitle.trim()) errors.jobTitle = 'Job title is required';
  if (!clientName.trim()) errors.clientName = 'Client name is required';
  if (!city.trim()) errors.city = 'City is required';
  if (!budget.trim()) errors.budget = 'Budget is required';
  return errors;
};


const CreateJobScreen = ({ navigation, route }) => {

  const existingJob = route?.params?.job ?? null;
  const isEditMode = !!existingJob;


  const initialForm = useMemo(() => ({
    jobTitle: existingJob?.title ?? '',
    description: existingJob?.description ?? '',
    clientName: existingJob?.client_name ?? '',
    city: existingJob?.city ?? '',
    budget: existingJob?.budget ?? '',
    startDate: existingJob?.start_date ?? '',
    selectedStatus: findStatusOption(existingJob?.job_status ?? ''),
  }), [existingJob]);

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const descriptionRef = useRef(null);
  const clientNameRef = useRef(null);
  const cityRef = useRef(null);
  const budgetRef = useRef(null);
  const scrollRef = useRef(null);

  const setField = (field) => (value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };


  const handleSubmit = async () => {
    const newErrors = validate(form);
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);


    const jobData = {
      title: form.jobTitle,
      description: form.description,
      clientName: form.clientName,
      city: form.city,
      budget: form.budget,
      startDate: form.startDate,
      jobStatus: form.selectedStatus?.value ?? 'pending',
    };

    try {
      if (isEditMode) {

        const localId = existingJob.id;
        updateJobLocal(localId, jobData);

        const net = await NetInfo.fetch();
        if (net.isConnected && net.isInternetReachable) {
          try {
            if (existingJob.server_id) {
              const response = await updateJobAPI(existingJob.server_id, jobData);
              const serverId =
                response?.data?.data?._id ??
                response?.data?.id ??
                existingJob.server_id;
              markJobSynced(localId, serverId);
              console.log('✅ Job updated on server:', serverId);
            } else {
              const response = await createJobAPI({ ...jobData, id: localId });
              const serverId =
                response?.data?.data?._id ??
                response?.data?.id ??
                null;
              markJobSynced(localId, serverId);
              console.log('✅ Job pushed to server after edit:', serverId);
            }
          } catch (apiErr) {
            markJobFailed(localId);
            console.warn('⚠️  Edit API failed, will retry:', apiErr?.message);
          }
        } else {
          console.log('📴 Offline — edit saved locally');
        }

        Alert.alert('Success', 'Job updated successfully!', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);

      } else {
        const localId = createJobLocal(jobData);

        const net = await NetInfo.fetch();
        if (net.isConnected && net.isInternetReachable) {
          try {
            const response = await createJobAPI({ ...jobData, id: localId });
            const serverId =
              response?.data?.data?._id ??
              response?.data?.id ??
              null;
            markJobSynced(localId, serverId);
            console.log('✅ Job synced on create:', serverId);
          } catch (apiErr) {
            markJobFailed(localId);
            console.warn('⚠️  Create API failed, will retry:', apiErr?.message);
          }
        } else {
          console.log('📴 Offline — job saved locally');
        }

        Alert.alert('Success', 'Job created successfully!', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      }
    } catch (dbError) {
      console.error('❌ DB error:', dbError);
      Alert.alert('Error', 'Could not save the job. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      <Header
        title={isEditMode ? 'Edit Job' : 'Create New Job'}
        subtitle={isEditMode ? 'Update the details below' : 'Fill in the details below'}
        onBack={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <SectionCard title="Job Details" icon={Images.bag} iconColor={colors.badgeCompletedText}>
            <InputField
              label="Job Title"
              required
              placeholder="e.g., Kitchen Renovation"
              value={form.jobTitle}
              onChangeText={setField('jobTitle')}
              error={errors.jobTitle}
              returnKeyType="next"
              onSubmitEditing={() => descriptionRef.current?.focus()}
              blurOnSubmit={false}
            />
            <InputField
              ref={descriptionRef}
              label="Description"
              placeholder="Add job description..."
              value={form.description}
              onChangeText={setField('description')}
              multiline
              numberOfLines={4}
              style={{ marginBottom: 0 }}
              returnKeyType="next"
              onSubmitEditing={() => clientNameRef.current?.focus()}
              blurOnSubmit={false}
            />
          </SectionCard>
          <SectionCard title="Client Info" icon={Images.profile} iconColor={colors.badgeActiveText}>
            <InputField
              ref={clientNameRef}
              label="Client Name"
              required
              placeholder="e.g., John Smith"
              value={form.clientName}
              onChangeText={setField('clientName')}
              error={errors.clientName}
              returnKeyType="next"
              onSubmitEditing={() => cityRef.current?.focus()}
              blurOnSubmit={false}
            />
            <InputField
              ref={cityRef}
              label="City"
              required
              placeholder="e.g., San Francisco"
              value={form.city}
              onChangeText={setField('city')}
              prefixIcon={Images.loc}
              error={errors.city}
              style={{ marginBottom: 0 }}
              returnKeyType="next"
              onSubmitEditing={() => budgetRef.current?.focus()}
              blurOnSubmit={false}
            />
          </SectionCard>
          <SectionCard
            title="Budget & Timeline"
            icon={Images.dollar}
            iconColor={colors.badgePendingText}
          >
            <InputField
              ref={budgetRef}
              label="Budget (USD)"
              required
              placeholder="0"
              value={form.budget}
              onChangeText={setField('budget')}
              keyboardType="numeric"
              prefixIcon={Images.dollar}
              error={errors.budget}
              returnKeyType="done"
              onFocus={() =>
                setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 300)
              }
            />

            <CustomDatePicker
              value={form.startDate ? new Date(form.startDate) : null}
              onChange={(selectedDate) => {
                const formatted = selectedDate.toISOString();
                setForm((prev) => ({ ...prev, startDate: formatted }));
              }}
              placeholder="DD / MM / YYYY"
            />
            <CustomDropdown
              dropdownArr={STATUS_OPTIONS}
              value={form.selectedStatus}
              onChange={(selectedItem) => {
                setForm((prev) => ({ ...prev, selectedStatus: selectedItem }));
              }}
            />
          </SectionCard>

          <View style={styles.buttonWrapper}>
            <Button
              title={
                loading
                  ? isEditMode ? 'Updating…' : 'Saving…'
                  : isEditMode ? 'Update Job' : 'Create Job'
              }
              onPress={handleSubmit}
              disabled={loading}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreateJobScreen;