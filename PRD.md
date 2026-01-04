# Conjure - Product Requirements Document (PRD)
## Comprehensive Specification for Building a Habit Tracking & Behavior Management Platform

**Document Version**: 1.0  
**Last Updated**: January 2026  
**Status**: PRD for Full Rebuild  
**Target Audience**: Product, Engineering, Design, QA teams

---

## EXECUTIVE SUMMARY

Conjure is a sophisticated habit tracking, time management, and behavioral achievement platform designed for users who want more than simple streak counting. It combines habits, time tracking, objectives, and measurements into a unified data-driven system powered by a sophisticated rules engine.

**Key Differentiator**: Graph-based habit relationships visualization combined with powerful automation capabilities, offering both simplicity for casual users and sophistication for advanced automation enthusiasts.

**Core Philosophy**: Data-first design where habits, time, measurements, and goals are all connected through a flexible data layer that powers intelligent automation and insights.

---

## 1. VISION & STRATEGIC GOALS

### 1.1 Product Vision
Enable users to build better habits and achieve their goals through data-driven insights, intelligent automation, and understanding how their daily habits interconnect to create larger behavioral systems.

### 1.2 Strategic Goals
1. **Democratize habit tracking** - provide both simple and sophisticated interfaces
2. **Enable automation** - reduce friction through rules engine and integrations
3. **Show the big picture** - visualize habit networks and relationships
4. **Integrate the ecosystem** - connect with health, productivity, and fitness platforms
5. **Empower developers** - provide robust API for community-built tools
6. **Build community** - foster developer ecosystem and peer support

### 1.3 Success Metrics
- User retention after 30 days: >40%
- Premium conversion rate: >8%
- Active habit tracking rate: >60% of logged-in users
- API usage growth: month-over-month increase in custom integrations
- Community engagement: Discord member growth and ConjureKit contributions

---

## 2. TARGET USERS

### 2.1 Primary User Personas

#### Persona 1: "Data-Driven David" (45%, primary revenue driver)
- **Background**: Software engineer, product manager, analyst
- **Goals**: Track complex habits with automation, understand behavior patterns
- **Pain Points**: Existing habit apps too simple, no automation support
- **Technology**: Advanced (command line comfortable)
- **Use Cases**: Rules-based automation, API integrations, custom dashboards
- **Willingness to Pay**: $14.99/month

#### Persona 2: "Goal-Focused Grace" (30%, high LTV)
- **Background**: Executive, entrepreneur, goal-driven professional
- **Goals**: Connect daily habits to meaningful objectives
- **Pain Points**: Disconnected tools (habits vs goals), no time tracking integration
- **Technology**: Intermediate (power user of productivity apps)
- **Use Cases**: Objective tracking, time allocation, progress dashboards
- **Willingness to Pay**: $8.99/month

#### Persona 3: "Health-Conscious Hannah" (20%, high engagement)
- **Background**: Fitness enthusiast, health-conscious individual
- **Goals**: Track workouts, weight, sleep, integrate with health devices
- **Pain Points**: Manual logging, disconnected health platforms
- **Technology**: Intermediate (smartphone native)
- **Use Cases**: Apple Health/Strava integration, fitness tracking, habit streaks
- **Willingness to Pay**: $8.99/month

#### Persona 4: "Developer Daniel" (5%, high LTV & engagement)
- **Background**: Software engineer, open source contributor
- **Goals**: Build integrations, extend platform with custom tools
- **Pain Points**: Limited API access in other apps, closed ecosystems
- **Technology**: Expert
- **Use Cases**: API integration, webhook automation, tool building
- **Willingness to Pay**: Free or $8.99/month for full API access

### 2.2 User Segments by Use Case
- **Fitness Enthusiasts**: Apple Health, Strava, Withings integration
- **Productivity Professionals**: Time tracking, objectives, Zapier
- **Data Analysts**: Custom measurements, dashboards, trend analysis
- **GTD/Productivity System Users**: Objectives, time blocking, project allocation
- **Software Developers**: API usage, webhook automation, custom tools
- **Behavioral Scientists**: Habit relationship analysis, network visualization

---

## 3. CORE PRODUCT FEATURES

### 3.1 Habits Module (P0 - Required for MVP)

#### 3.1.1 Basic Habit Management
**Requirement**: Users can create, edit, delete, and organize habits with flexible completion types.

**Features**:
- Create habit with name, description, category, color, emoji icon
- Organize habits into categories/groups
- Tag habits for flexible filtering
- Archive or delete habits
- Habit notes and instructions
- Search and filter habits
- Bulk operations (select multiple, archive, delete)

**Completion Types** (user can select per habit):
- Binary/Boolean (yes/no, done/not done)
- Numeric (target: 100 push-ups, track: 25, 50, 75, 100)
- Duration (target: 30 minutes, track hours and minutes)
- Progress (0-100 scale or custom range)
- Text (notes, journal entries)
- Counter (manual count increments)

**Streak & History**:
- Automatic streak counting
- Historical streak records (past 5 best streaks)
- Completion calendar showing all logged completions
- Streak preservation: skip day without breaking, emergency mode
- Sick days handling (optional exceptions)

#### 3.1.2 Habits V2 Advanced Features
**Requirement**: Support sophisticated habit tracking with versioning and progressive patterns.

**Features**:
- **Multiple times per day**: Allow completing same habit multiple times
- **Progress-based habits**: Track incremental improvements (0-100% progress per day)
- **Smart Habits**: Automated completion based on conditions
- **Habit versioning**: Update habit definition with version history preserved
  - Track when habit changed
  - View old habit definitions
  - Compare habit versions
  - Optional: Show statistics per version
- **Advanced completion patterns**: Custom frequency (every other day, 2x per week, etc.)

#### 3.1.3 Notifications & Reminders
**Requirement**: Flexible notification system that adapts to user preferences.

**Features**:
- **Reminder Configuration**:
  - Set 0-n reminders per habit
  - Custom notification text (default + personalized message)
  - Specific times or time windows (9-10 AM)
  - Days of week selection
  - Skip weekends option
  
- **Smart Reminders**:
  - Suggest optimal times based on completion history
  - Learn user patterns and recommend times
  - Adaptive timing (adjust if consistently snoozed)
  - Quiet hours respect (do not disturb)
  
- **Notification Types**:
  - In-app notifications (persistent, dismissable)
  - Push notifications (iOS/Android)
  - Email reminders (optional)
  - SMS reminders (premium, optional phase 2)

#### 3.1.4 Habit Interface & Views
**Requirement**: Multiple interface modes supporting both simple and advanced users.

**Simple Mode**:
- Today's habits (checklist view)
- One-click completion
- Progress rings showing completion percentage
- Streak display
- Minimal settings

**Sophisticated Mode**:
- All simple mode features PLUS:
- Advanced filtering (by category, tag, status)
- Calendar view with completion patterns
- Custom columns (streak, days since last, last completion)
- Habit relationships panel
- Automation rules panel
- Time tracking integration
- Custom dashboard building

#### 3.1.5 Daily Interface
**Features**:
- Date selector (jump to any date)
- Today's habits list with current progress
- Quick add buttons for incomplete habits
- Summary: X of Y habits completed
- Confetti animation on milestone (7th day, 30-day streak, etc.)
- Emoji celebration on completion
- Quick navigation (keyboard shortcuts)

### 3.2 Time Tracking Module (P0 - MVP)

#### 3.2.1 Core Time Entry
**Requirement**: Seamless time tracking integrated with habits and objectives.

**Features**:
- **Quick time entry**:
  - Start/stop timer (track in real-time)
  - Manual duration entry (I worked 2 hours 30 minutes)
  - Backdated entries (log past time)
  - Snap to habits (allocate to habit)
  
- **Time entry metadata**:
  - Associated habit (optional)
  - Associated objective/project (optional)
  - Notes/description
  - Category/tag
  - Billable flag
  - Client/project assignment
  
- **Time entry views**:
  - Daily time log
  - Weekly time summary
  - Monthly time total
  - Project breakdown
  - Billable vs non-billable

#### 3.2.2 Time & Habit Integration
**Features**:
- **Time-based habit completion**: 
  - Habit: "Exercise 30 minutes"
  - When 30 minutes of exercise time logged → habit completes
  - Support for time ranges (30-60 minutes)
  
- **Habit from time entry**: 
  - Log 1 hour time → auto-complete "1+ hours work" habit
  - Multiple completions per day support
  
- **Time tracking objective**:
  - Goal: "1000 hours coding this year"
  - Time tracking feeds into objective progress

#### 3.2.3 Reports & Analytics
**Features**:
- Total time by project (pie chart)
- Time trends (weekly averages)
- Billable hours summary
- Time allocation (how time distributes across projects)
- Time vs habit completion correlation

### 3.3 Objectives & Goals Module (P0 - MVP)

#### 3.3.1 Objective Management
**Requirement**: Define and track larger goals connected to daily habits.

**Features**:
- **Create objective** with:
  - Title and description
  - Target metric (numeric or habit-based)
  - Target date
  - Category
  - Priority (high/medium/low)
  - Optional: Link habits that contribute to this goal
  
- **Progress calculation**:
  - Automatic: Sum contributing habits/measurements
  - Manual: User provides progress updates
  - Percentage-based: Calculate % toward goal
  
- **Status tracking**:
  - Not started / In progress / On track / Off track / Completed / Abandoned
  - Due date warnings
  - Progress history
  
- **Objective views**:
  - Dashboard overview (all objectives with progress bars)
  - Kanban board (by status)
  - Timeline view (by due date)
  - Focused view (single objective with details)

#### 3.3.2 Objective-Habit Linking
**Features**:
- Link multiple habits to one objective
- Show which habits feed into objective
- Auto-calculate contribution of each habit to goal
- Visual representation of how habits drive progress

#### 3.3.3 KPI Dashboard
**Requirement**: Personal KPI tracking for objectives and key metrics.

**Features**:
- Define custom KPIs (personal key metrics)
- Display key metrics on dashboard
- Mini-charts showing KPI trends
- Quick view of progress toward most important goals
- Customizable dashboard layout

### 3.4 Measurements & Data Layer (P0 - MVP)

#### 3.4.1 Core Measurements
**Requirement**: Flexible data capture system supporting manual and automated entries.

**Features**:
- **Create measurement**:
  - Name (e.g., "Weight", "Daily Steps", "Mood")
  - Unit (kg, lbs, steps, points, etc.)
  - Optional range (0-100, 0-10)
  - Category
  - Default entry frequency
  
- **Log measurement**:
  - Quick entry interface
  - Numeric, text, or date values
  - Timestamp (auto or manual)
  - Notes
  - Multiple entries per day support
  
- **Measurement history**:
  - Time-series data
  - View last 7/30/90 days
  - Charts and graphs
  - Export data

#### 3.4.2 Measurement Types
**Support**:
- Weight & body metrics (kg, lbs)
- Health data (heart rate, blood pressure, sleep hours)
- Fitness metrics (steps, calories, distance)
- Custom numeric (any number)
- Custom text (notes, journal)
- Custom scale (0-10 rating, mood)
- Binary (yes/no)

#### 3.4.3 Measurement-Goal Integration
**Features**:
- Link measurements to objectives
- Track "Weight: 70kg" → Goal "Reach 70kg"
- Automatic progress calculation
- Display latest measurement in objective

#### 3.4.4 Data Export & Analysis
**Features**:
- Export measurements as CSV
- Export date range
- Bulk export all data
- API access to measurements
- Integration with external analytics tools

### 3.5 Integrations (P1 - Phase 1)

#### 3.5.1 Apple Health Integration (via Health Auto Export)
**Requirements**: Automatic syncing of health data from Apple Health using **Health Auto Export** (HAE) third-party integration.

**Strategy**: Rather than building native HealthKit integration, Conjure leverages Health Auto Export app for iOS health data. This reduces development effort from 8-10 weeks to 3-4 weeks while providing 150+ health metrics.

**Implementation**:
- **Setup**: User installs Health Auto Export app, configures webhook to Conjure
- **Webhook Endpoint**: `POST /api/integrations/health-auto-export/sync`
- **Background Processing**: trigger.dev handles metric mapping, measurement creation, and rules execution

**Supported data types** (150+ metrics via HAE):
- **Activity**: Steps, distance, flights climbed, active/basal energy, exercise/stand/move rings
- **Heart**: Heart rate, resting HR, HRV, heart rate recovery, blood pressure
- **Sleep**: Sleep analysis, REM/core/deep sleep breakdown, mindful minutes
- **Body**: Weight, height, BMI, body fat %, lean body mass
- **Respiratory**: Respiratory rate, SpO2, elevation gain/loss
- **Blood**: Glucose, dietary intake (carbs, protein, fat, sodium, caffeine, vitamins)
- **Workouts**: 70+ types (running, cycling, swimming, hiking, etc.) with HR, distance, calories
- **Other**: Body temperature, ECG, symptoms, mood, medication

**Auto-sync frequency**: User-configurable in HAE (5 min to daily)
**Auto-complete habits**:
- "10k steps today" auto-completes when step count > 10,000
- "7+ hours sleep" auto-completes from sleep duration
- "Daily weigh-in" auto-completes when weight measurement synced
- Custom rules based on any health metric

**Data storage**:
- `MeasurementEntries` table stores synced health data
- `HealthAutoExportMetricMappings` table links HAE metrics to Conjure measurements
- Sync history, error logging, retry via trigger.dev

**See Also**: `Health_Auto_Export_Integration_Proposal.md` for complete technical specifications.

#### 3.5.2 Withings Integration
**Requirements**: Sync weight and activity data from Withings devices.

**Implementation**:
- **OAuth flow**: Connect Withings account
- **Supported data**:
  - Weight (scale readings)
  - Body metrics (body fat, muscle mass)
  - Activity (step count, distance)
  
- **Sync frequency**: Daily automatic sync
- **Auto-complete**: Weight habit from latest Withings reading
- **Configuration**: User selects which data to sync

#### 3.5.3 Strava Integration
**Requirements**: Automatic import of fitness activities.

**Implementation**:
- **OAuth flow**: Connect Strava account
- **Supported activities**: Running, cycling, swimming, hiking, etc.
- **Data captured**:
  - Activity type
  - Distance and duration
  - Date and time
  - Elevation gain
  - Average speed/pace
  
- **Auto-complete**: "Workout today" or specific distance habit
- **Sync frequency**: Poll every 1-3 hours for new activities
- **Activity view**: Browse imported activities in app

#### 3.5.4 Calm Integration
**Requirements**: Track meditation sessions from Calm app.

**Implementation**:
- **OAuth or manual sync**: Connect Calm account
- **Supported data**:
  - Meditation session completion
  - Duration
  - Date
  - Meditation type (sleep, anxiety, etc.)
  
- **Auto-complete**: "10 min meditation" or "Meditate" habit
- **Data storage**: Cache recent sessions
- **Sync frequency**: Daily

#### 3.5.5 Zapier Integration
**Requirements**: Connect Conjure to 1000+ apps via Zapier.

**Implementation**:
- **Zapier app**: Official Conjure Zapier integration
- **Supported triggers**:
  - Habit completed
  - Measurement logged
  - Objective reached
  - New time entry created
  
- **Supported actions**:
  - Create/complete habit
  - Log measurement
  - Update objective
  - Create time entry
  
- **Example zaps**:
  - Slack notification when habit completed
  - Google Sheets log of daily habits
  - Notion database update
  - Email notification on milestone

#### 3.5.6 iOS Shortcuts Integration
**Requirements**: Deep integration with Apple's Shortcuts app.

**Implementation**:
- **Conjure shortcuts actions**:
  - Complete habit
  - Log measurement
  - Create time entry
  - Query habit status
  
- **Shortcut triggers**:
  - Location-based (when leaving home, auto-complete "Sunlight" habit)
  - Time-based (5 PM daily)
  - App-based (after opening exercise app)
  - Manual (Siri voice command)
  
- **Data passing**: Pass measurement values from shortcuts
- **Example automations**:
  - "When I leave home, log sunlight exposure" (location)
  - "Every morning at 7 AM, remind me to check habits" (time)
  - "After opening Strava, wait 5 min then auto-log workout" (app)

### 3.6 Automation & Rules Engine (P1)

#### 3.6.1 Rules Engine Architecture
**Requirement**: Powerful conditional automation system.

**Concepts**:
- **Triggers**: When something happens (time, measurement, external event)
- **Conditions**: What must be true (if X > 5, if Y is true)
- **Actions**: What to do (complete habit, log measurement, send notification)

#### 3.6.2 Rule Types

**Time-based rules**:
- Execute at specific time (9 AM daily)
- Execute at day/week boundaries (Sunday 6 PM)
- Execute on schedule pattern (every other day, Monday/Wednesday/Friday)

**Measurement-based rules**:
- When measurement value exceeds threshold (weight > 80)
- When measurement changes by amount (weight down 1 kg)
- When measurement is not logged in X days (missing daily weigh-in)

**Habit-based rules**:
- When habit is completed
- When habit completion streak reaches milestone (7 days, 30 days)
- When habit is not completed today
- When multiple habits are completed (habit stacking)

**Integration-based rules**:
- When Health Auto Export data synced (any health metric)
- When Strava activity logged
- When Withings scale reading taken

**External rules** (via webhooks):
- When webhook received from external service
- When Zapier trigger fires

#### 3.6.3 Rule Builder UI
**Features**:
- Visual rule builder (Zapier-like interface)
- Trigger selector
- Condition builder (dropdown + operator + value)
- Action selector
- Test rule functionality
- Rule enable/disable toggle
- Rule history and stats

#### 3.6.4 Example Rules
1. **Auto-complete exercise habit from Strava**:
   - Trigger: Strava activity imported
   - Condition: Activity type = Run OR Cycle
   - Action: Complete "Workout" habit
   
2. **Celebrate streak milestones**:
   - Trigger: Habit streak reaches [7, 30, 100]
   - Condition: Streak equals target
   - Action: Send celebration notification + confetti
   
3. **Track sunlight exposure**:
   - Trigger: Location changes to outside home (via Shortcuts)
   - Condition: Time is 6 AM - 6 PM
   - Action: Log "Sunlight exposure" measurement
   
4. **Auto-weight from Health Auto Export**:
   - Trigger: Health Auto Export data synced
   - Condition: Contains weight measurement
   - Action: Log measurement + complete "Track weight" habit

### 3.7 Analytics & Reporting (P0/P1)

#### 3.7.1 Habit Analytics
**Metrics**:
- Completion rate (% of days completed)
- Longest streak
- Current streak
- Average streak length
- Total completions
- Completion trend (last 7/30/90 days)

**Visualizations**:
- Streak calendar (GitHub contribution style)
- Trend line (completion rate over time)
- Completion bar chart
- Rolling average (7-day moving average)

**Insights**:
- Best day of week (most completions on Tuesday?)
- Worst time of day (completions decline at 8 PM?)
- Correlation with other habits
- Impact on objective progress

#### 3.7.2 Habit Relationship Graphs (UNIQUE FEATURE)
**Requirement**: Visualize how habits interconnect and influence each other.

**Implementation**:
- **Graph structure**:
  - Nodes: Each habit
  - Edges: Correlation strength (if strong > 0.7 correlation)
  - Edge color: Strength (darker = stronger)
  - Node size: Completion frequency
  
- **Algorithms**:
  - Pearson correlation on completion data
  - Eigenvector centrality: Identify key habits
  - Network density: Overall system cohesion
  
- **Visualization**:
  - Interactive graph (Force-directed layout)
  - Zoom and pan
  - Highlight connected habits
  - Show correlation strength on hover
  - Filter by correlation threshold
  
- **Insights from graph**:
  - "Meditation and sleep are strongly connected" (0.82)
  - "Exercise is a keystone habit" (highest centrality)
  - "Cold shower habit doesn't correlate with anything"
  - Suggest habit pairings or habit stacking

#### 3.7.3 Objective Progress Tracking
**Metrics**:
- % progress toward goal
- Days remaining
- Required pace (X per day to reach target)
- Current pace (on track/off track)
- Contribution by habit

**Visualizations**:
- Progress bar
- Burndown chart
- Contribution breakdown (pie chart by habit)
- Trend toward goal

#### 3.7.4 Custom Dashboards (P1)
**Features**:
- Drag-and-drop dashboard builder
- Available widgets:
  - Habit completion rings (multi-habit view)
  - Streak leaderboard (habit comparison)
  - Objective progress bars
  - Time tracking summary
  - Measurement sparklines
  - Habit relationship graph
  - Custom chart builder
  
- Multiple dashboards (e.g., "Daily", "Weekly Review", "Monthly")
- Dashboards are shareable (optional)
- Mobile-optimized dashboard view

#### 3.7.5 Data Export & Reporting
**Features**:
- Export all personal data as JSON
- Export specific module (habits, measurements, time entries)
- Export date range
- CSV export for measurements
- Scheduled exports (email weekly summary)
- Integration with external analytics tools

---

## 4. TECHNICAL ARCHITECTURE

### 4.1 Technology Stack (Recommended)

#### Frontend
- **Framework**: Next.js 16 (App Router, React Server Components)
- **UI**: React 19 + shadcn/ui (Radix UI primitives)
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand (client) + TanStack Query (server state)
- **Forms**: React Hook Form + Zod validation
- **Visualization**: Recharts (graphs/charts), Force-Graph (habit network)
- **Time**: date-fns
- **Real-time**: WebSockets for sync, push notifications for alerts

#### Backend
- **Runtime**: Next.js 16 (React Server Components + Server Actions)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Drizzle
- **API**: REST (via Next.js route handlers) + Server Actions
- **Authentication**: BetterAuth (sessions, OAuth providers)
- **State Management**: Zustand (client) + TanStack Query (server state)
- **Background Jobs**: trigger.dev (async tasks, integrations sync, analytics aggregation)
- **Testing**: Jest + Playwright

#### Infrastructure
- **Hosting**: Vercel (recommended for Next.js) or AWS/DigitalOcean/Render
- **Database**: Managed PostgreSQL (Neon, Supabase, or RDS)
- **CDN**: Cloudflare
- **Email**: SendGrid/AWS SES/Resend
- **File Storage**: S3 or similar
- **Billing**: Polar (subscriptions, payments)
- **Monitoring**: Sentry, DataDog
- **CI/CD**: GitHub Actions

### 4.2 Database Schema (Core Tables)

```
Users
├── id (PK)
├── email
├── password_hash
├── name
├── avatar
├── timezone
├── created_at
├── updated_at
└── settings (JSON: interface_mode, notifications_preference, etc.)

Habits
├── id (PK)
├── user_id (FK)
├── name
├── description
├── category_id (FK)
├── color
├── emoji
├── completion_type (binary, numeric, duration, progress, text, counter)
├── target_value (optional)
├── unit (optional)
├── is_active
├── created_at
├── archived_at
└── tags (ARRAY or separate table)

HabitCompletions
├── id (PK)
├── habit_id (FK)
├── user_id (FK)
├── date
├── value (flexible, stores completion data)
├── notes
├── completed_at
└── source (manual, integration, rule, shortcut)

HabitStreaks
├── id (PK)
├── habit_id (FK)
├── user_id (FK)
├── start_date
├── end_date
├── streak_length
├── is_current

Objectives
├── id (PK)
├── user_id (FK)
├── title
├── description
├── category
├── priority
├── target_metric
├── target_date
├── status (not_started, in_progress, on_track, off_track, completed, abandoned)
├── created_at
└── updated_at

ObjectiveProgress
├── id (PK)
├── objective_id (FK)
├── date
├── progress_value
├── notes
└── updated_at

ObjectiveHabits (junction table)
├── id (PK)
├── objective_id (FK)
├── habit_id (FK)
└── contribution_weight

Measurements
├── id (PK)
├── user_id (FK)
├── name
├── unit
├── category
├── data_type (numeric, text, date, binary, scale)
├── min_value (optional)
├── max_value (optional)
├── created_at
└── updated_at

MeasurementEntries
├── id (PK)
├── measurement_id (FK)
├── user_id (FK)
├── value
├── date
├── notes
├── source (manual, integration)
└── created_at

TimeEntries
├── id (PK)
├── user_id (FK)
├── habit_id (FK, optional)
├── objective_id (FK, optional)
├── start_time
├── end_time
├── duration_minutes
├── description
├── billable
├── project_name
├── created_at
└── updated_at

Reminders
├── id (PK)
├── habit_id (FK)
├── user_id (FK)
├── message
├── time_of_day (HH:MM)
├── days_of_week (ARRAY: [1,2,3,4,5] = Mon-Fri)
├── enabled
└── next_reminder_at

Rules
├── id (PK)
├── user_id (FK)
├── name
├── enabled
├── trigger_type (time, measurement, habit, integration, webhook)
├── trigger_config (JSON)
├── conditions (JSON: [{field, operator, value}])
├── action_type (complete_habit, log_measurement, etc.)
├── action_config (JSON)
├── created_at
└── run_history (indexed)

Integrations
├── id (PK)
├── user_id (FK)
├── service_name (apple_health, strava, withings, etc.)
├── access_token
├── refresh_token
├── token_expires_at
├── enabled
├── last_sync_at
└── created_at

Webhooks
├── id (PK)
├── user_id (FK)
├── event_type (habit_completed, measurement_logged, etc.)
├── url
├── secret
├── is_active
└── last_triggered_at
```

### 4.3 API Structure

#### REST Endpoints (Key routes)

**Habits**:
- `GET /api/habits` - List user habits
- `POST /api/habits` - Create habit
- `GET /api/habits/:id` - Get habit details
- `PUT /api/habits/:id` - Update habit
- `DELETE /api/habits/:id` - Delete habit
- `POST /api/habits/:id/complete` - Log completion
- `GET /api/habits/:id/stats` - Get habit statistics
- `GET /api/habits/:id/streak` - Get current streak

**Time Tracking**:
- `GET /api/time-entries` - List time entries
- `POST /api/time-entries` - Create time entry
- `POST /api/time-entries/:id/stop` - Stop running timer
- `GET /api/time-entries/summary` - Summary by project

**Objectives**:
- `GET /api/objectives` - List objectives
- `POST /api/objectives` - Create objective
- `GET /api/objectives/:id` - Get objective with progress
- `PUT /api/objectives/:id` - Update objective
- `POST /api/objectives/:id/progress` - Log manual progress

**Measurements**:
- `GET /api/measurements` - List measurement types
- `POST /api/measurements/:id/entries` - Log measurement
- `GET /api/measurements/:id/entries` - Get measurement history

**Analytics**:
- `GET /api/analytics/habits` - Habit statistics
- `GET /api/analytics/relationships` - Habit relationship graph data
- `GET /api/analytics/dashboard` - Dashboard data

**Integrations**:
- `GET /api/integrations` - List connected services
- `POST /api/integrations/:service/connect` - OAuth flow
- `POST /api/integrations/:service/disconnect` - Disconnect service
- `POST /api/integrations/:service/sync` - Manual sync trigger

**Rules**:
- `GET /api/rules` - List automation rules
- `POST /api/rules` - Create rule
- `PUT /api/rules/:id` - Update rule
- `DELETE /api/rules/:id` - Delete rule

### 4.4 Real-time Features

**WebSocket events**:
- `habit:completed` - Habit was just completed
- `measurement:logged` - Measurement was just entered
- `rule:executed` - Rule fired
- `integration:synced` - Integration data updated
- `objective:updated` - Objective progress changed

**Sync strategy**:
- Optimistic UI updates (assume success)
- Conflict resolution (last-write-wins with timestamp)
- Offline queue (queue actions when offline, sync when online)
- Retry logic (exponential backoff)

### 4.5 Performance Considerations

**Database Indexing**:
- `HabitCompletions(user_id, date)` - for daily views
- `HabitCompletions(habit_id, date)` - for habit stats
- `MeasurementEntries(user_id, measurement_id, date)` - for trends
- `Rules(user_id, enabled)` - for rule execution

**Caching Strategy**:
- Cache habit stats (invalidate on completion)
- Cache user settings (invalidate on change)
- Cache graph data (daily recompute)
- Cache latest measurements per type

**Query Optimization**:
- Batch API calls
- Pagination (default 50 items)
- Lazy load habit history
- Prefetch graph data on daily load

---

## 5. USER INTERFACE & DESIGN

### 5.1 Design System

**Color Palette**:
- Primary: Teal (habit focus, actions)
- Secondary: Brown/Warm (grounding, history)
- Status: Green (success), Red (alert), Orange (warning)
- Backgrounds: Cream/Light grays (light mode), Dark charcoal (dark mode)

**Typography**:
- Font family: System font stack (-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif)
- Sizes: 11px (xs), 12px (sm), 14px (base), 16px (lg), 18px (xl), 20px (2xl), 24px (3xl), 30px (4xl)

**Spacing**: 4px base unit (4, 8, 12, 16, 20, 24, 32)

**Shadows**: Subtle for cards, prominent for modals

**Animations**: Smooth 250ms transitions, spring easing

**Icons**: Consistent iconography across platform

**Accessibility**:
- WCAG 2.1 AA compliance minimum
- Color contrast 4.5:1 for text
- Keyboard navigation support
- Focus indicators on all interactive elements
- ARIA labels where needed
- Screen reader testing

### 5.2 Key User Flows

#### Flow 1: Daily Habit Checking
1. User opens app
2. App shows "Today's Habits" view
3. User sees list of habits with current status
4. User taps habit to complete
5. Habit marks complete, streak updates
6. Confetti animation on milestone (7, 30, 100 days)
7. Dashboard updates showing progress

#### Flow 2: Setting Up Automation
1. User navigates to Rules/Automation
2. Taps "Create new rule"
3. Selects trigger type (Strava activity)
4. Sets condition (if activity type = Run)
5. Selects action (Complete "Workout" habit)
6. Names rule ("Auto-complete workout from Strava")
7. Saves and enables rule
8. Next Strava activity automatically completes habit

#### Flow 3: Health Integration
1. User goes to Settings > Integrations
2. Selects Apple Health
3. Taps "Connect"
4. Authorizes app in Health app
5. Selects which data to sync (Weight, Steps, Sleep)
6. Sets auto-completion rules (if weight synced, auto-complete habit)
7. Data syncs automatically from then on

#### Flow 4: Reviewing Objectives
1. User navigates to Objectives
2. Views dashboard of all objectives
3. Sees progress toward each goal
4. Taps objective to see details
5. Views which habits contribute
6. Sees trend line and pace to completion
7. Updates manual progress if needed

#### Flow 5: Analyzing Habit Network
1. User navigates to Analytics
2. Selects "Habit Relationships"
3. Views interactive graph
4. Each habit is a node, size by completion frequency
5. Edges show correlation (thickness = strength)
6. Hovers over nodes to see connected habits
7. Clicks habit to highlight connections
8. App suggests habit stacking opportunity

### 5.3 Platform-Specific UX

**Web Application**:
- Sidebar navigation
- Multi-column layouts
- Keyboard shortcuts (command menu)
- Drag-and-drop dashboard builder
- Data tables with sorting/filtering
- Interactive graphs with zoom

**Mobile App**:
- Bottom tab navigation
- Single-column layouts
- Swipe gestures
- Large touch targets (48px minimum)
- Simplified dashboard (3-4 key widgets)
- Quick actions (floating action button)
- Minimal keyboard use

**Desktop App**:
- Native window chrome
- Keyboard shortcut focus
- Menu bar integration (Mac: show badge with pending habits)
- Notification center integration
- Right-click context menus

---

## 6. DEVELOPMENT PHASES

### Phase 0: MVP (12-16 weeks)
**Goal**: Launch functional habit tracking with core features.

**In Scope**:
- User authentication
- Basic habit creation and tracking
- Simple interface mode
- Daily views and streaks
- Basic notifications/reminders
- Time tracking (manual entry)
- Objectives (basic)
- Measurements (manual entry)
- Export user data
- iOS and Android apps
- Web app

**Out of Scope**:
- Integrations (except local)
- Rules engine
- Graph visualization
- Sophisticated dashboards
- Desktop app
- Premium payment integration

### Phase 1: Integrations & Rules (8-12 weeks)
**Goal**: Add power-user automation and health tracking.

**In Scope**:
- Apple Health integration
- Strava integration
- Withings integration
- Calm integration
- Zapier integration
- Rules engine (basic)
- iOS Shortcuts integration
- Habit versioning
- Custom dashboards
- Payment integration (Stripe)

**Out of Scope**:
- Advanced graph analysis
- Advanced rule builder UI
- Desktop app

### Phase 2: Analytics & Relationships (8-12 weeks)
**Goal**: Provide insights into habit patterns.

**In Scope**:
- Habit relationship graph visualization
- Correlation analysis
- Network analysis (centrality)
- Advanced dashboards
- Custom reporting
- Advanced analytics insights
- Desktop app (Mac/Windows)
- ConjureKit documentation

**Out of Scope**:
- Machine learning predictions
- Advanced export formats
- White-label version

### Phase 3: Community & Extensions (4-8 weeks)
**Goal**: Enable community contributions.

**In Scope**:
- Public API documentation
- Webhook support
- OAuth refinement
- ConjureKit launch
- Community showcase
- Development blog
- Community Discord
- Rate limiting & API quotas

**Out of Scope**:
- Commercial partnerships
- Enterprise features

---

## 7. MONETIZATION STRATEGY

### 7.1 Pricing Model

**Free Tier**:
- Unlimited habits
- Basic interface
- Local measurements
- Limited integrations (1 integration)
- No advanced rules
- No custom dashboards
- Forever free

**Premium ($8.99/month, $7.50/month annual)**:
- All free features PLUS
- Sophisticated interface mode
- All integrations (Apple Health, Strava, Withings, Calm, Zapier)
- Advanced rules engine
- Custom dashboards
- Habit versioning
- Full API access
- Priority support

**Special Tier ($14.99/month)**:
- All premium features PLUS
- Extra signup code (refer friend with premium discount)
- Unique custom icons
- "Supporter" badge in community
- Monthly supporter spotlight
- Revenue % goes to platform development transparency

**Annual billing**: 12% discount ($7.50/month when billed annually)

### 7.2 Revenue Projections

**Year 1 targets**:
- 5,000 free users
- 200 premium users @ $8.99/month = $1,798/month
- 50 special tier @ $14.99/month = $750/month
- Total: ~$2,548/month = ~$31,000 (conservative)

**Year 2 targets**:
- 25,000 free users (marketing, word-of-mouth)
- 1,500 premium users = $13,485/month
- 300 special tier = $4,497/month
- Total: ~$18,000/month

### 7.3 Monetization Strategy Details

**Why this pricing**:
- Free tier removes barrier to entry (attract users)
- Premium affordable ($8.99 = 1 coffee/month mindset)
- Integrations are premium (valuable to power users)
- Rules engine is premium (appeals to sophisticated users)
- No feature gatekeeping on core habits (builds loyalty)

**Upsell levers**:
- Trial period: 14-day free premium trial
- Feature discovery: Show "available in premium" on locked features
- Emails: Weekly digest of what premium can unlock
- In-app messaging: Show benefits of integrations

**Retention**:
- Annual plan offers discount (locks in annual LTV)
- Special tier creates community investment
- Free tier sustainable for single-habit users

---

## 8. GO-TO-MARKET STRATEGY

### 8.1 Target Market Entry

**Phase 1 - Soft Launch** (Week 1-4):
- Private beta with 50 users (ProductHunt network, Reddit)
- Focus: Collect feedback, fix bugs
- Metrics: Track daily active users, completion rates
- Goal: 4.5+ rating on TestFlight/beta

**Phase 2 - Public Launch** (Week 5-8):
- ProductHunt launch (Friday)
- HackerNews post
- Reddit (r/productivity, r/getdisciplined, r/habits)
- Twitter/indie hacker communities
- Press outreach (productivity, dev tool blogs)
- Goal: 1,000 sign-ups

**Phase 3 - Growth** (Month 3-6):
- Content marketing (blog on habit science + Conjure features)
- YouTube demo videos
- Developer tutorials (how to use API)
- Paid ads (Facebook, ProductHunt)
- Goal: 10,000 sign-ups, 500 premium users

### 8.2 Marketing Messaging

**For Data-Driven Users**:
- "The habit tracker that understands how your habits interconnect"
- "See the habit graph. Understand what really drives your progress."
- "Automation without the friction. Rules engine in your pocket."

**For Fitness/Health Users**:
- "Your habits. Your health data. Connected."
- "Apple Health, Strava, Withings—all feeding your habit dashboard."
- "Stop logging manually. Let your devices track, we'll automate."

**For Developers**:
- "Powerful API. Active community. Your custom integrations welcome."
- "Build on Conjure. ConjureKit makes it easy."

**Brand Positioning**:
- "Habit tracking for people who want more"
- "It's not just habits. It's systems."
- "Built by developers, for developers (and everyone else)"

### 8.3 Community Building

**Discord Server**:
- #introductions (new members)
- #feature-requests (feedback)
- #automation (rule & API discussion)
- #show-and-tell (custom integrations, dashboards)
- #help (peer support)
- Creator office hours (monthly)

**ConjureKit**:
- Public registry of community integrations
- Templates for common use cases
- Developer grants program (reward contributors)

**Content**:
- Blog: "Atomic Habits Meets Automation"
- YouTube: Feature demos, tutorial series
- Tweets: Daily habit tips, feature updates
- Newsletter: Weekly insights, community stories

---

## 9. SUCCESS METRICS & KPIs

### 9.1 Key Metrics (North Star)

**Acquisition**:
- Sign-ups per week (target: 100+ by week 8)
- DAU (daily active users)
- Organic vs paid ratio
- Cost per acquisition (target: $5-15)

**Engagement**:
- 7-day retention rate (target: >40%)
- 30-day retention rate (target: >25%)
- DAU/MAU ratio (target: >30%)
- Habits created per user (target: 3.5 avg)
- Days with 1+ completion (average)

**Monetization**:
- Conversion to premium (target: 8-10% of users)
- Premium MRR (monthly recurring revenue)
- Premium LTV (lifetime value)
- Churn rate (target: <5% monthly)
- Annual plan % of total

**Product**:
- App store rating (target: 4.5+)
- Feature usage (% using time tracking, objectives, etc.)
- Integration adoption rate
- Rule creation rate (among premium users)
- API calls per day

### 9.2 Health Metrics (Warning Signs)

- 7-day retention <30% = problem with onboarding/core UX
- 0.5 habits per user = not finding value
- <0.1 DAU/MAU = retention issues
- Premium conversion <3% = pricing/positioning issue
- Churn >8% = satisfaction problem

### 9.3 Reporting Cadence

- Weekly: DAU, signups, premium conversions
- Monthly: Retention cohorts, feature usage, NPS
- Quarterly: Competitive analysis, market research, roadmap planning

---

## 10. RISK ANALYSIS & MITIGATION

### Risk 1: Habit Tracking Market is Crowded
**Impact**: High  
**Probability**: High  
**Mitigation**:
- Focus on graph + automation (unique)
- Target power users first (not mass market)
- Emphasize developer experience (grow ConjureKit)
- Build strong community (defensible moat)

### Risk 2: Integration Complexity
**Impact**: Medium  
**Probability**: High  
**Mitigation**:
- Start with just Apple Health (80/20)
- Use established libraries (react-native-health)
- Hire integration specialist in Phase 1
- Build Zapier as fallback for most services

### Risk 3: User Onboarding is Complex
**Impact**: High  
**Probability**: Medium  
**Mitigation**:
- Offer both "simple" and "powerful" modes
- Interactive tutorial (guided first-time setup)
- Pre-made templates (common habit sets)
- Strong documentation
- Responsive support

### Risk 4: Rules Engine is Hard to Get Right
**Impact**: Medium  
**Probability**: Medium  
**Mitigation**:
- Start simple (time-based + measurement conditions)
- Add complexity gradually based on demand
- Extensive testing (unit + integration tests)
- Public rule examples library
- Community feedback on rule requests

### Risk 5: Data Privacy & Health Data
**Impact**: High  
**Probability**: Low  
**Mitigation**:
- Privacy-first architecture (data minimization)
- HIPAA considerations for health data storage
- Clear privacy policy
- Regular security audits
- Encrypt sensitive data
- SOC 2 compliance target (Year 2)

---

## 11. COMPETITIVE ANALYSIS

### Competitors Overview

| Feature | Conjure | Streaks | Productive | Habitica | Loop | Atoms |
|---------|---------|---------|-----------|----------|------|-------|
| Habit Tracking | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Time Tracking | ✓ | ✗ | Limited | ✗ | ✗ | ✗ |
| Objectives/Goals | ✓ | Limited | ✓ | ✓ | ✗ | Limited |
| Rules/Automation | ✓ | ✗ | Limited | ✗ | ✗ | ✗ |
| Apple Health | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ |
| Strava | ✓ | Limited | ✓ | ✗ | ✗ | Limited |
| Habit Graph | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| API/Developer | ✓ | ✗ | Limited | ✗ | ✗ | ✗ |
| Price (monthly) | $8.99 | $3.99-4.99 | $4.99 | Free-$4.99 | Free | $5.99 |

### Conjure's Competitive Advantages
1. **Graph-based habit relationships** - Unique visualization
2. **Measurement-centric design** - Data layer as first-class citizen
3. **Rules engine** - Sophisticated automation
4. **Time tracking** - Most competitors lack this
5. **Developer API** - Community building moat
6. **Price point** - Middle ground ($8.99 vs $3.99 vs $14.99)

### Differentiation Strategy
- Don't compete on simplicity (Streaks wins)
- Don't compete on gamification (Habitica wins)
- Compete on: automation, developer experience, interconnectedness, data insights

---

## 12. PRODUCT ROADMAP (24 Months)

### Q1 Year 1: MVP (Jan-Mar)
- Core habits, time tracking, objectives
- iOS/Android apps
- Basic notifications
- User authentication
- Data export

### Q2 Year 1: Integrations Start (Apr-Jun)
- Apple Health integration
- Rules engine (basic)
- Payment processing
- Habit versioning
- Web app enhancement

### Q3 Year 1: More Integrations (Jul-Sep)
- Strava integration
- Withings integration
- Zapier integration
- Custom dashboards
- Advanced reminders

### Q4 Year 1: Analytics & Community (Oct-Dec)
- Habit relationship graphs
- Advanced analytics
- ConjureKit launch
- Discord community
- Blog & content

### Q1 Year 2: Ecosystem Expansion (Jan-Mar)
- iOS Shortcuts integration
- Desktop apps (Mac/Windows)
- Advanced rules engine UI
- AI-powered insights (experimental)
- 1.0 launch (versioning milestone)

### Q2 Year 2: Enterprise Features (Apr-Jun)
- Team support (beta)
- White-label option (beta)
- Advanced reporting
- Webhooks v2
- API v2

### Q3 Year 2: Scale (Jul-Sep)
- International expansion
- Localization (3 languages)
- Mobile optimizations
- Performance improvements
- Advanced analytics (ML correlations)

### Q4 Year 2: Future (Oct-Dec)
- Wearable support (Apple Watch, Fitbit)
- Voice commands (Siri, Google Assistant)
- Network effects (friends, challenges)
- Advanced personalization
- 2.0 architectural improvements

---

## 13. SUCCESS CRITERIA

### Launch Readiness (Phase 0 Complete)
- [ ] All MVP features stable in beta
- [ ] 4.5+ rating on TestFlight
- [ ] 50 beta users retention >50%
- [ ] Documentation complete
- [ ] Onboarding tutorial works
- [ ] App store review approved
- [ ] Server infrastructure scaling tested
- [ ] Data privacy & security audit passed

### Phase 1 Success
- [ ] 1,000+ premium users
- [ ] 8%+ conversion rate
- [ ] Apple Health sync 100% reliable
- [ ] Rules engine used by 20%+ of power users
- [ ] Positive ProductHunt reviews
- [ ] HackerNews positive feedback

### Phase 2 Success
- [ ] Graph visualization performant (1000+ habits)
- [ ] Custom dashboards loved by power users (NPS 50+)
- [ ] ConjureKit has 10+ community integrations
- [ ] MRR $5,000+
- [ ] Feature retention >60% for premium users

---

## 14. APPENDICES

### A. Glossary

**Habit**: A daily (or recurring) action tracked by the user
**Streak**: Consecutive days of habit completion
**Objective**: A longer-term goal (weeks/months) made up of habits
**Measurement**: A data point tracked (weight, sleep, mood, etc.)
**Rule**: An automation trigger-condition-action
**Integration**: Connection to external service (Apple Health, Strava)
**ConjureKit**: Community-built tools and integrations
**DAU**: Daily Active Users
**MRR**: Monthly Recurring Revenue
**LTV**: Lifetime Value
**Churn**: User cancellation rate

### B. References & Research

**Habit Science**:
- "Atomic Habits" by James Clear (philosophies)
- BJ Fogg's Behavior Model
- Habits research from Stanford, MIT

**Product Strategy**:
- "Inspired" by Marty Cagan
- "Lean Product Playbook" by Dan Olsen
- "Jobs to be Done" framework

**Competitive Products**:
- Streaks, Productive, Habitica, Loop, Way of Life, Done, Atoms
- Analyzed feature sets, pricing, user reviews

### C. Open Questions for Refinement

1. Should we support habit templates (e.g., "Fitness Starter Pack")?
2. Should we have team/family features in Phase 1 or later?
3. How much data retention for free users (30 days? lifetime)?
4. Should we build AI insights (predict habits you'll miss)?
5. Should social features (challenges, friends) be Phase 1 or Phase 2?
6. What's the data policy for deleted users? GDPR compliance needed?

---

## DOCUMENT CLOSURE

**Document prepared by**: Product & Engineering Team  
**Date**: January 2026  
**Status**: Ready for Engineering Review  
**Next Steps**:
1. Engineering estimation (story points, resource needs)
2. Design system & wireframes
3. Database schema refinement
4. API specification (OpenAPI)
5. Prototype/proof of concept (rules engine, graph visualization)
6. Timeline and team composition decisions