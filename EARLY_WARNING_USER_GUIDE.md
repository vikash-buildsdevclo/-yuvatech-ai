# YUVATECH-AI: Early Warning System & Notification Center
## User Guide & Implementation Documentation

---

## Table of Contents
1. [Overview](#overview)
2. [Early Warning System](#early-warning-system)
3. [Notification Center](#notification-center)
4. [Auto Escalation](#auto-escalation)
5. [Integration Guide](#integration-guide)
6. [User Workflows](#user-workflows)
7. [Troubleshooting](#troubleshooting)
8. [API Reference](#api-reference)

---

## Overview

The Early Warning System, Notification Center, and Auto Escalation System provide comprehensive alert management and monitoring capabilities for MPLADS projects. These systems work together to:

- **Detect Issues**: Automatically identify project risks and compliance violations
- **Alert Users**: Notify relevant authorities with critical project information
- **Track Progress**: Monitor alert acknowledgement and resolution
- **Escalate Automatically**: Escalate unresolved alerts to higher authorities based on deadlines
- **Manage Notifications**: Centralized notification hub with full history

### Key Features

✅ **Real-time Alert Detection** - 7 risk factor types monitored  
✅ **Automatic Escalation** - Deadline-based escalation to state/ministry  
✅ **Rich Notifications** - Contextual alerts with evidence and recommendations  
✅ **Dashboard Analytics** - KPIs, trends, severity distribution charts  
✅ **Advanced Filtering** - Search, filter by severity, status, state, type  
✅ **Mobile Responsive** - Full support for desktop, tablet, mobile  
✅ **Export Functionality** - CSV export of alerts for reporting  
✅ **Audit Trail** - Complete escalation history with timestamps  

---

## Early Warning System

### Accessing the Early Warning Center

**Route**: `/early-warning`

**Navigation Options**:
- Main navbar: "Early Warning System" link with "Alert" badge
- Sidebar navigation: Click "Early Warnings" item
- Direct URL: `http://localhost:5173/early-warning`
- From Notification Center: Click "Escalation Notice" notifications

### Dashboard Overview

The Early Warning Dashboard consists of five main sections:

#### 1. KPI Cards (6 metrics)

| Metric | Description | Color |
|--------|-------------|-------|
| Total Active Alerts | Number of alerts requiring action | Red (#ef4444) |
| Critical Alerts | Count of CRITICAL severity alerts | Red |
| High Risk Alerts | Count of HIGH severity alerts | Orange (#f97316) |
| Escalated Alerts | Count of escalated/unresolved alerts | Blue (#3b82f6) |
| Resolved Alerts | Successfully closed alerts | Green (#10b981) |
| Avg Days Overdue | Average deadline miss in days | Purple (#8b5cf6) |

**Usage**: 
- Monitor at-a-glance metrics
- Click cards to filter table to specific metric
- Use to prioritize workload

#### 2. Analytics Charts (4 visualizations)

**Alert Trend (7-day line chart)**
- Shows daily alert count over last week
- Identify patterns and spikes
- Helps assess workload trends

**Severity Distribution (pie chart)**
- CRITICAL (red), HIGH (orange), MEDIUM (yellow), LOW (green)
- Quick visual of alert portfolio composition
- Identify concentration of critical issues

**State-wise Alerts (horizontal bar chart)**
- Top 10 states by alert count
- Identify problem regions
- Resource allocation insights

**Alert Types Distribution (bar chart)**
- Count by alert category
- Understand dominant risk factors
- Helps prioritize monitoring focus

#### 3. Filter & Search Section

```
[Search box] [Severity dropdown] [Status dropdown] [Reset] [Export]
```

**Search**: Filter by project name, alert ID, or project ID  
**Severity Filter**: All, Critical, High, Medium, Low  
**Status Filter**: All statuses or specific (Active, Acknowledged, etc.)  
**Reset Button**: Clear all filters and restore default view  
**Export Button**: Download CSV with current filtered alerts  

#### 4. Alerts Table

**9 Columns**:
1. **Alert ID** - Unique alert identifier (ALR-XXXX-XXXXX)
2. **Project** - Project name with state/district
3. **Alert Type** - Category of issue detected
4. **Risk Score** - 0-100 severity scale with color badge
5. **Severity** - CRITICAL, HIGH, MEDIUM, LOW
6. **Assigned To** - Officer name responsible
7. **Deadline** - Action deadline with days remaining/overdue
8. **Status** - Current alert status (colored badge)
9. **Actions** - 4 icon buttons for quick actions

**Row Coloring**:
- Left border changes color based on severity
- CRITICAL = Red, HIGH = Orange, MEDIUM = Yellow, LOW = Green
- Hover to highlight row

**Action Buttons**:
1. **Eye Icon**: View full project details
2. **Brain Icon**: View AI Explanation (XAI)
3. **Check Icon**: Acknowledge alert (if ACTIVE)
4. **Check Icon**: Resolve alert (if not RESOLVED)

#### 5. Alert Detail Modal

Opened by clicking on a project in the table.

**Sections**:
- **Alert Header**: Project name, alert ID, severity, status badges
- **Alert Information**: Type, risk score, dates
- **Location & Assignment**: State, district, assigned authority and officer
- **Reason**: Full description of why alert was triggered
- **Escalation History**: Timeline of all actions taken
- **Action Buttons**: View Project, View XAI, Acknowledge, Resolve

### Alert Types Explained

#### 1. High AI Risk Score
**When triggered**: AI Risk Score ≥ 80/100  
**What it means**: Project has multiple risk factors requiring investigation  
**Evidence included**: Risk factors, confidence score, recommendations  
**Action required**: Review AI explanation, assess root causes  
**Typical deadline**: 2-3 days  

#### 2. Critical Compliance Failure
**When triggered**: Compliance Score < 50 or ≥3 failed rules  
**What it means**: Project violates statutory requirements  
**Evidence included**: Failed rules, compliance score breakdown  
**Action required**: Initiate compliance remediation  
**Typical deadline**: 2-3 days  

#### 3. Payment Anomaly
**When triggered**: Payment percentage differs from work progress by >15%  
**What it means**: Funds released don't match work completed (over-payment risk)  
**Evidence included**: Work progress %, payment released %  
**Action required**: Verify work completion, adjust payments  
**Typical deadline**: 3-5 days  

#### 4. Cost Overrun
**When triggered**: Expenditure > 95% of sanctioned amount  
**What it means**: Project is running out of approved budget  
**Evidence included**: Sanction amount, current spending, remaining funds  
**Action required**: Request budget amendment or reduce scope  
**Typical deadline**: 3-5 days  

#### 5. Duplicate Work Detection
**When triggered**: Similar work detected within 1.2 KM radius  
**What it means**: Possible waste of funds through duplication  
**Evidence included**: Nearby projects, satellite imagery  
**Action required**: Verify uniqueness, coordinate with other districts  
**Typical deadline**: 2-3 days (CRITICAL urgency)  

#### 6. High Delay Probability
**When triggered**: Predicted delay > 40 days (Risk Score > 60)  
**What it means**: Project likely to miss completion deadline  
**Evidence included**: Risk factors (weather, materials, vendor), timeline  
**Action required**: Implement delay mitigation measures  
**Typical deadline**: 3-5 days  

#### 7. Progress vs Payment Mismatch
**When triggered**: Work progress significantly different from payment pace  
**What it means**: Funds drawn don't align with work completed  
**Evidence included**: Payment schedule, progress timeline  
**Action required**: Review payment terms, adjust schedule  
**Typical deadline**: 3-5 days  

### Severity Levels & Actions

| Level | Color | Indicator | Action Required |
|-------|-------|-----------|-----------------|
| CRITICAL | Red #ef4444 | ⚠️⚠️⚠️ | **Immediate Investigation** - Act within 1 day |
| HIGH | Orange #f97316 | ⚠️⚠️ | **Officer Action Required** - Act within 2-3 days |
| MEDIUM | Yellow #eab308 | ⚠️ | **Review Required** - Act within 3-5 days |
| LOW | Green #10b981 | ℹ️ | **Monitor** - Review weekly |

### Alert Status Progression

```
ACTIVE
  ↓
  [Officer acknowledges]
ACKNOWLEDGED
  ↓
  [Officer begins investigation]
UNDER_REVIEW
  ↓
  [Issue resolved OR deadline missed]
   ├─→ RESOLVED (issue fixed)
   └─→ ESCALATED (deadline missed → goes to state/ministry)
      ↓
      [State authority reviews escalated alert]
      ↓
      RESOLVED or ESCALATED (again)
  ↓
CLOSED
```

---

## Notification Center

### Accessing the Notification Center

**Route**: `/notifications`

**Navigation Options**:
- Bell icon in navbar → "Notification Center" button
- Main navbar or sidebar
- Direct URL: `http://localhost:5173/notifications`

### Dashboard Features

#### 1. KPI Cards (4 metrics)

| Metric | Description |
|--------|-------------|
| Total Notifications | All notifications in the system |
| Unread | Notifications not yet viewed |
| Critical | High-priority notifications |
| Categories | Number of different notification types |

#### 2. Filter & Search Controls

```
[Search notifications...] [Type dropdown] [Status dropdown] [Mark All Read] [Clear All]
```

**Search**: Find by title, description, or content  
**Type Filter**: All, Critical, Warning, Success, Info  
**Status Filter**: All, Unread, Read  
**Mark All Read**: Set all notifications to read status  
**Clear All**: Delete all notifications  

#### 3. Notification List

Each notification item shows:

**Icon**: Category-specific icon (alert, fraud, compliance, etc.)  
**Title**: Notification headline  
**Time**: When it occurred  
**Description**: Brief explanation (2-line limit)  
**Category Tag**: Type classification  
**Actions**: 
- Mail icon: Mark as read
- Arrow icon: Navigate to related module
- Trash icon: Delete notification  

**Color Coding**:
- Red border: CRITICAL notifications
- Orange border: WARNING notifications
- Green border: SUCCESS notifications
- Blue border: INFO notifications

### Notification Types

| Type | Icon | Color | Meaning | Action |
|------|------|-------|---------|--------|
| CRITICAL ALERT | AlertTriangle | Red | Project at risk | View Early Warning |
| HIGH RISK | AlertTriangle | Red | High-severity issue | View AI Explanation |
| COMPLIANCE WARNING | ShieldCheck | Orange | Compliance issue | View Compliance Report |
| CASE UPDATE | FileText | Blue | Case status change | View Case Details |
| PROJECT VERIFIED | CheckCircle | Green | Project cleared | Acknowledge |
| PAYMENT ANOMALY | DollarSign | Orange | Payment issue | Review Payment |
| ESCALATION NOTICE | AlertTriangle | Red | Alert escalated | View Escalation Timeline |

---

## Auto Escalation

### How Escalation Works

The system automatically escalates alerts when deadlines are missed:

```
Alert Created
    ↓
[Deadline set: 2-3 days in future]
    ↓
[Officer acknowledges within deadline]
    ↓
ACKNOWLEDGED ✅ (No escalation)
    ↓
Resolution or ongoing review
    ↓
[If resolved within deadline]
RESOLVED ✅
    ↓
[If NOT resolved by deadline]
AUTO-ESCALATE to Level 1
    ↓
ESCALATED status
Assigned to State Nodal Authority
New deadline: +2 days
    ↓
[If State doesn't resolve within +2 days]
AUTO-ESCALATE to Level 2
    ↓
ESCALATED status
Assigned to Ministry Official
Critical priority flag
```

### Escalation Timeline Example

**Project**: Bhopal Peripheral Road  
**Original Alert**: "75-day delay predicted"  
**Severity**: CRITICAL  

| Date | Event | Status | Authority |
|------|-------|--------|-----------|
| Sep 1 | Alert created | ACTIVE | District Officer |
| Sep 1 | Assigned: Rajesh Kumar | — | — |
| Sep 2 | Officer acknowledges | ACKNOWLEDGED | District Officer |
| Sep 3 | **Deadline passed** | ESCALATED | State Authority |
| Sep 5 | State reviews alert | ESCALATED | State Authority |
| Sep 6 | **Escalation unresolved** | ESCALATED | Ministry |
| Sep 7+ | Ministry investigation | ESCALATED | Ministry |

### Escalation Notifications

When an alert is escalated, users receive:

**Notification Example**:
```
Title: "Alert Escalated to State Authority"
Description: "Bhopal Peripheral Road - Alert has been escalated 
             due to deadline miss. State authority contacted."
Type: CRITICAL
Category: Escalation Notice
Link: /early-warning
```

### Viewing Escalation History

In the Alert Detail Modal, scroll to "Escalation History" section:

```
⚫ Sep 1, 14:30 - Alert Created (System)
⚫ Sep 2, 09:15 - Acknowledged by Rajesh Kumar Mishra (Officer)
⚫ Sep 3, 18:00 - Escalated to State Authority (System Auto-Escalation)
   "Deadline missed by 0 days. Auto-escalating to State Authority."
⚫ Sep 6, 10:30 - Escalation unresolved for 2 days (System)
   "Critical escalation to Ministry."
```

---

## Integration Guide

### Integrations with Other Modules

#### Early Warning ↔ Fraud Radar
- Duplicate work detection creates HIGH/CRITICAL alerts
- Links to fraud radar for investigation
- Can escalate fraud cases to authorities

#### Early Warning ↔ Compliance Center
- Compliance failures trigger CRITICAL alerts
- View compliance dossier from alert detail
- Failed rules visible in alert evidence

#### Early Warning ↔ Futurecast
- Delay predictions trigger alert automatically
- High-risk delays marked CRITICAL
- Open futurecast from alert for timeline analysis

#### Early Warning ↔ Explainable AI (XAI)
- Click "View AI Explanation" to see risk factors
- XAI shows why project was flagged
- Evidence and recommendations available
- Can open full XAI Risk Dossier

#### Early Warning ↔ Project Details
- "View Project" shows full project profile
- All 7 project information tabs available
- Cross-reference with AI Risk Analysis tab

#### Notification Center ↔ Early Warning
- All critical alerts trigger notifications
- Click notification to go to early warning
- Escalation notices appear as CRITICAL notifications

### API Reference

#### Creating an Alert Programmatically

```javascript
import { sampleEarlyWarnings, generateAlertId } from './data/earlyWarningsData';

const newAlert = {
  id: generateAlertId(),
  alertId: `ALR-${Date.now()}`,
  projectId: 'MP-JBP-2025-001',
  projectName: 'Smart Science Labs',
  state: 'Madhya Pradesh',
  district: 'Jabalpur',
  riskScore: 85,
  alertType: 'High AI Risk Score',
  reason: 'Multiple risk factors detected',
  severity: 'CRITICAL',
  createdDate: new Date().toISOString().split('T')[0],
  actionDeadline: new Date(Date.now() + 2*24*60*60*1000).toISOString().split('T')[0],
  assignedAuthority: 'District Officer',
  assignedOfficer: 'TBD',
  status: 'ACTIVE',
  escalationLevel: 0,
  escalationHistory: [
    { timestamp: new Date().toISOString(), message: 'Alert Created', authority: 'System' }
  ]
};
```

#### Checking Escalation Status

```javascript
import { getEscalationInfo } from './utils/earlyWarningEngine';

const alert = {...}; // your alert
const escInfo = getEscalationInfo(alert);

if (escInfo.shouldAutoEscalate) {
  console.log(`Escalate to ${escInfo.nextLevel.label}`);
  // escalationInfo.daysOverdue = 2
}
```

#### Creating Notifications from Alerts

```javascript
import { alertToNotification } from './utils/alertNotificationIntegration';

const alert = {...};
const notification = alertToNotification(alert);
// Notification object ready to add to notification center
```

---

## User Workflows

### Workflow 1: Reviewing Critical Alert

**Scenario**: You receive a notification about a critical project risk.

**Steps**:

1. **Receive Notification**
   - See red banner or notification badge
   - Click notification or go to Notification Center

2. **Open Alert**
   - Go to `/early-warning`
   - Find alert in table (sorted by priority)
   - Click project name to open detail modal

3. **Review Information**
   - Read alert reason and explanation
   - Check assigned officer and deadline
   - Review escalation history

4. **Investigate Further**
   - Click "View AI Explanation" for risk factors
   - Click "View Project" for full project details
   - Review evidence in alert body

5. **Acknowledge Receipt**
   - Click "Acknowledge" button
   - Status changes to ACKNOWLEDGED
   - Reduces urgency indicator

6. **Investigate Issue**
   - Status: "Under Review" to track progress
   - Coordinate with assigned officer
   - Gather additional information

7. **Resolve Alert**
   - After fixing issue or reaching decision
   - Click "Resolve Alert"
   - Add resolution details
   - Alert moved to RESOLVED

### Workflow 2: Responding to Escalated Alert

**Scenario**: Your alert was escalated to state authority.

**Steps**:

1. **Receive Escalation Notification**
   - "Alert Escalated to State Authority"
   - Check Early Warning dashboard

2. **Review Escalation History**
   - Click alert in table
   - Scroll to "Escalation History"
   - See timeline of events

3. **Understand Why Escalated**
   - Deadline was missed at district level
   - Now requires state-level intervention
   - Response time reduced

4. **Coordinate Response**
   - Contact assigned state officer
   - Provide additional information
   - Implement recommendations

5. **Update Status**
   - Mark as "Under Review" if investigating
   - Mark as "Resolved" when fixed
   - Add notes to escalation history

### Workflow 3: Exporting Alerts for Report

**Scenario**: You need to compile alerts for monthly compliance report.

**Steps**:

1. **Go to Early Warning**
   - Navigate to `/early-warning`

2. **Apply Filters**
   - Select date range (filter by created date)
   - Select severity: HIGH, CRITICAL
   - Select status: ACTIVE, RESOLVED
   - Enter search term if needed

3. **Export to CSV**
   - Click "Export" button
   - CSV downloads to computer
   - Filename: `Early-Warnings-YYYY-MM-DD.csv`

4. **Use in Reports**
   - Open in Excel or Google Sheets
   - Create pivot tables by severity
   - Chart trends over time
   - Include in monthly dashboards

---

## Troubleshooting

### Alert Not Appearing

**Problem**: Expected alert not showing in list  
**Solution**:
1. Check filters - reset to "All"
2. Clear search term
3. Verify alert severity level
4. Check created date range
5. Refresh page (F5)

### Notification Not Showing Badge

**Problem**: Unread notifications not showing count badge  
**Solution**:
1. Close notification drawer
2. Refresh page
3. Check AppContext initialization
4. Verify initialNotifications data loaded
5. Check browser console for errors

### Escalation Not Triggering

**Problem**: Alert not escalating after deadline  
**Solution**:
1. Check action deadline date format (YYYY-MM-DD)
2. Verify current date is correct on system
3. Escalation calculated dynamically - refresh page
4. Check if alert already escalated
5. Ensure escalationLevel < 2

### CSV Export Empty

**Problem**: Export file contains no data or headers only  
**Solution**:
1. Verify alerts exist in filtered view
2. Check if filters are too restrictive
3. Reset filters and try again
4. Ensure browser allows CSV downloads
5. Check browser download folder

### Modal Not Opening

**Problem**: Alert detail modal doesn't open when clicking  
**Solution**:
1. Ensure project ID is valid
2. Check that ProjectDetailModal component imported
3. Verify masterProjectsData contains project
4. Check browser console for errors
5. Try different alert

---

## Performance Tips

### For Large Alert Datasets

1. **Use Filters**: Reduce visible alerts with severity/status filters
2. **Search Specific**: Use Alert ID or Project ID for quick lookup
3. **Pagination**: Limit alerts shown per page (consider implementing)
4. **Export Workflow**: Use CSV export instead of viewing all alerts
5. **Date Range**: Filter by recent dates

### Mobile Optimization

1. **Landscape Mode**: Better for viewing full table
2. **Swipe Actions**: Swipe left on notification to delete
3. **Tap Alert ID**: Copy to clipboard (future feature)
4. **Mobile Filters**: Dropdown-based filters for smaller screens

---

## Keyboard Shortcuts (Future)

| Shortcut | Action |
|----------|--------|
| `K` | Search alerts |
| `F` | Open filters |
| `E` | Export current view |
| `R` | Reset all filters |
| `N` | Go to notification center |
| `Esc` | Close modals |

---

## Support & Feedback

For issues or feature requests:
1. Check this documentation
2. Review troubleshooting section
3. Contact system administrator
4. Submit feedback via copilot

---

**Documentation Version**: 1.0  
**Last Updated**: September 4, 2025  
**Status**: Complete & Production Ready ✅
