import React from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { Images } from '../../../../assets/styles/Images';
import Colors from '../../../../assets/styles/Colors';
import styles from '../styles';
import { formatDate } from '../../../../utils/generalHelper';
import BackOnlineToast from '../../../../commonComponents/BackOnlineToast';
import { spacing } from '../../../../assets/styles/CommonStyles';


const STATUS_COLOR = {
    active: Colors.activeGreen,
    Active: Colors.activeGreen,
    pending: Colors.badgePendingDot,
    Pending: Colors.badgePendingDot,
    completed: Colors.activeGreen,
    Completed: Colors.activeGreen,
};



const InfoCard = ({ icon, label, value, color, bgColor }) => (
    <View style={styles.infoCard}>
        <View style={[styles.imgIconWrapper, { backgroundColor: bgColor || Colors.iconLocationBg }]}>
            <View style={styles.imgIcon}>
                <Image
                    source={icon || Images.loc}
                    style={styles.img}
                    tintColor={color}
                />
            </View>
        </View>
        <Text style={styles.infoCardLabel}>{label}</Text>
        <Text style={styles.infoCardValue}>{value}</Text>
    </View>
);

const OverViewTab = ({ job = {} }) => {
    const statusColor = STATUS_COLOR[job.status] ?? Colors.badgePendingDot;

    return (
        <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
        >

            <View style={styles.budgetCard}>
                <View style={styles.statusBadge}>
                    <View style={styles.statusDot}>
                        <Image
                            source={Images.dot}
                            style={styles.img}
                            tintColor={statusColor}
                        />
                    </View>
                    <Text style={[styles.statusText, { color: statusColor }]}>
                        {/* Capitalise first letter for display */}
                        {job.status
                            ? job.status.charAt(0).toUpperCase() + job.status.slice(1)
                            : 'Unknown'}
                    </Text>
                </View>
                <Text style={styles.budgetLabel}>Total Budget</Text>
                <Text style={styles.budgetAmount}>{job.budget || '—'}</Text>
            </View>
            <View style={styles.infoRow}>
                <InfoCard
                    icon={Images.loc}
                    label="Location"
                    value={job.location || '—'}
                    color={Colors.badgeActiveDot}
                    bgColor={Colors.badgeActiveBg}
                />
                <InfoCard
                    icon={Images.clock}
                    label="Started"
                    value={formatDate(job.startDate) || '—'}
                    color={Colors.badgePendingDot}
                    bgColor={Colors.badgePendingBg}
                />
            </View>
            <View style={styles.detailCard}>
                <View style={styles.detailCardHeader}>
                    <View style={styles.imgIcon}>
                        <Image
                            source={Images.profile}
                            style={styles.img}
                            tintColor={Colors.badgeCompletedText}
                        />
                    </View>
                    <Text style={styles.detailCardTitle}>Client Information</Text>
                </View>
                <Text style={styles.detailCardBody}>{job.client || '—'}</Text>
            </View>
            <View style={styles.detailCard}>
                <Text style={styles.detailCardTitle}>Description</Text>
                <Text style={[styles.detailCardBody, styles.descriptionText]}>
                    {job.description?.trim() || 'No description provided.'}
                </Text>
            </View>
            <BackOnlineToast containerStyle={{ marginTop: spacing.sm }} />

        </ScrollView>
    );
};

export default OverViewTab;