# YUVATECH-AI - Early Warning System
## Quick Reference Guide

---

## ⚡ Quick Start

### Run the Application
```bash
cd c:\Users\Lenovo\OneDrive\Desktop\yuva
npm run dev
```

Open browser: `http://localhost:5173/`

### Access New Features

| Feature | URL | Navigation |
|---------|-----|-----------|
| **Early Warning System** | `/early-warning` | Navbar → "Early Warning System" |
| **Notification Center** | `/notifications` | Navbar → Bell → "Notification Center" |
| **Notification Drawer** | — | Click bell icon in navbar |

---

## 📊 Early Warning Dashboard (`/early-warning`)

### Key Sections

1. **KPI Cards (top)**
   - Total Active Alerts
   - Critical Alerts
   - High Risk Alerts
   - Escalated Alerts
   - Resolved Alerts
   - Average Days Overdue

2. **Charts (middle)**
   - 7-day trend line chart
   - Severity pie chart
   - State-wise bar chart
   - Alert types bar chart

3. **Filter & Search (below charts)**
   ```
   [Search box] [Severity ▼] [Status ▼] [Reset] [Export]
   ```

4. **Alert Table (bottom)**
   - Columns: ID | Project | Type | Score | Severity | Officer | Deadline | Status | Actions
   - Click row to open detail modal
   - Action buttons: View Project | View AI | Acknowledge | Resolve

### Quick Actions

- **View Details**: Click project name in table
- **Acknowledge Alert**: Click checkmark icon
- **Resolve Alert**: Click check icon again
- **Export**: Click "Export" button (generates CSV)
- **Filter**: Use dropdowns or search box
- **Reset Filters**: Click "Reset" button

---

## 🔔 Notification Center (`/notifications`)

### Key Sections

1. **KPI Cards (top)**
   - Total Notifications
   - Unread Count
   - Critical Count
   - Categories Count

2. **Controls (below cards)**
   ```
   [Search...] [Type ▼] [Status ▼] [Mark All Read] [Clear All]
   ```

3. **Notification List**
   - Unread items: Purple left border
   - Colored by type: Red/Orange/Green/Blue
   - Quick actions: Read | Navigate | Delete

### Notification Types

| Type | Color | Meaning |
|------|-------|---------|
| CRITICAL ALERT | Red | Immediate action needed |
| HIGH RISK | Red | Urgent review |
| COMPLIANCE WARNING | Orange | Review required |
| CASE UPDATE | Blue | Status change |
| PROJECT VERIFIED | Green | Cleared/Resolved |
| PAYMENT ANOMALY | Orange | Financial issue |
| ESCALATION NOTICE | Red | Alert escalated |

---

## 📈 Alert Status Progression

```
ACTIVE
  ↓ [Officer acknowledges]
ACKNOWLEDGED
  ↓ [Investigation begins]
UNDER_REVIEW
  ↓
  ├→ RESOLVED [Issue fixed] → CLOSED
  └→ ESCALATED [Deadline missed]
      ↓
      [State reviews]
      ↓
      RESOLVED or ESCALATED → Ministry
```

---

## 🚨 Severity Levels

| Level | Color | Action Required | Deadline |
|-------|-------|-----------------|----------|
| **CRITICAL** | Red | **Immediate Investigation** | 1 day |
| **HIGH** | Orange | Officer Action Required | 2-3 days |
| **MEDIUM** | Yellow | Review Required | 3-5 days |
| **LOW** | Green | Monitor | Weekly |

---

## ⏱️ Auto Escalation Rules

### How It Works

```
Alert Created (deadline set)
    ↓
[Deadline missed by 0-2 days]
    ↓
Escalate to STATE AUTHORITY
Create escalation notification
    ↓
[Still unresolved after 2 more days]
    ↓
Escalate to MINISTRY
Create critical escalation notification
```

### Timeline Example

| Time | Event | Authority | Status |
|------|-------|-----------|--------|
| Day 1 | Alert created | District Officer | ACTIVE |
| Day 2 | Officer acknowledges | District Officer | ACKNOWLEDGED |
| Day 3 | **Deadline passed** | State Authority | ESCALATED |
| Day 5 | **Still unresolved** | Ministry | ESCALATED |

---

## 🎯 7 Alert Types

1. **High AI Risk Score** (Score ≥ 80)
   - Multiple risk factors detected
   - Action: Review AI explanation

2. **Critical Compliance Failure** (Score < 50)
   - Violated statutory requirements
   - Action: Initiate remediation

3. **Payment Anomaly** (>15% variance)
   - Payment ≠ work progress
   - Action: Verify completion

4. **Cost Overrun** (> 95% spent)
   - Running out of budget
   - Action: Request amendment

5. **Duplicate Work Detection** (< 1.2 KM)
   - Similar work nearby
   - Action: Verify uniqueness

6. **High Delay Probability** (> 40 days predicted)
   - Likely to miss deadline
   - Action: Implement mitigation

7. **Progress vs Payment Mismatch**
   - Work & payment misaligned
   - Action: Review schedule

---

## 🔗 Integration Links

### From Early Warning

- **View Project**: Opens full project details modal
- **View AI Explanation**: Opens AI Risk dossier (XAI)
- **Acknowledge**: Marks alert as reviewed
- **Resolve**: Marks alert as resolved

### From Notification

- **Navigate Button**: Links to related module
- **Mark Read**: Updates read status
- **Delete**: Removes notification

### Cross-Module Access

| From | To | How |
|------|----|----|
| Early Warning | XAI | "View AI Explanation" button |
| Early Warning | Project | "View Project" button |
| Notification | Early Warning | "Navigate" button |
| Navbar | Notifications | Bell icon → Notification Center |
| Navbar | Early Warning | "Early Warning System" link |

---

## 📋 Export & Reporting

### CSV Export Format

Columns in exported file:
- Alert ID
- Project Name
- Alert Type
- Risk Score
- Severity
- Assigned Officer
- Action Deadline
- Days Overdue
- Status

**To Export**:
1. Go to `/early-warning`
2. Apply desired filters
3. Click "Export" button
4. CSV downloads to computer

---

## 🖥️ Responsive Design

### Desktop (1200px+)
- Full features visible
- Multi-column layouts
- Large charts
- Full table display

### Tablet (768px)
- Single-column charts
- Touch-optimized buttons
- Simplified filters
- Responsive grid

### Mobile (< 480px)
- Vertical scrolling
- Single column
- Touch-friendly (44px+ buttons)
- Collapsible sections
- Full-screen modals

---

## ⌨️ Keyboard Shortcuts

- **Esc**: Close modals
- **Click Bell**: Open notification drawer
- **Click Project**: Open detail modal

---

## 🔍 Quick Tips

### Filtering Effectively

1. **Search**: Enter project name or alert ID
2. **By Severity**: Select CRITICAL to focus on urgent
3. **By Status**: Select ESCALATED to find escalated alerts
4. **Multiple Filters**: Combine search + dropdowns

### Viewing Details

1. Click any alert in the table
2. Modal opens with full information
3. Scroll to see escalation timeline
4. Click action buttons for integrations

### Marking Notifications Read

- Single: Click mail icon on notification
- All: Click "Mark All Read" button
- Status updates immediately

### Finding Old Alerts

1. Go to Early Warning (`/early-warning`)
2. Reset all filters
3. Table shows all alerts (oldest last)
4. Use search or filter to narrow down

---

## 📞 Need Help?

### For Users

**Read**: EARLY_WARNING_USER_GUIDE.md (600+ lines)
- Complete step-by-step workflows
- Alert type explanations
- Troubleshooting section
- FAQ section

### For Developers

**Read**: EARLY_WARNING_TECHNICAL_SPEC.md (500+ lines)
- Architecture overview
- API reference
- Data models
- Deployment instructions

---

## 🐛 Troubleshooting

### Alerts Not Showing?
1. Reset all filters
2. Clear search
3. Refresh page (F5)

### Notifications Not Updating?
1. Close notification drawer
2. Refresh page
3. Check browser console

### Escalation Not Triggering?
1. Verify deadline format (YYYY-MM-DD)
2. Check system date
3. Refresh page to recalculate

### Export Empty?
1. Ensure alerts visible in table
2. Reset filters to "All"
3. Check browser allows downloads

---

## 📊 Sample Data

4 demo alerts included:

1. **Bhopal Road** - CRITICAL (Escalated to State)
2. **Jabalpur Labs** - MEDIUM (Under Review)
3. **Jabalpur Hospital** - MEDIUM (Acknowledged)
4. **Pune Solar** - CRITICAL (Active)

---

## ✅ System Status

- **Dev Server**: Running ✅
- **Compilation**: 0 errors, 0 warnings ✅
- **Routes**: Both working ✅
- **Features**: All functional ✅
- **Performance**: Optimized ✅
- **Mobile**: Responsive ✅

---

## 🚀 Build & Deploy

### Development
```bash
npm run dev
# Runs on localhost:5173
```

### Production
```bash
npm run build
# Creates optimized bundle

npm run preview
# Preview production build
```

---

## 📁 File Structure

```
src/
├── pages/
│   ├── EarlyWarningCenter/
│   │   ├── EarlyWarningCenter.jsx
│   │   └── EarlyWarningCenter.css
│   └── NotificationCenter/
│       ├── NotificationCenter.jsx
│       └── NotificationCenter.css
├── data/
│   └── earlyWarningsData.js
├── utils/
│   ├── earlyWarningEngine.js
│   └── alertNotificationIntegration.js
└── App.jsx (routes configured)
```

---

## 📖 Documentation Files

- **EARLY_WARNING_USER_GUIDE.md** - User workflows & explanations
- **EARLY_WARNING_TECHNICAL_SPEC.md** - Technical architecture & APIs
- **PROMPT_2_COMPLETION_REPORT.md** - Implementation summary
- **This File** - Quick reference

---

## 🎓 Learning Resources

1. **Start Here**: This quick reference
2. **Then Read**: User guide (for workflows)
3. **Then Explore**: Dashboard features
4. **Questions?**: Check troubleshooting section

---

**System Status**: ✅ PRODUCTION READY  
**Last Updated**: September 4, 2025  
**Version**: 1.0.0
