package com.biotrack.core.enums;

public enum AttendanceStatus {
    PRESENT,
    ABSENT,
    LATE,
    HALF_DAY,
    MISMATCH,        // If biometric verification fails
    SUSPICIOUS       // If anti-spoofing flags it
}
