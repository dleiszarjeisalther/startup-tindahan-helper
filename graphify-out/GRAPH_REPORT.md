# Graph Report - startupTindahanHelper  (2026-12-28)

## Corpus Check
- 160 files · ~517,102 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1693 nodes · 2833 edges · 135 communities (59 shown, 59 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 93 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9376afca`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TindahanStoreService
- useTindahanStore
- LicensingService.ts
- test-app-updates.cjs
- Functional Requirements Specification (FRS)
- Functional Requirements Specification (FRS)
- test-tutorial-state.cjs
- 4. Common Problems in Seasonal Product Forecasting & Their Solutions
- expo
- SynchronousKeyValueStorage
- Non-Functional Requirements Specification (NFRS)
- Non-Functional Requirements Specification (NFRS)
- app-tabs.web.tsx
- ReceiptPrinterModal.tsx
- IKeyValueStorage
- test-dashboard-analytics.cjs
- 5. Core Business Rules (BR)
- 5. Core Business Rules (BR)
- checkout.tsx
- package.json
- test-multi-quantity-refund.cjs
- Product
- getTranslations
- TindahanStoreService.ts
- Data Input, Data Output & Mobile POS UX Best Practices (React Native + Expo)
- TutorialContext.tsx
- 3. Functional Requirements Traceability Matrix (`FR-xxx`)
- 3. Functional Requirements Traceability Matrix (`FR-xxx`)
- inventory.tsx
- Barcode
- tsconfig.json
- _layout.tsx
- container.ts
- SeasonalForecastEngine.ts
- sales.tsx
- Grassroots & Barangay Ground Activation Playbook
- Product.ts
- Money
- 20261228000000_feedback_submissions.sql
- Juan's Store POS 7-Screen Mobile UI Prototype
- Screen 1: POS / Scan Product
- Screen 2: Product List
- Screen 3: Checkout / Sales (New Sale)
- Screen 4: Inventory Management
- Screen 5: Sales History
- Screen 6: Menu / Profile (Sales Reports)
- Screen 7: Store Settings
- AGENTS.md
- 3. Applying the 4 Pillars of OOP to Juan's Store POS (TypeScript Implementation)
- StoreAlertPolicy.ts
- ILocalNotificationScheduler
- 🎙️ Step-by-Step Script (Conversational Taglish)
- sound-feedback.test.cjs
- dependencies
- ApkUpdaterNativeModule
- settings.tsx
- DashboardAnalyticsEngine
- Social Media Content Strategy & Viral Video Scripts
- SqliteDatabase
- runMultiUnitTests
- Brand Identity & Positioning Guide
- reset-project.js
- PinSecurityEngine
- App Store Optimization (ASO) & Store Listing Copy
- Marketing Collateral: Flyers, Tarpaulins & Counter Signs
- animated-icon.web.tsx
- Android APK updates
- Startup Tindahan Helper — Marketing Kit & Strategy Hub
- apk-updater/package.json
- REQUIREMENTS_TRACEABILITY_MATRIX_3b7cd623.md
- patch-camera-preview.cjs
- runBackupRestoreTests
- Tindahan Helper
- patch-expo-notifications.cjs
- test-product-image-edit.cjs
- 20261021000000_trial_licensing_schema.sql
- eslint.config.js
- KeyValueStorage.ts
- use-color-scheme.web.ts
- expo-asset
- expo-audio
- expo-camera
- expo-clipboard
- expo-constants
- expo-crypto
- expo-device
- expo-document-picker
- expo-file-system
- expo-font
- expo-glass-effect
- expo-haptics
- expo-image
- expo-image-picker
- expo-linking
- expo-router
- expo-sharing
- expo-splash-screen
- expo-status-bar
- expo-symbols
- expo-system-ui
- @expo/ui
- @expo/vector-icons
- expo-web-browser
- expo-notifications
- react
- react-native
- react-native-gesture-handler
- @react-native-masked-view/masked-view
- react-native-reanimated
- react-native-safe-area-context
- react-native-screens
- react-native-web
- react-native-worklets
- notify-payment/index.ts
- 20261023000000_app_releases.sql
- public.app_config
- public.device_trials
- public.payment_requests

## God Nodes (most connected - your core abstractions)
1. `TindahanStoreService` - 96 edges
2. `useTindahanStore()` - 93 edges
3. `Product` - 41 edges
4. `SynchronousKeyValueStorage` - 40 edges
5. `IKeyValueStorage` - 38 edges
6. `Money` - 29 edges
7. `ProductDTO` - 24 edges
8. `getTranslations()` - 23 edges
9. `expo-router` - 19 edges
10. `Barcode` - 19 edges

## Surprising Connections (you probably didn't know these)
- `setup()` --calls--> `AppUpdateService`  [EXTRACTED]
  scripts/test-app-updates.cjs → src/application/AppUpdateService.ts
- `ApkUpdaterModule` --inherits--> `Module`  [EXTRACTED]
  modules/apk-updater/android/src/main/java/expo/modules/apkupdater/ApkUpdaterModule.kt → scripts/test-tutorial-state.cjs
- `ProductStockManageModalProps` --references--> `ProductDTO`  [EXTRACTED]
  src/presentation/components/ProductStockManageModal.tsx → src/domain/entities/Product.ts
- `TutorialProvider()` --calls--> `useLicensing()`  [EXTRACTED]
  src/presentation/providers/TutorialContext.tsx → src/presentation/hooks/useLicensing.ts
- `CheckoutNewSaleScreen()` --calls--> `useIdempotentSubmit()`  [EXTRACTED]
  src/app/checkout.tsx → src/presentation/hooks/useIdempotentSubmit.ts

## Import Cycles
- None detected.

## Communities (135 total, 59 thin omitted)

### Community 0 - "TindahanStoreService"
Cohesion: 0.06
Nodes (3): TindahanStoreService, MonthlySalesRecord, DatabaseBackupService

### Community 1 - "useTindahanStore"
Cohesion: 0.08
Nodes (64): PosScanProductScreen(), InventoryManagementScreen(), NotificationsScreen(), ProductListScreen(), StoreSettingsScreen(), addCashAdjustment(), addCategory(), addManualUtangEntry() (+56 more)

### Community 2 - "LicensingService.ts"
Cohesion: 0.07
Nodes (32): FeedbackSubmissionError, submitFeedback(), SubmitFeedbackInput, formatTimeRemaining(), getCompletedSalesCount(), getDeviceHardwareFingerprint(), getSecretSalt(), isValidPhilippinePhoneNumber() (+24 more)

### Community 3 - "test-app-updates.cjs"
Cohesion: 0.06
Nodes (24): active, { AppRelease }, { AppUpdateService }, assert, before, enhanced, fs, nullMedia (+16 more)

### Community 4 - "Functional Requirements Specification (FRS)"
Cohesion: 0.04
Nodes (48): 1. Specification Format & Metadata Standards, FR-CSH-001: Cash Drawer Float & Paid-In / Paid-Out Logging, FR-CSH-002: End-of-Day Cash Drawer Reconciliation, FR-EXC-001: Same-Day Sales Void with Automatic Stock Reversal, FR-EXC-002: Receipt-Linked Return Wizard with Quantity Capping, FR-EXC-003: Mandatory Condition Disposition Gating (Sellable vs. Bad Order Quarantine), FR-EXC-004: Atomic In-Flow Product Exchange Settlement, FR-FOR-001: Multi-Tier Historical Demand Analysis (+40 more)

### Community 5 - "Functional Requirements Specification (FRS)"
Cohesion: 0.04
Nodes (48): 1. Specification Format & Metadata Standards, FR-CSH-001: Cash Drawer Float & Paid-In / Paid-Out Logging, FR-CSH-002: End-of-Day Cash Drawer Reconciliation, FR-EXC-001: Same-Day Sales Void with Automatic Stock Reversal, FR-EXC-002: Receipt-Linked Return Wizard with Quantity Capping, FR-EXC-003: Mandatory Condition Disposition Gating (Sellable vs. Bad Order Quarantine), FR-EXC-004: Atomic In-Flow Product Exchange Settlement, FR-FOR-001: Multi-Tier Historical Demand Analysis (+40 more)

### Community 6 - "test-tutorial-state.cjs"
Cohesion: 0.07
Nodes (30): FileProvider, ApkFileProvider, ApkUpdaterModule, PackageInfo, addProduct(), { appKeyValueStorage }, assert, clearCart() (+22 more)

### Community 7 - "4. Common Problems in Seasonal Product Forecasting & Their Solutions"
Cohesion: 0.05
Nodes (43): 1. How Seasonal Product Forecasting Works, 2. Mathematical Model & Forecasting Formulas, 3. Worked Concrete Example: School Supplies Before School Year vs. Ordinary Months, 4. Common Problems in Seasonal Product Forecasting & Their Solutions, Complete Solution Architecture (Single-User Owner Model), Executive Summary, Part 1: Audit of the Current Juan's Store POS UI Prototype, Part 2: Common POS System Problems & Comprehensive Solutions (+35 more)

### Community 8 - "expo"
Cohesion: 0.05
Nodes (39): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, backgroundColor, package, permissions (+31 more)

### Community 10 - "Non-Functional Requirements Specification (NFRS)"
Cohesion: 0.05
Nodes (37): 1. Specification Framework & Quality Attributes, NFR-ARC-001: Clean Architecture & Domain-Driven Modularity, NFR-ARC-002: Zero Floating-Point Currency Drift (Integer Centavos Standard), NFR-ARC-003: 100% Strict TypeScript Type Safety, NFR-ENV-001: Budget Mobile Hardware Compatibility, NFR-ENV-002: Tropical Thermal & Battery Throttling Management, NFR-ENV-003: Extended Brownout Battery Saver & AMOLED True-Black Theme, NFR-PERF-001: Cold Boot to Interactive Snapshot (+29 more)

### Community 11 - "Non-Functional Requirements Specification (NFRS)"
Cohesion: 0.05
Nodes (37): 1. Specification Framework & Quality Attributes, NFR-ARC-001: Clean Architecture & Domain-Driven Modularity, NFR-ARC-002: Zero Floating-Point Currency Drift (Integer Centavos Standard), NFR-ARC-003: 100% Strict TypeScript Type Safety, NFR-ENV-001: Budget Mobile Hardware Compatibility, NFR-ENV-002: Tropical Thermal & Battery Throttling Management, NFR-ENV-003: Extended Brownout Battery Saver & AMOLED True-Black Theme, NFR-PERF-001: Cold Boot to Interactive Snapshot (+29 more)

### Community 12 - "app-tabs.web.tsx"
Cohesion: 0.12
Nodes (20): styles, ExternalLink(), Props, HintRowProps, styles, styles, ThemedText(), ThemedTextProps (+12 more)

### Community 13 - "ReceiptPrinterModal.tsx"
Cohesion: 0.10
Nodes (12): EscPosReceiptFormatter, PaperWidth, ReceiptData, ReceiptLineItem, appReceiptPrinterService, BluetoothPrinterDevice, BluetoothThermalPrinterService, IReceiptPrinterService (+4 more)

### Community 15 - "test-dashboard-analytics.cjs"
Cohesion: 0.06
Nodes (29): adjustments, assert, b9_12, bars, bEarly, cashItem, createMatcher(), dailyBars (+21 more)

### Community 16 - "5. Core Business Rules (BR)"
Cohesion: 0.07
Nodes (29): 1.1 Context & Problem Statement, 1.2 Proposed Solution Vision, 1. Project Vision & Executive Summary, 2.1 Elicitation Methodology, 2.2 Stakeholder Profiles & Personas, 2.3 Comprehensive Stakeholder Needs Matrix, 2. Stakeholder Needs Elicitation & Analysis, 3.1 Quantified Business Goals (BG) (+21 more)

### Community 17 - "5. Core Business Rules (BR)"
Cohesion: 0.07
Nodes (29): 1.1 Context & Problem Statement, 1.2 Proposed Solution Vision, 1. Project Vision & Executive Summary, 2.1 Elicitation Methodology, 2.2 Stakeholder Profiles & Personas, 2.3 Comprehensive Stakeholder Needs Matrix, 2. Stakeholder Needs Elicitation & Analysis, 3.1 Quantified Business Goals (BG) (+21 more)

### Community 18 - "checkout.tsx"
Cohesion: 0.07
Nodes (34): CartItemStepperProps, CheckoutNewSaleScreen(), styles, styles, CartItemDTO, PaymentTenderType, phpCurrencyFormatter, CancelExchangeCreditModal() (+26 more)

### Community 19 - "package.json"
Cohesion: 0.07
Nodes (26): eslint, eslint-config-expo, buildFromSource, android, devDependencies, eslint, eslint-config-expo, @types/react (+18 more)

### Community 20 - "test-multi-quantity-refund.cjs"
Cohesion: 0.07
Nodes (23): assert, customer4, items1, items3, items4, items6, items7, res1 (+15 more)

### Community 22 - "getTranslations"
Cohesion: 0.14
Nodes (17): getLocalizedMonths(), getPhilippineSeasonInfo(), SeasonalForecastScreen(), styles, MenuProfileScreen(), SukiUtangLedgerScreen(), CustomTindahanTabBar(), styles (+9 more)

### Community 23 - "TindahanStoreService.ts"
Cohesion: 0.12
Nodes (15): ActiveExchangeCreditInfo, AddToCartResult, CartSummaryDTO, DaySalesBucket, DEFAULT_CATEGORIES, HeldCartRecord, Listener, ReturnDisposition (+7 more)

### Community 24 - "Data Input, Data Output & Mobile POS UX Best Practices (React Native + Expo)"
Cohesion: 0.11
Nodes (18): 1.1 Dual-Mode Product Barcode Registration (`Manual Input` OR `Camera Scan`), 1.2 Match Every `TextInput` to the Exact Hardware Keyboard Type, 1.3 Eliminate Keyboard Occlusion ("Keyboard Bounce of Death"), 1.4 Hybrid User-Input Payment Tender (`TextInput`) + Quick-Fill Denomination Chips at Checkout (`Screen 3`), 1.5 Idempotent Submission & Double-Tap Prevention, 2.1 Tabular Currency Formatting & Integer Centavo Precision, 2.2 Triple-Encoded Stock & Forecast Badges (Color + Icon + Text), 2.3 Action-First Data Output for `Feature C: Seasonal Product Forecast` (+10 more)

### Community 25 - "TutorialContext.tsx"
Cohesion: 0.13
Nodes (20): FINGERTIP_OFFSET_X, GLOVE_ASSET, MickeyGlovePointer(), MickeyGlovePointerProps, styles, SpotlightOverlay(), styles, styles (+12 more)

### Community 26 - "3. Functional Requirements Traceability Matrix (`FR-xxx`)"
Cohesion: 0.12
Nodes (16): 1. Traceability Architecture & Executive Dashboard, 2. Stakeholder Needs Traceability Matrix (`SN-xxx`), 3. Functional Requirements Traceability Matrix (`FR-xxx`), 4. Non-Functional Requirements Traceability Matrix (`NFR-xxx`), 5. Backward Traceability & Gap Analysis, 6. Primary Artifact Deliverable, Module 1: POS & Barcode Checkout (`FR-POS-xxx`), Module 2: Tender & Checkout Settlement (`FR-TND-xxx`) (+8 more)

### Community 27 - "3. Functional Requirements Traceability Matrix (`FR-xxx`)"
Cohesion: 0.12
Nodes (16): 1. Traceability Architecture & Executive Dashboard, 2. Stakeholder Needs Traceability Matrix (`SN-xxx`), 3. Functional Requirements Traceability Matrix (`FR-xxx`), 4. Non-Functional Requirements Traceability Matrix (`NFR-xxx`), 5. Backward Traceability & Gap Analysis, 6. Primary Artifact Deliverable, Module 1: POS & Barcode Checkout (`FR-POS-xxx`), Module 2: Tender & Checkout Settlement (`FR-TND-xxx`) (+8 more)

### Community 28 - "inventory.tsx"
Cohesion: 0.07
Nodes (40): expo-router, ConfirmationState, ConfirmationState, STOCK_FILTERS, styles, ConfirmationState, styles, styles (+32 more)

### Community 30 - "tsconfig.json"
Cohesion: 0.12
Nodes (15): ./assets/*, expo-env.d.ts, expo/tsconfig.base, .expo/types/**/*.ts, node_modules, supabase/**/*, **/*.ts, **/*.tsx (+7 more)

### Community 31 - "_layout.tsx"
Cohesion: 0.33
Nodes (5): AppTabs(), tindahanStoreService, AppUpdatePrompt(), TindahanStoreContext, TindahanStoreProvider()

### Community 32 - "container.ts"
Cohesion: 0.12
Nodes (12): ProductOnboardingService, appUpdateService, localNotificationScheduler, openFoodFactsApiClient, productOnboardingService, productRepository, ExternalProductCatalogResult, IExternalCatalogLookupService (+4 more)

### Community 33 - "SeasonalForecastEngine.ts"
Cohesion: 0.19
Nodes (9): BaseSeasonalStrategy, ColdStartCategoryStrategy, ForecastConfidenceTier, getPhilippineCategorySeasonality(), InitialCycle12MonthStrategy, ISeasonalForecastStrategy, Recurring24MonthYoYStrategy, SeasonalForecastEngine (+1 more)

### Community 34 - "sales.tsx"
Cohesion: 0.08
Nodes (29): DateFilter, HistoryCategoryFilter, MovementFilter, StockMovementHistoryScreen(), styles, UnifiedActivityItem, GASTOS_CATEGORIES, PANUKLI_CATEGORIES (+21 more)

### Community 36 - "Grassroots & Barangay Ground Activation Playbook"
Cohesion: 0.14
Nodes (13): 🏬 Activation Channel 1: The Wholesaler Corridors (Puregold & Super8 Lines), 🏘️ Activation Channel 2: Barangay Negosyo Roadshow, 🏷️ Activation Channel 3: Point-of-Sale Counter Sticking Strategy, 🤝 Activation Channel 4: "Suki-to-Suki" Merchant Referral Mechanics, "Dito, Malinaw ang Listahan!" Store Counter Badges, Execution Strategy, Execution Strategy, Grassroots & Barangay Ground Activation Playbook (+5 more)

### Community 37 - "Product.ts"
Cohesion: 0.20
Nodes (11): AddProductCommand, AddProductResult, ProductDTO, SellingUnitTier, StockStatus, UnitOfMeasure, BarcodeSource, ProductRow (+3 more)

### Community 38 - "Money"
Cohesion: 0.11
Nodes (13): AnalyticsPeriod, DashboardCashAdjustment, DashboardFinancialMetrics, DashboardSaleLineItem, DashboardSaleTransaction, DateFilterInput, DateRangeFilter, PaymentDistributionItem (+5 more)

### Community 48 - "AGENTS.md"
Cohesion: 0.15
Nodes (12): 1. Single Immutable Snapshot & `useSyncExternalStore`, 2. Never Hydrate on Screen Focus, 3. Atomic SQLite Commits, 4. Direct UI-to-Snapshot Binding, Building with EAS, Commands, Expo has changed — do not trust your training data, Mandatory Graphify-First Codebase Exploration & Graph Maintenance Invariant (+4 more)

### Community 49 - "3. Applying the 4 Pillars of OOP to Juan's Store POS (TypeScript Implementation)"
Cohesion: 0.15
Nodes (12): 1. Executive Summary: How OOP and React Native (Expo) Fit Together, 1. Reusable Dual-Mode Barcode Component (`Manual Input` OR `Camera Scan`), 2. Golden Rules for Using OOP in React Native (Expo), 2. Recommended Expo + OOP Project Directory Structure, 3. Applying the 4 Pillars of OOP to Juan's Store POS (TypeScript Implementation), 4. Expo Hardware & UI Integration Best Practices (`expo-camera` & `expo-sqlite`), Pillar 1: Encapsulation — `Barcode` Value Object (Manual Input OR Camera Scan), Pillar 2: Abstraction & Single Source of Truth — `Product` Entity (*Tingi* Multi-Unit & Seasonal Threshold) (+4 more)

### Community 50 - "StoreAlertPolicy.ts"
Cohesion: 0.16
Nodes (12): StoreSnapshot, parseDueAt(), ProductAlertSource, StoreAlert, StoreAlertKind, StoreAlertPolicy, StoreAlertPolicyInput, StoreAlertSeverity (+4 more)

### Community 51 - "ILocalNotificationScheduler"
Cohesion: 0.27
Nodes (3): ILocalNotificationScheduler, LocalNotificationRequest, ExpoLocalNotificationScheduler

### Community 52 - "🎙️ Step-by-Step Script (Conversational Taglish)"
Cohesion: 0.17
Nodes (11): 1. The Approach (Warm Greeting & Rapport), 2. The Hook (Relatable Problem), 3-Minute Field Merchant Onboarding Script, 3. The Live Demo (Show, Don't Tell — 10 Seconds), 4. Overcoming The Core Objections, 5. The Close & Onboarding, Objection A: "Wala akong pambayad sa subscription diyan / Magastos 'yan!", Objection B: "Mahina ang signal dito / Wala akong Wi-Fi o data!" (+3 more)

### Community 53 - "sound-feedback.test.cjs"
Cohesion: 0.17
Nodes (10): assert, h, initialPlayers, newPlayers, { readFileSync }, recoveredPlayers, { resolve }, { test } (+2 more)

### Community 54 - "dependencies"
Cohesion: 0.18
Nodes (11): expo, expo-application, expo-local-authentication, expo-sqlite, dependencies, expo, expo-application, expo-local-authentication (+3 more)

### Community 55 - "ApkUpdaterNativeModule"
Cohesion: 0.18
Nodes (4): ApkUpdater, ApkUpdaterNativeModule, DownloadProgressEvent, InstalledApp

### Community 56 - "settings.tsx"
Cohesion: 0.11
Nodes (19): styles, AlertFilter, FILTERS, styles, styles, BiometricAuthService, BiometricCapability, AppUpdateMenuItem() (+11 more)

### Community 61 - "Social Media Content Strategy & Viral Video Scripts"
Cohesion: 0.20
Nodes (9): 📅 4-Week Social Media Content Calendar, 📱 Facebook Group Seeding & Organic Strategy, Key Target Communities, Script 1: "Ang Misteryo ng Nawawalang Utang" (Relatable Drama / Comedy), Script 2: "Bakit Walang Tubo ang Tindahan Mo?" (Educational & Reality Check), Script 3: "Si Ate Joy at ang Nakalilitong Sukli" (Speed & Accuracy), Social Media Content Strategy & Viral Video Scripts, Value-First Post Templates (No Spamming) (+1 more)

### Community 62 - "SqliteDatabase"
Cohesion: 0.08
Nodes (17): plugins, RFC-2397, expo-asset, expo-audio, expo-notifications, expo-sharing, expo-sqlite, TabLayout() (+9 more)

### Community 63 - "runMultiUnitTests"
Cohesion: 0.24
Nodes (5): assert, runMultiUnitTests(), calculateBaseUnitsDeducted(), getTier(), validateStock()

### Community 66 - "Brand Identity & Positioning Guide"
Cohesion: 0.22
Nodes (8): 1. Brand Mission & Vision, 2. Positioning Statement, 3. Brand Personality & Tone of Voice, 4. Brand Taglines & Slogans, 5. Visual & Design Language Standards, Brand Identity & Positioning Guide, Primary Taglines, Secondary & Campaign-Specific Hooks

### Community 67 - "reset-project.js"
Cohesion: 0.22
Nodes (7): exampleDirPath, fs, oldDirs, path, readline, rl, root

### Community 70 - "App Store Optimization (ASO) & Store Listing Copy"
Cohesion: 0.25
Nodes (7): App Store Optimization (ASO) & Store Listing Copy, 🖼️ App Store Screenshot Concepts (6 Slides), 📱 App Title & Short Metadata, 🔍 ASO Keyword Bank (Philippines Localization), 📝 Long Description (Taglish / Vernacular - High Converting), Primary High-Volume Search Keywords, Secondary & Long-Tail Keywords

### Community 72 - "Marketing Collateral: Flyers, Tarpaulins & Counter Signs"
Cohesion: 0.29
Nodes (6): [BACK SIDE], 📄 Collateral Item 1: Half-Page (A5) Wholesaler Handout Flyer, 🚩 Collateral Item 2: Wholesale Bay Tarpaulin Banner (2ft x 5ft / 3ft x 6ft), 🏷️ Collateral Item 3: Weather-Proof Counter Window Stickers (4in x 6in), [FRONT SIDE], Marketing Collateral: Flyers, Tarpaulins & Counter Signs

### Community 73 - "animated-icon.web.tsx"
Cohesion: 0.29
Nodes (4): glowKeyframe, keyframe, logoKeyframe, styles

### Community 74 - "Android APK updates"
Cohesion: 0.33
Nodes (5): Android APK updates, Configuration and builds, Device behavior and recovery, Safe publication, Verification / release gate

### Community 75 - "Startup Tindahan Helper — Marketing Kit & Strategy Hub"
Cohesion: 0.33
Nodes (5): 🗓️ Acquisition Milestones & Growth Goals, 💎 Core Value Propositions (The 5 Pillars), 📁 Marketing Directory Map, Startup Tindahan Helper — Marketing Kit & Strategy Hub, 🎯 Target Audience Snapshot

### Community 76 - "apk-updater/package.json"
Cohesion: 0.33
Nodes (5): description, main, name, types, version

### Community 79 - "REQUIREMENTS_TRACEABILITY_MATRIX_3b7cd623.md"
Cohesion: 0.40
Nodes (4): Sheet: Executive Summary, Sheet: Functional RTM, Sheet: Non-Functional RTM, Sheet: Stakeholder Needs Trace

### Community 80 - "patch-camera-preview.cjs"
Cohesion: 0.40
Nodes (4): file, fs, path, source

### Community 84 - "Tindahan Helper"
Cohesion: 0.50
Nodes (3): Development, Features, Tindahan Helper

### Community 85 - "patch-expo-notifications.cjs"
Cohesion: 0.50
Nodes (3): fs, path, targetFile

### Community 87 - "20261021000000_trial_licensing_schema.sql"
Cohesion: 0.67
Nodes (3): public.app_config, public.device_trials, public.payment_requests

## Knowledge Gaps
- **696 isolated node(s):** `name`, `slug`, `version`, `orientation`, `icon` (+691 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 885 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **59 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `expo-camera` connect `package.json` to `inventory.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Are the 58 inferred relationships involving `useTindahanStore()` (e.g. with `addCashAdjustment()` and `addCategory()`) actually correct?**
  _`useTindahanStore()` has 58 INFERRED edges - model-reasoned connections that need verification._
- **What connects `name`, `slug`, `version` to the rest of the system?**
  _696 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TindahanStoreService` be split into smaller, more focused modules?**
  _Cohesion score 0.05668934240362812 - nodes in this community are weakly interconnected._
- **Should `useTindahanStore` be split into smaller, more focused modules?**
  _Cohesion score 0.07548076923076923 - nodes in this community are weakly interconnected._
- **Should `LicensingService.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06801346801346801 - nodes in this community are weakly interconnected._
- **Should `test-app-updates.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05779220779220779 - nodes in this community are weakly interconnected._