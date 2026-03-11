# Autism Enrichment Platform - Implementation Checklist

## 🎯 MVP LAUNCH CHECKLIST

Use this checklist to track progress transforming HomeServ into the Autism Enrichment Platform.

---

## PHASE 0: LEGAL & COMPLIANCE (Week 0) ⚖️

**Critical: Complete BEFORE any development begins**

- [ ] **Legal Review**
  - [ ] Hire healthcare/compliance attorney
  - [ ] Review transformation plan with attorney
  - [ ] Finalize terms of service
  - [ ] Finalize provider agreement
  - [ ] Finalize parent disclaimer
  - [ ] Review state-specific regulations
  - [ ] Confirm no medical/therapeutic licensing issues

- [ ] **Insurance Setup**
  - [ ] Obtain General Liability Insurance ($2M-$5M)
  - [ ] Obtain Professional Liability/E&O Insurance ($1M-$2M)
  - [ ] Obtain Cyber Liability Insurance
  - [ ] Document insurance certificates

- [ ] **Business Structure**
  - [ ] Confirm LLC or corporation formation
  - [ ] Register business name: "Autism Enrichment Hub" (or chosen name)
  - [ ] Obtain necessary business licenses
  - [ ] Set up business bank account
  - [ ] Configure payment processing (Stripe/Square with proper categorization)

---

## PHASE 1: CORE DATA MODEL UPDATES (Week 1-2) 💾

### Update Type Definitions

**File:** `admin-dashboard/src/types/index.ts`

- [ ] **User Roles**
  - [ ] Rename `'homeowner'` → `'parent'`
  - [ ] Rename `'contractor'` → `'provider'`
  - [ ] Keep `'admin'`

- [ ] **Service Categories**
  - [ ] Replace home service categories with autism enrichment categories:
    - [ ] `'cognitive_academic'` - Cognitive & Academic Enrichment
    - [ ] `'creative_arts'` - Creative & Expressive Activities
    - [ ] `'physical_outdoor'` - Physical & Outdoor Enrichment
    - [ ] `'social_interaction'` - Social & Peer Interaction
    - [ ] `'life_skills'` - Life Skills & Daily Routine Support
    - [ ] `'executive_function'` - Executive Function & Soft Skills
    - [ ] `'music_rhythm'` - Music & Rhythm Play
    - [ ] `'sensory_play'` - Sensory Play (non-therapeutic)

- [ ] **Request Status**
  - [ ] Update status flow: `'pending' → 'quoted' → 'scheduled' → 'in_progress' → 'completed' → 'reviewed' → 'paid'`
  - [ ] Remove: `'contracted'`, `'evidence_submitted'`

- [ ] **Enhanced Types**
  - [ ] Add `Provider` interface with verification fields
  - [ ] Add `Parent` interface with disclaimer acceptance
  - [ ] Update `ServiceRequest` → `SessionRequest`
  - [ ] Add `SessionSummary` interface
  - [ ] Add child-related fields (age, preferences)

### Update Constants

**File:** `admin-dashboard/src/utils/constants.ts`

- [ ] **Branding**
  - [ ] Change `APP_NAME` to "Autism Enrichment Hub"
  - [ ] Add `PLATFORM_TAGLINE`
  - [ ] Update platform fee (10-15%)

- [ ] **Service Categories**
  - [ ] Replace SERVICE_CATEGORIES array with autism enrichment categories
  - [ ] Add category descriptions and examples
  - [ ] Update CATEGORY_COLORS for new categories

- [ ] **Navigation**
  - [ ] Update PARENT_NAV_ITEMS (was HOMEOWNER_NAV_ITEMS)
  - [ ] Update PROVIDER_NAV_ITEMS (was CONTRACTOR_NAV_ITEMS)
  - [ ] Keep ADMIN_NAV_ITEMS

- [ ] **Prohibited Keywords**
  - [ ] Add PROHIBITED_KEYWORDS array
  - [ ] Include: therapy, treatment, ABA, diagnosis, etc.

---

## PHASE 2: COMPLIANCE FEATURES (Week 2-3) 🛡️

### Content Filtering System

**File:** `admin-dashboard/src/utils/contentModeration.ts` (NEW)

- [ ] **Create Content Validation Function**
  - [ ] `validateProviderContent()` - scans for prohibited keywords
  - [ ] Returns flagged words and suggestions
  - [ ] Case-insensitive matching
  - [ ] Whole-word matching (avoid false positives)

- [ ] **Integration Points**
  - [ ] Provider registration form
  - [ ] Provider profile editing
  - [ ] Service listing creation
  - [ ] Quote submission
  - [ ] Session summaries

### Disclaimer & Agreement System

- [ ] **Provider Agreement**
  - [ ] Create agreement acceptance component
  - [ ] Add checkbox for each section
  - [ ] Require electronic signature
  - [ ] Store acceptance timestamp
  - [ ] Block provider activation until signed

- [ ] **Parent Disclaimer**
  - [ ] Create disclaimer modal on first login
  - [ ] Require acceptance before browsing sessions
  - [ ] Add re-acceptance checkbox before each booking
  - [ ] Store acceptance timestamp
  - [ ] Block booking until accepted

- [ ] **Legal Pages**
  - [ ] Create `/terms` page with full Terms of Service
  - [ ] Create `/provider-agreement` page
  - [ ] Create `/parent-disclaimer` page
  - [ ] Create `/privacy` page
  - [ ] Create `/safety` page with reporting info

### Provider Verification System

**File:** `admin-dashboard/src/components/Admin/ProviderVerification.tsx` (NEW)

- [ ] **Verification Dashboard**
  - [ ] List all pending provider verifications
  - [ ] Show background check status
  - [ ] Show CPR/First Aid certification
  - [ ] Show insurance information
  - [ ] Show compliance agreement status

- [ ] **Verification Actions**
  - [ ] Approve provider
  - [ ] Reject provider (with reason)
  - [ ] Request additional information
  - [ ] Flag for manual review

- [ ] **Background Check Integration**
  - [ ] Integrate with background check service (Checkr, Sterling, etc.)
  - [ ] Store check status and date
  - [ ] Set expiration reminders (2 years)
  - [ ] Auto-suspend if expired

---

## PHASE 3: UI/UX TRANSFORMATION (Week 3-4) 🎨

### Landing Page

**File:** `admin-dashboard/src/pages/Landing.tsx`

- [ ] **Hero Section**
  - [ ] Update title: "Supporting Neurodiverse Children Through Enrichment"
  - [ ] Update subtitle: focus on educational/recreational activities
  - [ ] Add prominent disclaimer banner
  - [ ] Update CTA buttons

- [ ] **Services Section**
  - [ ] Replace home services with autism enrichment categories
  - [ ] Add category icons and descriptions
  - [ ] Include "what this is NOT" clarification

- [ ] **Trust Signals**
  - [ ] Add "Educational Enrichment Only - Not Therapy" badge
  - [ ] Show background check requirement
  - [ ] Show safety features
  - [ ] Update statistics (providers, sessions, ratings)

- [ ] **How It Works**
  - [ ] Update steps for session booking flow
  - [ ] Clarify parent and provider roles
  - [ ] Mention safety features

- [ ] **Testimonials**
  - [ ] Update testimonials to autism enrichment context
  - [ ] Focus on enrichment experience, not therapy outcomes

### Registration Flows

**Files:** `admin-dashboard/src/pages/Register.tsx`, `admin-dashboard/src/components/Auth/RegisterForm.tsx`

- [ ] **Provider Registration**
  - [ ] Update role selection (parent/provider)
  - [ ] Add provider-specific fields:
    - [ ] Service categories (multi-select)
    - [ ] Experience description (with keyword filtering)
    - [ ] Background check consent
    - [ ] CPR/First Aid certification upload
    - [ ] Insurance information (optional)
  - [ ] Show compliance agreement
  - [ ] Require agreement acceptance
  - [ ] Add "pending verification" state

- [ ] **Parent Registration**
  - [ ] Simplify parent registration
  - [ ] Add optional child information:
    - [ ] Number of children
    - [ ] Age(s)
    - [ ] Interests/preferences
  - [ ] Show parent disclaimer
  - [ ] Require disclaimer acceptance
  - [ ] Add preferred categories (optional)

### Session Request Form

**File:** `admin-dashboard/src/pages/MyRequests.tsx`

- [ ] **Update "New Request" Modal**
  - [ ] Change "Request" → "Session"
  - [ ] Add child age field
  - [ ] Add child preferences field
  - [ ] Add session location type dropdown:
    - [ ] Home
    - [ ] Park/Outdoor
    - [ ] Library
    - [ ] Provider's space
    - [ ] Virtual
  - [ ] Add session duration dropdown (30min, 1hr, 90min, 2hr)
  - [ ] Change "Preferred Date" to multiple date/time options
  - [ ] Add special accommodations field
  - [ ] Add disclaimer checkbox before submission

### Available Jobs → Available Requests

**File:** `admin-dashboard/src/pages/AvailableJobs.tsx` → Rename to `AvailableRequests.tsx`

- [ ] **Update Page Title**
  - [ ] "Available Requests" (from provider perspective)

- [ ] **Update Filters**
  - [ ] Filter by new service categories
  - [ ] Filter by session location
  - [ ] Filter by session duration

- [ ] **Update Quote Modal**
  - [ ] Replace "materials cost" with "supplies needed"
  - [ ] Change "estimated duration" to match session duration
  - [ ] Update "scope & notes" to "session plan"
  - [ ] Add disclaimer: "I understand this is enrichment, not therapy"

### Dashboard Updates

**Files:** `admin-dashboard/src/pages/Dashboard.tsx`

- [ ] **Parent Dashboard**
  - [ ] Show upcoming sessions
  - [ ] Show pending session requests
  - [ ] Show recent session summaries
  - [ ] Add quick actions (find sessions, view history)

- [ ] **Provider Dashboard**
  - [ ] Show upcoming sessions
  - [ ] Show available requests to quote on
  - [ ] Show verification status
  - [ ] Show earnings summary

- [ ] **Admin Dashboard**
  - [ ] Show pending provider verifications
  - [ ] Show flagged content for review
  - [ ] Show platform statistics
  - [ ] Show recent safety reports

### Profile Pages

**File:** `admin-dashboard/src/pages/Profile.tsx`

- [ ] **Provider Profile**
  - [ ] Display verification badges (background check, CPR, insurance)
  - [ ] Show service categories
  - [ ] Show session count and rating
  - [ ] Show provider bio (keyword-filtered)
  - [ ] Add parent reviews
  - [ ] Show compliance status

- [ ] **Parent Profile**
  - [ ] Show child information (optional)
  - [ ] Show preferred categories
  - [ ] Show session history
  - [ ] Show favorite providers

---

## PHASE 4: SESSION MANAGEMENT (Week 4-5) 📅

### Session Workflow

- [ ] **Session Booking**
  - [ ] Parent accepts quote → session scheduled
  - [ ] Send confirmation emails to parent & provider
  - [ ] Add to calendars
  - [ ] Payment authorization (hold funds in escrow)

- [ ] **Session Check-In**
  - [ ] Provider checks in when arriving
  - [ ] Parent confirms provider arrival
  - [ ] Start session timer
  - [ ] Auto-timeout if no check-in within 15min

- [ ] **Session Completion**
  - [ ] Provider marks session complete
  - [ ] Provider submits session summary
  - [ ] Parent confirms completion
  - [ ] Parent leaves review
  - [ ] Payment released to provider

### Session Summary Component

**File:** `admin-dashboard/src/components/Sessions/SessionSummary.tsx` (NEW)

- [ ] **Provider Session Summary Form**
  - [ ] Activities completed (checkboxes or freeform)
  - [ ] Child engagement level (low/moderate/high/excellent)
  - [ ] Session notes (keyword-filtered)
  - [ ] Next session suggestions
  - [ ] Optional: Upload photos (with parent permission)
  - [ ] Disclaimer: "This is NOT a clinical note"

- [ ] **Parent Session Summary View**
  - [ ] View provider's summary
  - [ ] View photos (if any)
  - [ ] Confirm accuracy
  - [ ] Leave review

### Reviews & Ratings

- [ ] **Review System**
  - [ ] 5-star rating
  - [ ] Written review (optional)
  - [ ] Safety indicators (on-time, professional, safe)
  - [ ] Public vs private feedback options
  - [ ] Flag inappropriate reviews

---

## PHASE 5: ADMIN & SAFETY (Week 5-6) 🔒

### Admin Dashboard Enhancements

**File:** `admin-dashboard/src/pages/admin/` (NEW directory)

- [ ] **Provider Verification Queue**
  - [ ] List pending verifications
  - [ ] Review submitted documents
  - [ ] Approve/reject providers
  - [ ] Send verification emails

- [ ] **Content Moderation Queue**
  - [ ] List flagged content
  - [ ] Review provider descriptions
  - [ ] Review session summaries
  - [ ] Approve/edit/reject content

- [ ] **Safety Reports Dashboard**
  - [ ] List all safety reports
  - [ ] Investigate incidents
  - [ ] Suspend providers pending investigation
  - [ ] Track resolution status

- [ ] **Platform Analytics**
  - [ ] Total sessions completed
  - [ ] Provider count (active, pending, suspended)
  - [ ] Parent count
  - [ ] Revenue metrics
  - [ ] Average ratings
  - [ ] Compliance metrics

### Safety Features

- [ ] **Safety Reporting System**
  - [ ] Create "Report Concern" button on provider profiles
  - [ ] Create incident report form
  - [ ] Email alerts to admin for safety reports
  - [ ] Automatic provider suspension for serious reports

- [ ] **Background Check Tracking**
  - [ ] Store background check status
  - [ ] Track expiration dates
  - [ ] Send renewal reminders (60, 30, 7 days before)
  - [ ] Auto-suspend if expired

- [ ] **Emergency Contact System**
  - [ ] Display emergency contact info to providers during sessions
  - [ ] Platform emergency hotline setup
  - [ ] After-hours safety contact

---

## PHASE 6: PAYMENTS & FINANCIAL (Week 6) 💰

### Payment Processing

- [ ] **Escrow System**
  - [ ] Hold payment when parent books session
  - [ ] Release to provider after session completion & review
  - [ ] Handle refunds for cancellations
  - [ ] Calculate platform fee (12%)

- [ ] **Provider Payouts**
  - [ ] Set up Stripe Connect or similar
  - [ ] Weekly or bi-weekly payout schedule
  - [ ] Provider earnings dashboard
  - [ ] Tax documentation (1099 generation)

- [ ] **Refund Policies**
  - [ ] Implement cancellation policy
  - [ ] Automate refunds based on timing
  - [ ] Handle disputes

---

## PHASE 7: TESTING & QA (Week 7) 🧪

### Functionality Testing

- [ ] **User Flows**
  - [ ] Parent registration → disclaimer → browse → book → pay → review
  - [ ] Provider registration → verification → quote → session → summary → payment
  - [ ] Admin: verify provider → moderate content → handle report

- [ ] **Content Filtering**
  - [ ] Test prohibited keyword detection
  - [ ] Test with various inputs
  - [ ] Verify suggestions are helpful
  - [ ] Test on all forms (profile, quotes, summaries)

- [ ] **Edge Cases**
  - [ ] Provider cancellation
  - [ ] Parent no-show
  - [ ] Session dispute
  - [ ] Background check failure
  - [ ] Payment failure

### Compliance Testing

- [ ] **Legal Review**
  - [ ] Verify all disclaimers display correctly
  - [ ] Test agreement acceptance flows
  - [ ] Confirm no therapeutic language in default content
  - [ ] Review all automated emails for compliance

- [ ] **Safety Testing**
  - [ ] Test safety reporting flow
  - [ ] Verify admin alerts work
  - [ ] Test provider suspension
  - [ ] Verify background check expiration logic

---

## PHASE 8: SOFT LAUNCH (Week 8) 🚀

### Pre-Launch Preparation

- [ ] **Content Preparation**
  - [ ] Write all help articles
  - [ ] Create provider onboarding guide
  - [ ] Create parent guide
  - [ ] Create FAQ page
  - [ ] Create safety guidelines page

- [ ] **Seed Data**
  - [ ] Create 3-5 verified test providers
  - [ ] Create sample session listings
  - [ ] Create sample reviews

### Soft Launch

- [ ] **Limited Beta**
  - [ ] Invite 5-10 vetted providers
  - [ ] Invite 10-20 parents (friends, family, known community)
  - [ ] Monitor all sessions closely
  - [ ] Gather feedback via surveys
  - [ ] Fix critical bugs

- [ ] **Iteration**
  - [ ] Review feedback
  - [ ] Make necessary adjustments
  - [ ] Test new features
  - [ ] Prepare for public launch

---

## PHASE 9: PUBLIC LAUNCH (Week 9-10) 🎉

### Launch Preparation

- [ ] **Marketing Materials**
  - [ ] Website fully updated
  - [ ] Social media accounts created
  - [ ] Launch announcement drafted
  - [ ] Press release (optional)

- [ ] **Customer Support**
  - [ ] Set up support email
  - [ ] Set up safety hotline
  - [ ] Create support ticket system
  - [ ] Prepare canned responses for common questions

- [ ] **Monitoring Tools**
  - [ ] Set up error tracking (Sentry, etc.)
  - [ ] Set up analytics (Google Analytics, Mixpanel, etc.)
  - [ ] Set up uptime monitoring
  - [ ] Create admin alert system

### Launch Day

- [ ] **Go Live**
  - [ ] Open provider registration
  - [ ] Open parent registration
  - [ ] Announce on social media
  - [ ] Monitor closely for first 48 hours

- [ ] **Post-Launch**
  - [ ] Daily monitoring for first week
  - [ ] Respond to all feedback
  - [ ] Address any urgent issues
  - [ ] Weekly analytics review

---

## ONGOING MAINTENANCE (Post-Launch) 🔄

### Weekly Tasks

- [ ] Review pending provider verifications
- [ ] Review flagged content
- [ ] Review safety reports
- [ ] Monitor platform analytics
- [ ] Respond to support tickets

### Monthly Tasks

- [ ] Legal compliance review
- [ ] Financial reconciliation
- [ ] Provider performance review
- [ ] Parent satisfaction survey
- [ ] Feature prioritization

### Quarterly Tasks

- [ ] Full compliance audit
- [ ] Insurance renewal review
- [ ] Terms of service update (if needed)
- [ ] Platform feature releases
- [ ] Provider training updates

---

## SUCCESS METRICS 📊

### Compliance Metrics (Must Achieve)

- [ ] Zero legal violations or complaints
- [ ] 100% provider compliance agreement acceptance
- [ ] <1% content flagged for prohibited keywords (after approval)
- [ ] 100% background check completion
- [ ] Zero safety incidents

### Platform Metrics (Goals)

- [ ] Provider verification rate >95% (approved/total applicants)
- [ ] Parent satisfaction >4.5/5 stars
- [ ] Session completion rate >90%
- [ ] Provider retention rate >80% (active after 3 months)
- [ ] Average session rating >4.7/5

### Growth Metrics (6-Month Goals)

- [ ] 50+ verified active providers
- [ ] 200+ registered parents
- [ ] 500+ completed sessions
- [ ] $25K+ in processed payments
- [ ] <5% cancellation rate

---

## NOTES & DECISIONS

### Key Decisions to Make:

1. **Platform Name:** "Autism Enrichment Hub" or alternative?
2. **Platform Fee:** 10%, 12%, or 15%?
3. **Background Check Provider:** Checkr, Sterling, or alternative?
4. **Payment Processor:** Stripe Connect, Square, or alternative?
5. **Minimum Provider Insurance:** Required or recommended? Amount?
6. **Session Duration Options:** 30min, 1hr, 90min, 2hr, or different?
7. **Provider Approval:** Automatic (after checks) or manual review?
8. **Age Restrictions:** Minimum/maximum child age?

### Risks to Mitigate:

⚠️ **Legal/Compliance Risk:** Ongoing legal review, strict content filtering
⚠️ **Safety Risk:** Background checks, parent supervision requirements, reporting system
⚠️ **Quality Risk:** Provider verification, review system, training materials
⚠️ **Financial Risk:** Escrow system, refund policy, insurance
⚠️ **Reputation Risk:** Clear disclaimers, quality control, responsive support

---

## APPENDIX: QUICK LINKS

### Legal Documents:
- [x] AUTISM_PLATFORM_TRANSFORMATION.md
- [x] SERVICE_CATEGORIES_REFERENCE.md
- [x] PROVIDER_AGREEMENT_TEMPLATE.md
- [x] PARENT_DISCLAIMER_TEMPLATE.md
- [x] IMPLEMENTATION_CHECKLIST.md (this document)

### Key Files to Update:
- `admin-dashboard/src/types/index.ts` - Type definitions
- `admin-dashboard/src/utils/constants.ts` - Constants and categories
- `admin-dashboard/src/pages/Landing.tsx` - Landing page
- `admin-dashboard/src/pages/Register.tsx` - Registration
- `admin-dashboard/src/pages/MyRequests.tsx` - Session requests
- `admin-dashboard/src/pages/AvailableJobs.tsx` → AvailableRequests.tsx

### New Files to Create:
- `admin-dashboard/src/utils/contentModeration.ts` - Content filtering
- `admin-dashboard/src/components/Admin/ProviderVerification.tsx` - Verification dashboard
- `admin-dashboard/src/components/Sessions/SessionSummary.tsx` - Session summary
- `admin-dashboard/src/components/Safety/ReportForm.tsx` - Safety reporting
- `admin-dashboard/src/pages/admin/` - Admin-specific pages

---

**Last Updated:** [Date]
**Project Manager:** _______________
**Developer:** _______________
**Legal Advisor:** _______________
