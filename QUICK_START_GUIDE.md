# YUVATECH-AI — XAI & COMPLIANCE CENTER QUICK START GUIDE

## 🎯 Quick Navigation

### Access the Features
1. **Compliance Center Dashboard:** `/compliance-center`
2. **Fraud Radar with XAI:** `/fraud-radar`
3. **Futurecast with Predictions:** `/futurecast`
4. **Geo Map Intelligence:** `/geo-map`
5. **Risk Lab Analysis:** `/risk-lab`

---

## 📊 COMPLIANCE CENTER DASHBOARD GUIDE

### Step 1: View KPI Cards
The dashboard shows 6 key metrics:
- **Total Projects Analyzed** - Overview of all projects under review
- **Fully Compliant** - Projects meeting all 10 statutory rules
- **Warning Projects** - Projects with minor audit discrepancies
- **Non-Compliant** - Projects violating key rules
- **Average Compliance Score** - National benchmark index (0-100)
- **Critical Violations** - Projects requiring immediate action

### Step 2: Review Analytics Charts
Three charts provide visual insights:
- **Compliance Distribution** - Pie chart showing status breakdown
- **State-wise Performance** - Bar chart comparing states
- **Violation Categories** - Breakdown by rule type (Fiscal, Execution, etc.)

### Step 3: Filter Projects
Use the filter panel to narrow down results:
1. Enter search query (project name, ID, vendor, district)
2. Select State (auto-filters available districts)
3. Select District (optional)
4. Choose Compliance Status (COMPLIANT, WARNING, etc.)
5. Select Risk Level (Low, High, Critical)
6. Filter by Violation Type (Fiscal, Execution, etc.)
7. Click **Reset** to clear all filters

### Step 4: Review Compliance Table
For each project, you can:
- **View Score** - Visual progress bar showing compliance percentage
- **Check Risk Level** - Color-coded risk badge with score
- **See Failed Rules** - Count of rules not passed
- **Take Actions:**
  - 👁️ **Eye Icon** → Open full project profile
  - 🧠 **Brain Icon** → View Explainable AI (Why was this flagged?)
  - 📄 **Document Icon** → View compliance dossier
  - ➕ **Plus Icon** → Create compliance case

### Step 5: Export Report
Click **Export Compliance Report** button to download CSV file with:
- Project ID, Name, State, District
- Compliance Score, Status, Risk Level
- Failed Rules Count, Passed Rules Count

---

## 🧠 EXPLAINABLE AI (XAI) GUIDE

### Understanding Risk Scores

The XAI system explains why projects are flagged with a comprehensive analysis:

```
Risk Score: 0-100
├── LOW (0-39%) → Green
│   └── Recommendation: Routine Monitoring
│
├── MEDIUM (40-59%) → Yellow
│   └── Recommendation: Review Documents
│
├── HIGH (60-79%) → Orange
│   └── Recommendation: Investigation Required
│
└── CRITICAL (80-100%) → Red
    └── Recommendation: Immediate Action Required
```

### Reading Risk Factors

Each XAI report shows 1-6 risk factors. Each factor includes:

**Title:** What was detected
**Severity:** CRITICAL, HIGH, MEDIUM, or LOW (color-coded)
**Reason:** Why this matters
**Actual Value:** Current project metric
**Expected Value:** Benchmark or standard
**Evidence:** Detailed forensic findings
**Recommended Action:** What should be done

### Example Risk Factor

```
Factor 1: "Project cost is 38% higher than district benchmark"

Severity: CRITICAL
Reason: Disbursed funds exceed sanctioned DPR ceiling without administrative re-sanction
Actual Value: ₹148 Lakhs (80% of budget)
Expected Value: ₹110 Lakhs (DPR Cap)
Evidence: Financial ledger records ₹148L disbursed against ₹185L sanctioned. Cost curve 
         escalated significantly above district average for Education.
Recommended Action: Serve notice for unsanctioned financial escalation & pause further 
                   milestone disbursements.
```

### The 6 Risk Factors (When They Appear)

1. **Cost Overrun** - Project cost exceeds district average by 25%+
2. **Payment-Progress Mismatch** - Funds paid (%) exceeds work progress (%) by 15%+
3. **Duplicate Detection** - Similar project within 1.2 KM radius
4. **Timeline Delay** - Schedule overrun by 20+ days
5. **Vendor Risk** - Contractor linked to multiple high-risk projects
6. **Routine Monitoring** - All checks passed, standard quarterly review

### How to Access XAI

**From Compliance Center:**
- Open any project → Click 🧠 icon → "View AI Explanation (XAI)"

**From Project Details:**
- Open project profile → Tab: "AI Risk Analysis" → Click "Why Flagged? (Explainable AI)"

**From Fraud Radar:**
- Click fraud case → Click "Why Flagged? (Explainable AI)" button

**From Geo Map:**
- Click project marker → "Open Full Project Profile" → XAI available

### Export XAI Report

Inside the XAI modal, click **"Export XAI Risk Dossier"** to download a text file containing:
- Project identification
- All risk metrics and scores
- Complete risk factor analysis with evidence
- Recommended actions
- AI vigilance directive

---

## ✅ COMPLIANCE DOSSIER GUIDE

### Understanding Compliance Rules

The compliance system evaluates 10 statutory rules:

| Rule # | Name | Category | Pass Criteria |
|--------|------|----------|---------------|
| 1 | Sanction Amount | Fiscal | ≤ ₹500 Lakhs |
| 2 | Expenditure Limit | Fiscal | ≤ Sanctioned amount × 1.05 |
| 3 | Timeline Compliance | Execution | ≤ 30 days delay |
| 4 | Payment vs Progress | Fiscal | Payment % ≈ Progress % |
| 5 | Required Documents | Documentation | MB & Sanction letter uploaded |
| 6 | Duplicate Prevention | Geospatial | > 1.2 KM from similar work |
| 7 | Geo Verification | Geospatial | Coordinates satellite verified |
| 8 | Completion Signoff | Execution | Status matches progress |
| 9 | Vendor Risk | Governance | Contractor performance OK |
| 10 | Fund Utilization | Fiscal | Healthy disbursement pace |

### Rule Status Meanings

- **PASS** ✅ - Rule criteria met
- **WARNING** ⚠️ - Minor discrepancy, needs attention
- **FAIL** ❌ - Rule criteria not met, requires action
- **MISSING** 📋 - Required documentation not found

### Compliance Score Calculation

```
Score Formula:
PASS = 10 points
WARNING = 5 points
FAIL/MISSING = 0 points

Total = (# PASS × 10) + (# WARNING × 5)
Final Score = Bounded between 0-100
```

### Compliance Status

```
Score < 50 or 3+ Failed Rules → CRITICAL (Red)
Score < 70 or 1+ Failed Rules → NON-COMPLIANT (Orange)
Score < 90 or 1+ Warning/Missing → WARNING (Yellow)
Otherwise → COMPLIANT (Green)
```

### Viewing Compliance Dossier

1. Go to Compliance Center table
2. Click 📄 icon → "View Compliance Dossier"
3. Review:
   - Compliance score overview
   - All 10 rules with status
   - Rule descriptions and evidence
   - Compliance audit history timeline

---

## 🔍 FILTERING & SEARCH GUIDE

### Quick Filter Examples

**Find High-Risk Non-Compliant Projects:**
1. Risk Level → "High" or "Critical"
2. Status → "NON-COMPLIANT"
3. Click button to apply

**Find Fiscal Violations:**
1. Violation Rule Category → "Fiscal"
2. Click to view projects with fiscal rule failures

**Search by Project Name:**
1. Type project name in search box
2. Results update in real-time
3. Click reset to clear

### Filter Combinations

```
Most Urgent:
Status: CRITICAL + Risk Level: Critical + Violation: Any

Requires Investigation:
Status: NON-COMPLIANT + Violation Type: Fiscal

Needs Review:
Status: WARNING + State: (any specific state)

Compliant Monitoring:
Status: COMPLIANT (routine quarterly review)
```

---

## 📈 UNDERSTANDING METRICS

### Risk Score (0-100)

**What it measures:** Overall project risk combining:
- Financial indicators (cost overrun, payment velocity)
- Execution indicators (delays, progress gaps)
- Governance indicators (vendor concentration)
- Geospatial indicators (duplicates, coordinates)

**Interpretation:**
- 0-30: Low risk, proceed normally
- 30-60: Moderate risk, review carefully
- 60-80: High risk, investigation needed
- 80-100: Critical risk, immediate action required

### Confidence Score (88-99%)

**What it measures:** AI model confidence in risk assessment

**Interpretation:**
- 88-92%: Adequate confidence
- 93-96%: High confidence
- 97-99%: Very high confidence

### Compliance Score (0-100)

**What it measures:** Adherence to 10 statutory rules

**Interpretation:**
- 90-100: Excellent compliance
- 70-89: Good, minor issues
- 50-69: Weak, needs correction
- 0-49: Critical, requires immediate action

### Fund Utilization (0-100%)

**What it measures:** Percentage of sanctioned funds disbursed

**Interpretation:**
- 0-50%: Early stage or slow disbursement
- 50-80%: Normal disbursement pace
- 80-100%: High utilization, approaching limit
- >100%: Over-disbursement (compliance issue)

---

## 🚨 PRIORITY ACTIONS BY STATUS

### CRITICAL Projects (Red)
**What it means:** Immediate action required

**Actions to take:**
1. Click 🧠 icon to understand why flagged
2. Review 📄 compliance dossier
3. Check specific failed rules
4. Contact project officer
5. Consider stop-payment order

### NON-COMPLIANT Projects (Orange)
**What it means:** Statutory violation detected

**Actions to take:**
1. Identify failed rules
2. Review XAI for evidence
3. Request corrections from contractor
4. Set compliance deadline
5. Monitor progress

### WARNING Projects (Yellow)
**What it means:** Minor issues requiring attention

**Actions to take:**
1. Schedule compliance review
2. Request clarifications
3. Request missing documents
4. Monitor quarterly
5. Plan corrective actions

### COMPLIANT Projects (Green)
**What it means:** Meets all statutory requirements

**Actions to take:**
1. Routine quarterly monitoring
2. Maintain current documentation
3. Continue scheduled reviews
4. No immediate action needed

---

## 💾 EXPORTING DATA

### Export Compliance Report (CSV)

**What's included:**
- Project ID & Name
- State & District
- Compliance Score (0-100)
- Compliance Status (category)
- Risk Level
- Count of failed & passed rules

**How to export:**
1. Apply filters as needed
2. Click "Export Compliance Report" button
3. File downloads as `MPLADS-Compliance-Report-{DATE}.csv`
4. Open in Excel/Sheets for analysis

**File naming:** Automatically includes date

### Export XAI Risk Dossier (TXT)

**What's included:**
- Project identification
- Risk metrics (score, confidence, category)
- All risk factors with evidence
- Recommended actions
- AI vigilance directive

**How to export:**
1. Open project's XAI modal (🧠 icon)
2. Click "Export XAI Risk Dossier"
3. File downloads as `XAI-Risk-Dossier-{PROJECT_ID}.txt`

---

## 🎓 TRAINING SCENARIOS

### Scenario 1: Initial Compliance Audit
1. Go to `/compliance-center`
2. Review KPI cards to understand overall health
3. Check "Average Compliance Score" - is it healthy?
4. Look at compliance distribution pie chart
5. Identify biggest violation categories
6. Filter by "NON-COMPLIANT" status
7. Click on top 5 worst projects
8. Open 🧠 XAI for each to understand issues

### Scenario 2: High-Risk Investigation
1. Filter by Risk Level: "Critical"
2. Filter by Status: "NON-COMPLIANT"
3. Sort by Compliance Score (lowest first)
4. For each high-risk project:
   - View XAI explanation
   - Check compliance dossier
   - Review failed rules
   - Export XAI report for file
5. Create case for escalation if needed

### Scenario 3: State-wise Performance Review
1. View "State-wise Compliance Score Average" chart
2. Identify states below 70% average
3. Filter by low-performing State
4. Review district breakdown
5. Create action plan for improvement

### Scenario 4: Fund Utilization Tracking
1. Go to any project detail
2. Check Fund Utilization %
3. If >90%, review Rule 2 (Expenditure Limit Compliance)
4. If <50%, check Rule 3 (Timeline Compliance)
5. Cross-reference with risk factors
6. Plan next disbursement based on progress

---

## ❓ FAQ

**Q: What does "Compliance Score" mean?**
A: It's a 0-100 score based on adherence to 10 statutory rules. Higher is better.

**Q: Why is a low-risk project non-compliant?**
A: Risk score and compliance score measure different things. A project can have low fraud risk but fail compliance rules (e.g., missing documents).

**Q: Can I change filter selections?**
A: Yes. Use any combination of filters. Changes apply automatically. Click "Reset" to clear all.

**Q: How often are compliance scores updated?**
A: Scores are calculated in real-time based on current project data as it changes.

**Q: What is AI Confidence?**
A: The model's confidence level in its risk assessment (88-99%). Higher = more reliable.

**Q: Can I export filtered results?**
A: Yes. Set filters, then click "Export Compliance Report" to export only filtered projects.

**Q: What's the difference between XAI and Compliance Dossier?**
A: XAI explains WHY (risk factors and evidence). Dossier shows WHAT (rule status and compliance details).

**Q: Are all 10 rules mandatory?**
A: Yes. All 10 rules must pass for a project to be fully compliant. Any failure = non-compliant status.

**Q: What should I do with a Critical project?**
A: Read XAI explanation → Review dossier → Take recommended actions → Consider case creation → Monitor closely.

**Q: Can I undo filter changes?**
A: Yes. Click "Reset Filters" button to return to default view showing all projects.

---

## 🔗 RELATED PAGES

- **Fraud Intelligence:** `/fraud-radar` - Detect fraud patterns (includes XAI)
- **Futurecast:** `/futurecast` - Predict delays and issues (includes XAI)
- **Geo Intelligence:** `/geo-map` - Spatial analysis and duplicates (includes XAI via projects)
- **Risk Lab:** `/risk-lab` - Deep risk analysis tools
- **MP Intelligence:** `/mp-intelligence` - Parliamentary member statistics

---

## 📞 SUPPORT RESOURCES

For additional help:
1. Check inline tooltips (hover on icons)
2. Review project descriptions
3. Read rule evidence details
4. Check XAI explanations for specific details
5. Export reports for offline analysis

---

**Last Updated:** 2025-09-04
**Version:** 1.0.0
**Ready for Use:** ✅

