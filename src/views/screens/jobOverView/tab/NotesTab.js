import React, { useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator, Keyboard, TextInput } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';
import InputField from '../../../../commonComponents/InputFeild2';
import colors from '../../../../assets/styles/Colors';
import { spacing } from '../../../../assets/styles/CommonStyles';
import BackOnlineToast from '../../../../commonComponents/BackOnlineToast';
import { createNoteLocal, getNotesByJobId, updateNoteLocal, } from '../../../../services/noteservice';
import { syncPendingJobs } from '../../../../services/syncService';
import { getRelativeTime } from '../../../../utils/generalHelper';


const SYNC_BADGE = {
    pending: { label: '🕐 Pending', color: '#d97706' },
    synced: { label: '✅ Synced', color: '#16a34a' },
    failed: { label: '❌ Failed', color: '#dc2626' },
};


const NoteItem = ({ note, onEdit }) => {
    const badge = SYNC_BADGE[note.sync_status] ?? SYNC_BADGE.pending;
    const displayTime = note.updated_at
        ? getRelativeTime(note.updated_at)
        : 'Just now';

    return (
        <View style={styles.noteCard}>
            <View style={styles.noteLeftBar} />
            <View style={styles.noteContent}>
                <Text style={styles.noteText}>{note.text}</Text>
                <View style={styles.noteFooter}>
                    <View style={styles.noteTimeRow}>
                        <Text style={styles.clockIcon}>🕐</Text>
                        <Text style={styles.noteTime}>{displayTime}</Text>
                    </View>
                    <View style={styles.noteRightRow}>
                        <TouchableOpacity
                            onPress={onEdit}
                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                        >
                            <Text style={styles.editButton}>Edit</Text>
                        </TouchableOpacity>
                        <Text style={[styles.syncBadge, { color: badge.color }]}>
                            {badge.label}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
};


const NotesTab = ({ jobId }) => {
    const [noteText, setNoteText] = useState('');
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [editingNote, setEditingNote] = useState(null);


    const triggerRef = useRef(null);
    const scrollRef = useRef(null);

    const loadNotes = useCallback(() => {
        try {
            if (!jobId) return;
            const data = getNotesByJobId(jobId);
            setNotes(data);
        } catch (err) {
            console.error('❌ loadNotes error:', err);
        } finally {
            setLoading(false);
        }
    }, [jobId]);

    const trySyncing = useCallback(async () => {
        try {
            const state = await NetInfo.fetch();
            if (state.isConnected && state.isInternetReachable !== false) {
                await syncPendingJobs();
                loadNotes();
            }
        } catch (err) {
            console.error('❌ trySyncing error (NotesTab):', err);
        }
    }, [loadNotes]);

    useFocusEffect(
        useCallback(() => {
            loadNotes();
            trySyncing();
        }, [loadNotes, trySyncing]),
    );

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            if (state.isConnected && state.isInternetReachable !== false) {
                syncPendingJobs().then(loadNotes).catch(console.error);
            }
        });
        return () => unsubscribe();
    }, [loadNotes]);

    const handleEditPress = (note) => {
        setEditingNote(note);
        setNoteText(note.text);

        scrollRef.current?.scrollTo({ y: 0, animated: true });

        setTimeout(() => {
            triggerRef.current?.focus();
        }, 300);
    };

    const handleCancelEdit = () => {
        setEditingNote(null);
        setNoteText('');
        Keyboard.dismiss();
    };


    const handleSaveNote = async () => {
        const trimmed = noteText.trim();
        if (!trimmed || !jobId) return;

        setSaving(true);

        // ✅ Dismiss keyboard immediately when save is tapped
        Keyboard.dismiss();

        try {
            if (editingNote) {
                updateNoteLocal(editingNote.id, trimmed);
                setEditingNote(null);
            } else {
                createNoteLocal(jobId, trimmed);
            }

            setNoteText('');
            loadNotes();

            const net = await NetInfo.fetch();
            if (net.isConnected && net.isInternetReachable !== false) {
                await syncPendingJobs();
                loadNotes();
            }
        } catch (err) {
            console.error('❌ handleSaveNote error:', err);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="small" color={colors.primary} />
            </View>
        );
    }

    return (
        <ScrollView
            ref={scrollRef}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
        >
            <View style={styles.addNoteCard}>

                {editingNote && (
                    <View style={styles.editHeader}>
                        <Text style={styles.editHeaderText}>Editing Note</Text>
                        <TouchableOpacity onPress={handleCancelEdit} activeOpacity={0.7}>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                )}
                <TextInput
                    ref={triggerRef}
                    style={styles.hiddenInput}
                    value=""
                    onChangeText={() => { }}
                    showSoftInputOnFocus={true}
                />
                <InputField
                    placeholder={editingNote ? 'Update your note...' : 'Add a new note...'}
                    value={noteText}
                    onChangeText={setNoteText}
                    multiline
                    numberOfLines={3}
                    style={styles.noteInput}
                />

                <TouchableOpacity
                    style={[
                        styles.addNoteButton,
                        editingNote && styles.updateNoteButton,
                        saving && styles.addNoteButtonDisabled,
                    ]}
                    onPress={handleSaveNote}
                    activeOpacity={0.82}
                    disabled={saving}
                >
                    {saving
                        ? <ActivityIndicator size="small" color={colors.white} />
                        : <Text style={styles.addNoteButtonText}>
                            {editingNote ? '✓ Update Note' : '+ Add Note'}
                        </Text>
                    }
                </TouchableOpacity>
            </View>
            {notes.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyIcon}>📋</Text>
                    <Text style={styles.emptyText}>No notes yet. Add your first note above.</Text>
                </View>
            ) : (
                notes.map((note) => (
                    <NoteItem
                        key={note.id.toString()}
                        note={note}
                        onEdit={() => handleEditPress(note)}
                    />
                ))
            )}

            <BackOnlineToast containerStyle={{ marginTop: spacing.sm }} />
        </ScrollView>
    );
};


const styles = StyleSheet.create({
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 30,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 60,
    },

    hiddenInput: {
        height: 0,
        opacity: 0,
        position: 'absolute',
    },

    addNoteCard: {
        backgroundColor: colors.cardBackground,
        borderRadius: 18,
        padding: 14,
        marginBottom: 14,
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    editHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    editHeaderText: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    cancelText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#6B7280',
    },
    noteInput: {
        marginBottom: 10,
    },
    addNoteButton: {
        backgroundColor: colors.primary,
        borderRadius: 30,
        paddingVertical: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    updateNoteButton: {
        backgroundColor: '#065F46',
    },
    addNoteButtonDisabled: {
        opacity: 0.6,
    },
    addNoteButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.white,
    },
    noteCard: {
        flexDirection: 'row',
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        marginBottom: 12,
        overflow: 'hidden',
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 1,
    },
    noteLeftBar: {
        width: 4,
        backgroundColor: colors.noteLeftBorder,
        borderTopLeftRadius: 16,
        borderBottomLeftRadius: 16,
    },
    noteContent: {
        flex: 1,
        padding: 16,
    },
    noteText: {
        fontSize: 14,
        color: colors.textPrimary,
        lineHeight: 20,
        fontWeight: '400',
        marginBottom: 8,
    },
    noteFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    noteTimeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    clockIcon: {
        fontSize: 12,
    },
    noteTime: {
        fontSize: 11,
        color: colors.textSecondary,
    },
    noteRightRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    editButton: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.primary,
    },
    syncBadge: {
        fontSize: 11,
        fontWeight: '500',
    },
    emptyContainer: {
        alignItems: 'center',
        paddingVertical: 40,
        gap: 8,
    },
    emptyIcon: {
        fontSize: 36,
    },
    emptyText: {
        fontSize: 14,
        color: colors.textSecondary,
        textAlign: 'center',
    },
});

export default NotesTab;