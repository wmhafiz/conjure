# Health Auto Export Integration with Conjure
## Comprehensive Research & Integration Proposal

**Date**: January 2026  
**Status**: Deep Research Complete + Integration Proposal  
**Target**: iOS Health Data via Third-Party Integration (No Native HealthKit SDK)

---

## EXECUTIVE SUMMARY

Health Auto Export (HAE) by Lybron Sobers is a production-ready iOS app that enables automatic, privacy-first export of Apple Health data via REST APIs. Rather than building native HealthKit integration in Conjure, using Health Auto Export provides:

✅ **No Native HealthKit Development**: Eliminates iOS SDK complexity  
✅ **150+ Health Metrics**: Comprehensive health data without development effort  
✅ **Webhook-Ready**: Direct REST API push to Conjure backend  
✅ **Privacy-First**: No data collection by HAE, only export to endpoints you control  
✅ **Flexible Configuration**: User controls what data exports and frequency (5 min - daily)  
✅ **Cost-Effective**: Premium subscription ($9.99-14.99/year or $4.99/month) vs building native integration  

**Recommended Approach**: Conjure users install HAE, configure webhook to Conjure API endpoint, and Conjure automatically maps exported health metrics to user-defined Measurements.

---

## PART 1: HEALTH AUTO EXPORT DEEP RESEARCH

### 1.1 Product Overview

**Health Auto Export** is an iOS app (available on App Store) that provides comprehensive control over Apple Health data export with privacy as a core principle.

**Developer**: Lybron Sobers  
**Status**: Active development (Version 3.0.11+)  
**Platforms**: iPhone, iPad, Mac  
**Pricing**:
- **Free Tier**: Health widgets, basic charts, 7-day premium trial
- **Basic** ($9.99 one-time): Quick export, Shortcuts automation, detailed metrics
- **Premium** ($4.99/month or $44.99/year): Automatic background sync, all integrations

**Key Philosophy**: User remains in complete control of data. No account required, no data collection, no third-party sharing.

### 1.2 Supported Health Metrics (150+)

#### Core Health Metrics Categories

**Activity & Movement**
- Step Count
- Distance Walked + Running
- Flights Climbed
- Apple Standing Hours (Stand Time)
- Apple Exercise Time
- Apple Move Ring (Active Energy)
- Apple Stand Ring
- Apple Exercise Ring
- Basal Energy Burned
- Active Energy Burned
- Total Energy Burned

**Heart & Cardiovascular**
- Heart Rate (real-time, detailed samples)
- Resting Heart Rate
- Walking Heart Rate Average
- Heart Rate Variability
- Heart Rate Recovery
- Irregular Heart Rhythm Events (Afib)
- Blood Pressure (systolic & diastolic)

**Sleep & Recovery**
- Sleep Analysis (overall sleep duration)
- Sleep Phases (REM, Core, Deep sleep breakdown)
- Mindful Minutes

**Body Metrics**
- Weight
- Height
- Body Mass Index (BMI)
- Body Fat Percentage
- Lean Body Mass
- Waist Circumference

**Respiratory & Oxygen**
- Respiratory Rate
- Oxygen Saturation (SpO2)
- Elevation Gain
- Elevation Loss

**Blood & Nutrition**
- Blood Glucose
- Blood Glucose (Lab)
- Carbohydrate Intake
- Dietary Energy
- Fat Intake
- Fiber Intake
- Protein Intake
- Sodium Intake
- Water Intake
- Vitamin A Intake
- Vitamin B12 Intake
- Caffeine Intake

**Temperature**
- Body Temperature
- Apple Watch Wrist Temperature

**Miscellaneous Health**
- Dietary Cholesterol
- Headache Severity
- Menstrual Flow
- Sexual Activity
- Symptoms (custom, user-defined)
- Medication Administration
- Mood (State of Mind)
- Electrocardiogram (ECG) - detailed sample data
- Hearing Sensitivity
- Chest Pain
- Dizziness

#### Workout Types (70+)

- Running
- Walking
- Hiking
- Cycling
- Swimming
- Yoga
- Pilates
- HIIT
- Rowing
- Elliptical
- Stair Climbing
- Tennis
- Basketball
- Soccer
- American Football
- Badminton
- Baseball
- Boxing
- CrossFit
- Dancing
- Gymnastics
- Hockey
- Kickboxing
- Martial Arts
- Skating
- Skiing
- Snowboarding
- Softball
- Squash
- Surfing
- Table Tennis
- Volleyball
- Water Sports
- Wheelchair Walk + Run
- Wrestling
- Archery
- Bowling
- Climbing
- Golf
- Horse Riding
- Ice Skating
- Roller Skating
- Rugby
- Skateboarding
- Snowshoeing
- Softball
- Stair Stepping
- Step Training
- Tai Chi
- Track and Field
- Volleyball
- Waterski
- Windsurfing
- Plus many more...

#### Workout Data Export Includes
- Active Energy (calories)
- Total Energy Burned
- Distance (running, cycling, swimming, etc.)
- Duration
- Average Heart Rate
- Max Heart Rate
- Heart Rate Recovery
- Step Count
- Swimming Stroke Count
- Workout Routes (GPX format)
- Date, time, timezone
- Elevation gain/loss

### 1.3 Export Formats & Delivery Methods

#### Export Formats Supported
1. **JSON** - Structured data for programmatic parsing
2. **CSV** - Tabular format for spreadsheets/analysis
3. **GPX** - GPS route data for workouts (fitness apps, maps)

#### Delivery/Integration Methods

**Cloud Storage**:
- iCloud Drive (automatic sync to Mac)
- Google Drive
- Dropbox
- Direct file sharing via AirDrop

**Real-Time API Integrations**:
- REST API (custom endpoints) ⭐ **BEST FOR CONJURE**
- MQTT (IoT protocol)
- Home Assistant (smart home)

**Automation**:
- iOS Shortcuts (custom workflows)
- Calendar events logging
- Widgets on home/lock screen

**Export Control**:
- Live Activity widgets (start/stop from lock screen)
- Background sync (Premium)
- Manual quick export
- Scheduled exports

### 1.4 REST API Webhook Integration

#### Configuration in Health Auto Export

Users can configure automatic export to a custom REST endpoint:

```
Settings → Automations → Add New Automation
├── Automation Name: "Send to Conjure"
├── Enabled: Yes
├── Trigger
│   ├── Type: REST API
│   ├── URL: https://app.conjure.io/api/v1/integrations/health-auto-export/sync
│   └── HTTP Method: POST
├── Export Settings
│   ├── Format: JSON
│   ├── Date Range: Last 7 days (or custom)
│   ├── Aggregate Data: Yes/No (user preference)
│   ├── Aggregation Interval: Daily/Hourly/Raw
│   ├── Metrics to Export: [user-selected list]
│   └── Include Workouts: Yes/No
├── Scheduling
│   ├── Sync Cadence: Every 5 minutes to daily
│   └── Batch Requests: Yes (group multiple requests)
└── Request Headers
    ├── Content-Type: application/json
    ├── automation-name: "Send to Conjure"
    ├── automation-id: [HAE-generated ID]
    └── session-id: [unique session identifier]
```

#### Webhook Payload Structure (JSON)

```json
{
  "data": {
    "metrics": [
      {
        "name": "Step Count",
        "type": "step_count",
        "unit": "count",
        "samples": [
          {
            "date": "2026-01-04",
            "value": 8234,
            "start_date": "2026-01-04T00:00:00Z",
            "end_date": "2026-01-04T23:59:59Z"
          }
        ]
      },
      {
        "name": "Heart Rate",
        "type": "heart_rate",
        "unit": "bpm",
        "samples": [
          {
            "date": "2026-01-04T10:30:00Z",
            "value": 72,
            "source": "Apple Watch"
          },
          {
            "date": "2026-01-04T14:15:00Z",
            "value": 68,
            "source": "Apple Watch"
          }
        ]
      },
      {
        "name": "Weight",
        "type": "weight",
        "unit": "kg",
        "samples": [
          {
            "date": "2026-01-04T08:00:00Z",
            "value": 75.2,
            "source": "Withings Scale"
          }
        ]
      },
      {
        "name": "Sleep Analysis",
        "type": "sleep_analysis",
        "unit": "minutes",
        "samples": [
          {
            "date": "2026-01-03",
            "value": 480,
            "start_date": "2026-01-03T22:30:00Z",
            "end_date": "2026-01-04T06:30:00Z",
            "metadata": {
              "deep_sleep": 120,
              "core_sleep": 240,
              "rem_sleep": 120
            }
          }
        ]
      }
    ],
    "workouts": [
      {
        "name": "Running",
        "type": "running",
        "date": "2026-01-04T07:00:00Z",
        "duration_minutes": 30,
        "distance_km": 5.2,
        "active_energy_kcal": 350,
        "total_energy_kcal": 420,
        "average_heart_rate": 145,
        "max_heart_rate": 165,
        "heart_rate_recovery": 28,
        "elevation_gain": 120,
        "elevation_loss": 125,
        "route": "gpx_encoded_or_url"
      }
    ]
  },
  "metadata": {
    "automation_name": "Send to Conjure",
    "automation_id": "automation_uuid_123",
    "session_id": "session_uuid_456",
    "sync_timestamp": "2026-01-04T14:30:00Z",
    "export_date_range": {
      "start": "2026-01-03T00:00:00Z",
      "end": "2026-01-04T23:59:59Z"
    },
    "aggregation": "daily"
  }
}
```

#### Default Request Headers
- `Content-Type: application/json`
- `automation-name: <your automation name>`
- `automation-id: <HAE-generated ID>`
- `session-id: <unique session identifier>`

Custom headers can be added per user configuration.

### 1.5 Security & Privacy

**Data Security**:
- ✅ 100% private and secure - no account required
- ✅ No data is collected by Health Auto Export
- ✅ No third-party SDKs
- ✅ User has full control over what data is exported
- ✅ User controls where data is sent (own endpoints)

**Connection Security**:
- Uses HTTPS (TLS encryption in transit)
- Optional authentication headers
- User can implement API key/token validation on Conjure endpoint

**Privacy Model**:
- Data flows: iPhone → Your Conjure Server (only)
- No intermediate servers
- User retains complete control

### 1.6 Limitations & Considerations

**Current Limitations**:
- iOS only (requires iPhone to sync)
- Mac app lacks some iPhone features
- Background sync requires Premium tier
- Requires manual configuration of API endpoint
- HealthKit permissions required (user grants access)

**Considerations**:
- User must maintain HAE app installed
- Requires Premium ($4.99/month or lifetime) for automatic sync
- Depends on iOS reliability for background task execution
- Cold starts on iOS 15+ may affect sync frequency (Apple OS limitation)

---

## PART 2: INTEGRATION WITH CONJURE ARCHITECTURE

### 2.1 Integration Architecture

```
iPhone (User)
    ↓
Apple Health (native iOS data)
    ↓
Health Auto Export App (export layer)
    ↓
REST Webhook (HTTPS POST to Conjure)
    ↓
Conjure Backend
    ├── Health Data Ingestion Endpoint
    ├── Metric Mapping Engine
    ├── Measurement Storage (MeasurementEntries table)
    ├── Rules Engine (auto-complete habits)
    └── Analytics/Sync
    ↓
Conjure Database
    ├── MeasurementEntries (health data storage)
    ├── Integrations (track HAE sync status)
    └── ObjectiveProgress (track toward goals)
    ↓
Conjure Frontend
    ├── User maps HAE metrics → Conjure Measurements
    ├── View imported data in Measurements tab
    ├── Use in Rules (auto-complete habits)
    └── Track objectives via measurements
```

### 2.2 Backend Integration Endpoints

#### New API Endpoint: Health Auto Export Webhook

```
POST /api/v1/integrations/health-auto-export/sync
```

**Authentication**:
- Bearer Token (JWT from Conjure auth)
- Custom webhook secret (optional, user-configurable)

**Request Body**: Health Auto Export JSON payload (see section 1.4)

**Response**:
```json
{
  "status": "success",
  "message": "Health data ingested",
  "metrics_processed": 12,
  "workouts_processed": 2,
  "next_sync_expected": "2026-01-04T15:35:00Z"
}
```

**Processing Logic**:
1. Parse incoming JSON from HAE
2. For each metric:
   - Extract name, type, unit, samples
   - Match against user's Measurement mappings
   - Create MeasurementEntry records
3. For each workout:
   - Create custom Measurement entry or dedicated Workout record
   - Extract heart rate, distance, calories
4. Execute Rules Engine:
   - Check if any rules trigger on imported data
   - Auto-complete habits if conditions met
5. Update Integration status:
   - Last sync timestamp
   - Next expected sync
   - Data freshness indicator

#### Database Updates Required

**Integrations Table** (new columns):
```sql
ALTER TABLE Integrations ADD COLUMN (
  health_auto_export_sync_status VARCHAR(20), -- "syncing", "success", "error", "idle"
  last_sync_timestamp TIMESTAMP,
  next_expected_sync TIMESTAMP,
  metrics_mapped JSON, -- track which HAE metrics map to Measurements
  sync_errors TEXT, -- log sync issues
  webhook_secret VARCHAR(255) -- for security
);
```

**Measurements Table** (new columns):
```sql
ALTER TABLE Measurements ADD COLUMN (
  source VARCHAR(50), -- "manual", "health_auto_export", "apple_health", etc.
  health_auto_export_metric_name VARCHAR(255), -- e.g., "Step Count", "Heart Rate"
  health_auto_export_metric_type VARCHAR(255), -- e.g., "step_count", "heart_rate"
  auto_complete_habits BOOLEAN DEFAULT FALSE, -- enable rules on this measurement
  import_enabled BOOLEAN DEFAULT TRUE
);
```

**New Mapping Table** (optional, for complex mappings):
```sql
CREATE TABLE HealthAutoExportMetricMappings (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  health_auto_export_metric_name VARCHAR(255), -- "Step Count"
  health_auto_export_metric_type VARCHAR(255), -- "step_count"
  conjure_measurement_id UUID, -- maps to Measurement
  create_custom_measurement BOOLEAN, -- auto-create if missing
  aggregation_interval VARCHAR(20), -- "daily", "hourly", "raw"
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP
);
```

### 2.3 User Flow: Setup & Configuration

#### User Journey: Enable Health Auto Export Integration

**Step 1: Install Health Auto Export App**
- User downloads HAE from App Store
- Authorizes HAE to access Apple Health
- Selects which metrics to export (or "all")

**Step 2: Configure HAE Webhook**
In Health Auto Export app:
```
Settings → Automations → Add
├── Name: "Sync to Conjure"
├── Type: REST API
├── URL: https://app.conjure.io/api/v1/integrations/health-auto-export/sync
├── Sync Cadence: Every 30 minutes (or user preference)
├── Batch Requests: Yes
├── Export Format: JSON
├── Aggregate Data: Daily (recommended) or Raw
└── Confirm
```

**Step 3: Configure in Conjure**
In Conjure app:
```
Settings → Integrations → Health Auto Export
├── Status: Waiting for first sync...
├── Connect HAE
│   ├── Enter webhook URL: [auto-filled]
│   ├── Copy webhook secret
│   └── Paste into HAE settings (optional)
├── Awaiting first sync...
└── Once first sync arrives:
    ├── Status: Connected ✓
    ├── Last sync: 2 minutes ago
    ├── Next sync: in 28 minutes
    ├── Metrics available: [auto-detected list]
    └── View sync history
```

**Step 4: Map Metrics to Measurements**
In Conjure app:
```
Settings → Integrations → Health Auto Export → Map Metrics
├── Available HAE Metrics:
│   ├── ☑ Step Count
│   ├── ☑ Heart Rate
│   ├── ☑ Weight
│   ├── ☑ Sleep Analysis
│   └── ... [13 more]
├── For each metric:
│   ├── Auto-create as Measurement?
│   ├── Link to existing Measurement?
│   └── Enable auto-complete rules?
├── Example: Weight
│   ├── HAE Metric: Weight
│   ├── Conjure Measurement: Body Weight (kg)
│   ├── Auto-complete: "Log weight" habit
│   └── Save mapping
└── Save all mappings
```

**Step 5: Create Rules (Optional)**
In Conjure app:
```
Rules → Add New Rule
├── Trigger: Health data imported from Health Auto Export
├── Condition: Weight measurement logged
├── Action: Complete "Log daily weight" habit
├── Save rule

Rules → Add New Rule
├── Trigger: Health data imported from Health Auto Export
├── Condition: Steps > 10000 today
├── Action: Complete "10k steps" habit + show celebration
├── Save rule
```

### 2.4 Metric Mapping UI Component

**Design**: Metric mapping interface in Conjure settings

```
Health Auto Export Metrics → Conjure Measurements

┌─────────────────────────────────────────────────────────┐
│ Available Metrics from Health Auto Export               │
│ Last synced: 2 minutes ago · 18 metrics detected       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ ✓ Step Count                                           │
│   Detected: 8,234 steps/day (average)                  │
│   Map to: [ Dropdown: None selected ]                  │
│   Or: ⊕ Create new Measurement "Daily Steps"          │
│   Auto-complete habits:                                │
│     ☑ "10k steps"  (trigger: count > 10000)           │
│                                                         │
│ ✓ Heart Rate                                           │
│   Detected: 72 bpm (current), 145 bpm (max workout)   │
│   Map to: [ Dropdown: "Heart Rate (bpm)" selected ]   │
│   Auto-complete habits:                                │
│     ☐ "Log heart rate" (trigger: any data)            │
│                                                         │
│ ✓ Weight                                               │
│   Detected: 75.2 kg (latest reading)                  │
│   Map to: [ Dropdown: None selected ]                  │
│   Or: ⊕ Create new Measurement "Body Weight"          │
│   Auto-complete habits:                                │
│     ☑ "Daily weigh-in" (trigger: any reading)         │
│     ☐ "Reach 70kg goal" (trigger: value ≤ 70)         │
│                                                         │
│ ✓ Sleep Analysis                                       │
│   Detected: 480 min/night (Deep: 120, REM: 120)       │
│   Map to: [ Dropdown: None selected ]                  │
│   Or: ⊕ Create new Measurement "Sleep Duration"       │
│   Auto-complete habits:                                │
│     ☑ "Get 8 hours sleep" (trigger: ≥ 480 min)        │
│                                                         │
│ ✓ Resting Heart Rate                                   │
│   Detected: 62 bpm                                      │
│   Map to: [ Dropdown: None selected ]                  │
│   Or: ⊕ Create new Measurement "Resting HR"           │
│                                                         │
│ [+5 more metrics visible when scrolled]                │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ [ Save Mappings ]  [ Reset ]  [ Auto-map all ]         │
└─────────────────────────────────────────────────────────┘
```

### 2.5 Data Storage & Querying

#### How Health Data is Stored

When HAE syncs weight data:
```
MeasurementEntries
├── id: uuid
├── user_id: uuid (authenticated user)
├── measurement_id: uuid (links to "Body Weight" Measurement)
├── value: 75.2
├── date: 2026-01-04T08:00:00Z
├── notes: "Synced from Health Auto Export"
├── source: "health_auto_export"
├── created_at: 2026-01-04T14:30:00Z
└── health_auto_export_data:
    {
      "metric_name": "Weight",
      "metric_type": "weight",
      "unit": "kg",
      "source_device": "Withings Scale",
      "original_timestamp": "2026-01-04T08:00:00Z"
    }
```

#### Querying User's Health Data

```sql
-- Get last 30 days of weight measurements
SELECT * FROM MeasurementEntries
WHERE user_id = $1
  AND measurement_id = (SELECT id FROM Measurements WHERE name = 'Body Weight')
  AND created_at >= NOW() - INTERVAL '30 days'
ORDER BY date DESC;

-- Get all synced health data today
SELECT m.name, me.value, m.unit, me.date
FROM MeasurementEntries me
JOIN Measurements m ON me.measurement_id = m.id
WHERE me.user_id = $1
  AND me.source = 'health_auto_export'
  AND DATE(me.date) = CURRENT_DATE
ORDER BY me.date DESC;

-- Find measurements that should auto-complete habits
SELECT DISTINCT m.id, m.name
FROM Measurements m
WHERE m.user_id = $1
  AND m.auto_complete_habits = TRUE
  AND m.source = 'health_auto_export'
  AND EXISTS (
    SELECT 1 FROM MeasurementEntries
    WHERE measurement_id = m.id
    AND created_at >= NOW() - INTERVAL '1 hour'
  );
```

---

## PART 3: IMPLEMENTATION ROADMAP

### Phase 1: Basic Webhook Integration (1-2 weeks)

**Backend**:
- ✅ Create `/api/v1/integrations/health-auto-export/sync` endpoint
- ✅ Parse incoming HAE JSON payload
- ✅ Validate webhook (signature, rate limiting)
- ✅ Create MeasurementEntries from metrics
- ✅ Log sync activity and errors
- ✅ Unit test webhook ingestion

**Frontend**:
- ✅ Settings page: "Health Auto Export" integration card
- ✅ Display: connection status, last sync time, next expected sync
- ✅ Copy webhook URL button (for HAE configuration)
- ✅ Test sync button (manual trigger)
- ✅ View sync history log

**Database**:
- ✅ Add columns to Integrations table
- ✅ Add columns to Measurements table
- ✅ Create sync logs table

**Manual Testing**:
- Simulate HAE webhook with curl/Postman
- Verify data persists correctly
- Test error handling

### Phase 2: Metric Mapping UI (1-2 weeks)

**Backend**:
- ✅ Endpoint: List available HAE metrics from last sync
- ✅ Endpoint: Save metric mappings
- ✅ Endpoint: Auto-detect common metric names
- ✅ Validate mapping consistency

**Frontend**:
- ✅ Metric mapping UI component (see section 2.4)
- ✅ Auto-create Measurement buttons
- ✅ Link to existing Measurements
- ✅ Preview sample values from HAE
- ✅ Save/Reset buttons

**UX**:
- ✅ First-time setup wizard
- ✅ Helpful tooltips explaining each metric
- ✅ Sample values from HAE to build confidence
- ✅ Success notifications

### Phase 3: Rules Engine Integration (1-2 weeks)

**Backend**:
- ✅ Rules engine recognizes `source = 'health_auto_export'`
- ✅ Implement trigger: "Health data imported"
- ✅ Conditions: measurement value, comparison operators
- ✅ Actions: complete habit, log measurement, notify user

**Frontend**:
- ✅ Rules builder supports HAE triggers
- ✅ Template rules for common patterns
  - "If steps > 10,000 → complete habit"
  - "If weight updated → log measurement"
  - "If sleep > 8 hours → celebrate"

**Example Rules**:
```
Rule 1: Auto-complete habit from HAE data
├── Trigger: Health data imported from HAE
├── Condition: Step Count > 10,000
└── Action: Complete "10k steps" habit

Rule 2: Sleep milestone celebration
├── Trigger: Health data imported from HAE
├── Condition: Sleep duration >= 8 hours
└── Action: Complete "Get 8 hours sleep" + Confetti animation

Rule 3: Weight tracking
├── Trigger: Health data imported from HAE
├── Condition: Weight measurement logged
└── Action: Complete "Log daily weight" habit + Objective progress update
```

### Phase 4: Advanced Features (Future)

- 📌 Data aggregation (rolling averages, trend detection)
- 📌 Anomaly detection (unusual values flagged)
- 📌 Custom derived metrics (e.g., "Calories burned - Calories consumed")
- 📌 HAE sync reliability dashboard (uptime, sync success rate)
- 📌 Bulk metric adjustment (unit conversion, scaling)
- 📌 Export to Health Auto Export (two-way sync, experimental)

---

## PART 4: BENEFITS & TRADE-OFFS

### 4.1 Benefits of Using Health Auto Export

| Benefit | Impact |
|---------|--------|
| **No HealthKit SDK Development** | Saves 6-8 weeks of iOS development |
| **150+ Metrics Out of the Box** | Users get comprehensive health tracking without Conjure building each integration |
| **Privacy-First Design** | HAE never collects data; users control where data goes |
| **Mature Product** | HAE is production-grade with 4.3★ rating, 300+ reviews |
| **Low Conjure Cost** | Only need webhook endpoint, no complex sync logic |
| **User Control** | Users decide what metrics to export, sync frequency |
| **Works with Existing iOS** | No breaking changes to Conjure iOS app |
| **Extensible** | Users can use HAE to export to multiple services simultaneously |

### 4.2 Trade-offs & Limitations

| Trade-off | Mitigation |
|-----------|-----------|
| **Requires HAE Installation** | HAE is free to try (7 days), then $9.99/year basic or $4.99/month premium. Clear ROI for users. |
| **Premium Tier for Auto-Sync** | Free tier has manual export; recommend Premium as upsell in Conjure marketing |
| **iOS Only (initially)** | 80% of Conjure users expected on iOS. Android HAE not available (developer constraint). |
| **No Direct HealthKit Access** | Conjure still needs HealthKit for native Apple Watch integration (future). HAE supplements for phone/device syncs. |
| **Depends on iOS Background Execution** | Subject to iOS memory management and task scheduling. Not Conjure's responsibility. |
| **HAE Must Stay Installed** | Single point of failure if user uninstalls. Mitigate with educational content. |
| **Configuration Complexity** | HAE setup has a learning curve. Document thoroughly; offer setup assistance. |

### 4.3 Competitive Comparison

| Feature | Native HealthKit | Health Auto Export | Combined Approach |
|---------|-----------------|-------------------|-------------------|
| **Development Effort** | 8-10 weeks | 2-3 weeks | 10-13 weeks total |
| **Maintenance Burden** | High (iOS updates) | Low (HAE maintains) | Medium |
| **Data Coverage** | Limited (what we build) | 150+ metrics | Best of both |
| **Cost to User** | Included | $9.99-44.99/yr | Modest additional cost |
| **Privacy** | Apple's privacy model | User-controlled export | User-controlled |
| **Background Sync** | iOS built-in | HAE Premium required | HAE handles it |

**Recommended**: Use Health Auto Export as primary integration, plan native HealthKit for future (1-2 year roadmap).

---

## PART 5: DETAILED INTEGRATION PROPOSAL

### 5.1 Feature Specification

#### Feature: Health Auto Export Integration

**Feature Name**: Apple Health Data Sync via Health Auto Export  
**Priority**: P1 (after MVP habits/objectives)  
**Phase**: Phase 1.5 (Integrations, but before native HealthKit)  
**Effort**: 3-4 weeks (M/L story points: 34)

**User Story**:
```
AS a Conjure user
I WANT TO automatically sync my Apple Health data from Health Auto Export
SO THAT I can track health metrics without manual logging and auto-complete habits

Acceptance Criteria:
✓ User can configure Health Auto Export to send data to Conjure webhook
✓ Conjure displays sync status (last sync, next sync)
✓ User can map HAE metrics to Conjure Measurements
✓ Health data appears in Measurements tab with timestamps
✓ User can create rules to auto-complete habits on health data
✓ Sync errors are logged and displayed to user
✓ Works with 100+ HAE metrics without Conjure code changes
```

#### Sub-Features & Tasks

**Backend (10 pts)**:
1. Create health-auto-export webhook endpoint (2 pts)
2. Parse and validate HAE JSON payload (2 pts)
3. Auto-create MeasurementEntries from HAE data (2 pts)
4. Handle metric mappings and unmapped metrics (2 pts)
5. Webhook error handling and retry logic (2 pts)

**Frontend (8 pts)**:
1. Integration settings page design (2 pts)
2. Metric mapping UI component (3 pts)
3. Sync status display and history (2 pts)
4. Documentation and setup guide (1 pt)

**Database (3 pts)**:
1. Schema updates for Integrations/Measurements (2 pts)
2. Sync logs table (1 pt)

**Testing (5 pts)**:
1. Unit tests for webhook parsing (2 pts)
2. Integration tests for end-to-end flow (2 pts)
3. Manual testing & bug fixes (1 pt)

**Total**: 26 story points (~3 weeks with 1 engineer)

### 5.2 Implementation Details

#### API Endpoint Specification

```
POST /api/v1/integrations/health-auto-export/sync

Authentication: Bearer {jwt_token}
Content-Type: application/json

Request Body: [HAE payload from section 1.4]

Response: {
  "status": "success|error",
  "message": "...",
  "metrics_processed": 12,
  "workouts_processed": 2,
  "errors": [
    {
      "metric": "Unknown Metric X",
      "reason": "No mapping found"
    }
  ],
  "next_sync_expected": "2026-01-04T15:05:00Z"
}
```

#### Key Implementation Components

**1. Webhook Handler** (`handlers/healthAutoExportWebhook.ts`):
```typescript
export async function handleHealthAutoExportSync(
  req: Request,
  res: Response
) {
  try {
    // 1. Validate request (JWT auth, signature)
    const user = validateAuth(req);
    
    // 2. Parse payload
    const payload = req.body;
    validatePayload(payload);
    
    // 3. Process metrics
    const metricsProcessed = await processMetrics(
      user.id,
      payload.data.metrics
    );
    
    // 4. Process workouts
    const workoutsProcessed = await processWorkouts(
      user.id,
      payload.data.workouts
    );
    
    // 5. Execute rules
    await executeRules(user.id, 'health_auto_export');
    
    // 6. Update integration status
    await updateIntegrationStatus(user.id, {
      last_sync_timestamp: new Date(),
      health_auto_export_sync_status: 'success'
    });
    
    return res.json({
      status: 'success',
      metrics_processed: metricsProcessed,
      workouts_processed: workoutsProcessed
    });
  } catch (error) {
    // Log error, return 400/500
    logError(user.id, error);
    return res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
}
```

**2. Metric Processor** (`services/healthAutoExportProcessor.ts`):
```typescript
async function processMetrics(
  userId: string,
  metrics: HealthMetric[]
) {
  const results = [];
  
  for (const metric of metrics) {
    // Check if user has mapping
    const mapping = await getMeasurementMapping(
      userId,
      metric.type
    );
    
    if (!mapping) {
      // Unmapped metric - either skip or create default
      logUnmappedMetric(userId, metric);
      continue;
    }
    
    // Create MeasurementEntry for each sample
    for (const sample of metric.samples) {
      const entry = await createMeasurementEntry({
        user_id: userId,
        measurement_id: mapping.measurement_id,
        value: sample.value,
        date: new Date(sample.date),
        notes: `Synced from Health Auto Export`,
        source: 'health_auto_export',
        metadata: {
          metric_name: metric.name,
          metric_type: metric.type,
          unit: metric.unit,
          original_sample: sample
        }
      });
      results.push(entry);
    }
  }
  
  return results.length;
}
```

**3. Metric Mapping Service** (`services/metricMapping.ts`):
```typescript
// Get or create measurement mapping
async function getMeasurementMapping(
  userId: string,
  haeMetricType: string
): Promise<Mapping | null> {
  // Try to find explicit mapping
  let mapping = await Mapping.findOne({
    user_id: userId,
    health_auto_export_metric_type: haeMetricType
  });
  
  if (mapping) return mapping;
  
  // Try auto-mapping (fuzzy match)
  const autoMapped = await autoMapMetric(
    userId,
    haeMetricType
  );
  
  if (autoMapped) {
    // Create mapping for future syncs
    mapping = await Mapping.create({
      user_id: userId,
      health_auto_export_metric_type: haeMetricType,
      measurement_id: autoMapped.measurement_id,
      active: true
    });
    return mapping;
  }
  
  return null;
}

// Auto-map based on metric name similarity
async function autoMapMetric(
  userId: string,
  haeMetricType: string
): Promise<Measurement | null> {
  const haeMetricName = HAE_METRIC_NAMES[haeMetricType];
  
  // Find Measurement with similar name
  const measurement = await Measurement.findOne({
    user_id: userId,
    name: { $regex: haeMetricName, $options: 'i' } // case-insensitive
  });
  
  return measurement || null;
}
```

**4. Rules Engine Integration** (`services/rulesEngine.ts`):
```typescript
// Execute rules triggered by HAE sync
async function executeRulesForHealthAutoExportSync(
  userId: string
) {
  // Get all active rules with HAE trigger
  const rules = await Rule.find({
    user_id: userId,
    trigger_type: 'health_data_imported',
    enabled: true
  });
  
  for (const rule of rules) {
    // Evaluate conditions
    const conditions = rule.conditions; // [{field: 'metric_type', operator: '=', value: 'step_count'}, ...]
    
    // Get latest HAE metrics
    const latestMetrics = await getLatestHealthAutoExportMetrics(userId);
    
    // Check if conditions match
    if (evaluateConditions(conditions, latestMetrics)) {
      // Execute actions
      for (const action of rule.actions) {
        if (action.type === 'complete_habit') {
          await completeHabit(userId, action.habit_id);
        } else if (action.type === 'log_measurement') {
          // etc...
        }
      }
    }
  }
}
```

### 5.3 Frontend UI Mockups

#### Settings Page: Health Auto Export Integration

```
┌─────────────────────────────────────────────────────────┐
│ Settings > Integrations > Health Auto Export           │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ HEALTH AUTO EXPORT                                      │
│ Sync Apple Health data automatically                   │
│                                                         │
│ Status: ✓ Connected                                    │
│ Last sync: 3 minutes ago                              │
│ Next sync: in 27 minutes                              │
│                                                         │
│ ┌─────────────────────────────────────────────────────┐│
│ │ Webhook URL (copy to Health Auto Export)             ││
│ │ https://app.conjure.io/api/.../sync  [Copy]         ││
│ └─────────────────────────────────────────────────────┘│
│                                                         │
│ [ Manage Metric Mappings ]                            │
│                                                         │
│ Detected Metrics (18)                                  │
│ ✓ Step Count                                           │
│ ✓ Heart Rate                                           │
│ ✓ Weight                                               │
│ ✓ Sleep Analysis                                       │
│ ... [+14 more]                                          │
│                                                         │
│ Sync History                                           │
│ Jan 4, 2:30 PM    ✓  12 metrics, 2 workouts         │
│ Jan 4, 2:00 PM    ✓  12 metrics, 1 workout          │
│ Jan 4, 1:30 PM    ✓  12 metrics, 0 workouts         │
│                                                         │
│ [ Test Sync ]  [ Disconnect ]                         │
└─────────────────────────────────────────────────────────┘
```

#### Measurements Tab: Showing Synced Data

```
┌─────────────────────────────────────────────────────────┐
│ Measurements > All                                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ Step Count (steps)                   [Toggle: ON]      │
│ Last: 8,234 steps  |  Today                           │
│ Avg: 7,800/day     |  7 days                          │
│ Synced from Health Auto Export                         │
│                                                         │
│ Weight (kg)                          [Toggle: ON]      │
│ Latest: 75.2 kg  |  This morning                      │
│ Synced from Health Auto Export                         │
│                                                         │
│ Heart Rate (bpm)                     [Toggle: ON]      │
│ Current: 72 bpm  |  2 minutes ago                     │
│ Max today: 145 bpm  |  During workout                │
│ Synced from Health Auto Export                         │
│                                                         │
│ Sleep Duration (min)                 [Toggle: ON]      │
│ Last night: 480 min (8 hours)                         │
│ Average: 450 min/night                                │
│ Synced from Health Auto Export                         │
│                                                         │
│ More measurements...                                   │
└─────────────────────────────────────────────────────────┘
```

---

## PART 6: MARKETING & USER EDUCATION

### 6.1 Go-to-Market Messaging

**Feature Launch Title**: "Connect Apple Health Automatically with Health Auto Export"

**Tagline**: "Your health data, your way. Zero friction, 150+ metrics."

**Key Messaging**:
- 🏥 **150+ health metrics** - from step count to ECG
- 🔄 **Automatic syncing** - set it once, then forget it
- 🤝 **Zero data collection** - Health Auto Export never touches your data
- 🎯 **Auto-complete habits** - workouts and health milestones trigger habit completion
- 📊 **Better insights** - see how health metrics influence your other habits

### 6.2 Educational Content

**Conjure Blog Post**: "How to Sync Apple Health with Conjure Using Health Auto Export"
- Explain HAE's privacy model
- Step-by-step setup guide
- 5 example use cases (weight loss tracking, fitness goals, sleep improvement)
- Video tutorial (5 min)

**In-App Onboarding**:
- Settings → Integrations card highlights "New: Health Auto Export"
- Modal: "Automatically track 150+ health metrics. Takes 2 minutes to setup."
- Links to video, article, and HAE App Store page

**YouTube Videos**:
1. Setup tutorial (5 min)
2. Mapping metrics to measurements (3 min)
3. Creating rules for health data (4 min)
4. Use case: Weight loss journey (6 min)

### 6.3 Pricing & Packaging

**Conjure Premium Includes**: Health Auto Export integration (available to any connected service)

**Health Auto Export Pricing** (user pays separately):
- Basic: $9.99 one-time (manual export)
- Premium: $4.99/month or $44.99/year (automatic sync)

**Recommendation**: Feature in Conjure marketing as value-add, not upsell. Users who want automatic health tracking will naturally upgrade HAE.

---

## PART 7: RECOMMENDATIONS & NEXT STEPS

### 7.1 Recommended Approach

**✅ ADOPT**: Use Health Auto Export as primary iOS health integration strategy

**Rationale**:
1. **Fast Time-to-Market**: 3-4 weeks vs 8-10 weeks for native HealthKit
2. **User Control**: Users decide what data to export; no forced data collection
3. **Comprehensive**: 150+ metrics without Conjure build effort
4. **Mature Solution**: Production-grade app with thousands of users
5. **Cost-Effective**: Reasonable pricing for users; minimal Conjure dev cost

### 7.2 Implementation Timeline

| Phase | Duration | Deliverable |
|-------|----------|-------------|
| Phase 1 | Week 1-2 | Webhook endpoint + basic sync |
| Phase 2 | Week 3-4 | Metric mapping UI + documentation |
| Phase 3 | Week 5-6 | Rules engine integration + testing |
| **Total** | **6 weeks** | **Production-ready integration** |

### 7.3 Success Metrics

**Technical**:
- ✅ Webhook endpoint processes 100% of HAE payloads correctly
- ✅ MeasurementEntries created accurately for all metric types
- ✅ No data loss or duplication
- ✅ Sync latency < 2 minutes (HAE → Conjure DB)

**User**:
- ✅ 50%+ of premium users connect HAE within 30 days of launch
- ✅ 4.5+ rating for integration feature
- ✅ 30%+ of health metrics auto-complete habits
- ✅ 20%+ of users create health-based rules

**Product**:
- ✅ Reduced feature requests for "Apple Health integration"
- ✅ Increased engagement with Measurements and Objectives
- ✅ Positive feedback on health tracking experience

### 7.4 Future Enhancements (Post-MVP)

**Short-term** (3-6 months):
- [ ] Data aggregation & rolling averages
- [ ] Anomaly detection (unusual values)
- [ ] Trend analysis & insights
- [ ] Custom derived metrics

**Medium-term** (6-12 months):
- [ ] Apple Watch native support (consider native HealthKit for watch complications)
- [ ] Two-way sync (Conjure → HAE experimental)
- [ ] Advanced analytics dashboard
- [ ] Wearable device support (Fitbit, Oura, etc.)

**Long-term** (12+ months):
- [ ] AI-powered health insights
- [ ] Predictive analytics (predict missed habits)
- [ ] Social health challenges
- [ ] Healthcare provider integration

### 7.5 Decision Checklist

- [x] HAE capabilities meet Conjure requirements for health integration
- [x] REST API webhook integration feasible
- [x] User privacy/security model aligns with Conjure values
- [x] Development effort reasonable (3-4 weeks)
- [x] User experience compelling (metric mapping, auto-complete)
- [x] Pricing sustainable for users ($4.99/mo HAE Premium)
- [x] No breaking changes to Conjure architecture
- [x] Clear path to success metrics

---

## CONCLUSION

Health Auto Export offers Conjure an exceptional opportunity to deliver comprehensive Apple Health integration without the burden of native HealthKit development. With 150+ metrics, webhook support, privacy-first design, and a mature product, HAE is the ideal partner for enabling automatic health data syncing in Conjure.

**Recommendation**: Prioritize Health Auto Export integration in Q1 2026, launch by end of Q1, and plan native HealthKit support for Q4 2026 or later.

This approach delivers user value quickly, maintains development velocity, and positions Conjure as the habit tracking platform that truly understands the intersection of daily habits and health outcomes.

---

**Document Prepared By**: Product & Engineering Team  
**Date**: January 2026  
**Status**: Ready for Executive Review & Development Kickoff