import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Colors from '../assets/styles/Colors';
import homeStyles from '../assets/styles/HomeStyles';
import StatusBadge from './StatusBadge';
import { Images } from '../assets/styles/Images';

const MetaItem = ({ icon, iconBgStyle, value }) => (
  <View style={homeStyles.jobMetaItem}>
    <View style={[homeStyles.metaIconContainer, iconBgStyle]}>
      <View style={homeStyles.metaIcon}>
        <Image
          source={icon}
          style={homeStyles.img}
        />
      </View>
    </View>
    <Text style={homeStyles.metaValueText}>{value}</Text>
  </View>
);

const JobCard = ({ job, onPress }) => {
  const { title, client, amount, location, startDate, status } = job;
  
  const formatDate = (date) => {
    if (!date) return '';

    const d = new Date(date);

    return d.toLocaleDateString('en-US', {
      month: 'long',
      day: '2-digit',
      year: 'numeric',
    });
  };


  return (
    <TouchableOpacity
      style={homeStyles.jobCard}
      onPress={() => onPress && onPress(job)}
      activeOpacity={0.88}
    >
      {/* Title row */}
      <View style={homeStyles.jobCardHeader}>
        <Text style={homeStyles.jobTitle} numberOfLines={1}>
          {title}
        </Text>
        <StatusBadge status={status} />
      </View>

      {/* Client */}
      <Text style={homeStyles.jobClient}>{client}</Text>

      {/* Amount + Location */}
      <View style={homeStyles.jobMetaRow}>
        <MetaItem
          icon={Images.dollar}
          iconBgStyle={homeStyles.dollarIconBg}
          value={amount}
        />
        <MetaItem
          icon={Images.loc}
          iconBgStyle={homeStyles.locationIconBg}
          value={location}
        />
      </View>

      {/* Divider */}
      <View style={homeStyles.divider} />

      {/* Start date */}
      <View style={homeStyles.jobDateRow}>
        <View style={homeStyles.metaIcon}>
          <Image
            source={Images.clock}
            style={homeStyles.img}
          />
        </View>
        <Text style={homeStyles.jobDateText}>Started {formatDate(startDate)}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default JobCard;
