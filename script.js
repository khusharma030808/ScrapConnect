
/* =====================================
   SCRAPCONNECT - COMPLETE JAVASCRIPT
===================================== */

const STORAGE_KEY = "scrapconnect_requests";
const TRIPS_KEY = "scrapconnect_trips";
const ONLINE_KEY = "scrapconnect_collector_online";
const BASE_LOCATION_KEY = "scrapconnect_collector_base";
const COLLECTORS_KEY = "scrapconnect_collectors";
const ACTIVE_COLLECTOR_KEY = "scrapconnect_active_collector";
const AUTH_SESSION_KEY = "scrapconnect_auth_session";
const DEMO_OTP_PENDING_KEY = "scrapconnect_demo_otp_pending";
const LEGACY_CUSTOMER_BACKUP_KEY = "scrapconnect_requests_legacy_backup_v1";
const LEGACY_CUSTOMER_MIGRATED_KEY = "scrapconnect_legacy_customer_migrated";
const DEMO_MODE_KEY = "scrapconnect_demo_mode";
const DEMO_REQUESTS_KEY = "scrapconnect_demo_requests";
const DEMO_TRIPS_KEY = "scrapconnect_demo_trips";
const DEMO_COLLECTORS_KEY = "scrapconnect_demo_collectors";
const DEMO_COLLECTOR_ID = "demo_collector_1";
const DEMO_CUSTOMER_PHONE = "9000000001";
const DEMO_COLLECTOR_PHONE = "9000000002";
const DEFAULT_COLLECTOR_ID = "collector_1";
const LANGUAGE_KEY = "scrapconnect_language";
const DEFAULT_LANGUAGE = "hi";
const MAX_CAPACITY_KG = 40;
const MAX_RADIUS_KM = 1.0;
const DEMO_OTP_TTL_MS = 5 * 60 * 1000;
const SCRAP_PRICES = {
    Paper: 12,
    Cardboard: 8,
    Plastic: 15,
    Iron: 25,
    Metal: 30
};

let activeCollectorId = "";
let lastMigratedRequestsRaw = null;
let lastMigratedTripsRaw = null;
let collectorOnline = false;
let collectorBase = null;
let isEditingCollectorBase = false;
let pendingCustomerCoords = null;
let pendingCollectorCoords = null;
let isSubmittingRequest = false;
const selectedPoolIds = new Set();
let completingRequestId = null;
let isFinalAmountManuallyEdited = false;
let demoOtpCountdownIntervalId = null;
let demoLoginEnabled = false;
let collectorActiveSection = "home";
let collectorLiveSubView = "all";
const handledIncomingPopupIds = new Set();
const pendingAuthState = {
    role: "customer",
    phone: "",
    otpCode: "",
    expiresAtMs: 0
};


// =====================================
// LANGUAGE TRANSLATIONS
// =====================================

const translations = {

    en: {
        getStarted: "Get Started →",
        heroTitle: "Give Your Scrap a Second Life.",
        heroDescription: "Connect with nearby scrap collectors, schedule easy pickups and make recycling simpler for everyone.",
        journeyTitle: "From Scrap to a Better Tomorrow.",
        customerRole: "I'm a Customer",
        collectorRole: "I'm a Collector",
        customerTitle: "Welcome to ScrapConnect!",
        collectorTitle: "Welcome, Collector!",
        schedulePickup: "Schedule a Scrap Pickup",
        selectMaterial: "Select Scrap Material",
        weightLabel: "Approximate Weight (kg)",
        locationLabel: "Pickup Location",
        landmarkLabel: "Nearby Landmark",
        submitRequest: "Request Scrap Pickup →",
        scrapPrices: "Today's Estimated Scrap Prices",
        availability: "My Availability",
        goOnline: "Go Online",
        goOffline: "Go Offline",
        nearbyRequests: "Nearby Requests",
        noRequests: "No Pickup Requests Yet",
        backHome: "← Back to Home",
        success: "Your pickup request has been submitted successfully!",
        error: "Please fill in all the details correctly.",
        payoutPreviewLabel: "Estimated Payout",
        payoutPrompt: "Select a material and enter weight to see an estimate.",
        payoutDisclaimer: "Illustrative estimate only. Final amount depends on actual weighing and material quality.",
        payoutCapacityNote: "Note: Exceeds 40 kg single-trip collector capacity.",
        duplicateError: "This pickup request is already pending.",
        cancelSuccess: "Pickup request cancelled.",
        yourRequests: "My Pickup Requests",
        customerNoRequests: "Your submitted pickup requests and status updates will appear here.",
        estimateSubjectNote: "subject to weighing & quality",
        statusHintPending: "Waiting for a nearby collector to accept.",
        statusHintAccepted: "Accepted by a collector — pickup scheduled.",
        statusHintCompleted: "Pickup completed.",
        statusHintRejected: "Declined by collector. You can submit a new request.",
        statusHintCancelled: "Cancelled by you.",
        selectMaterialsLabel: "Scrap Materials & Approximate Weights",
        chooseMaterial: "Choose material",
        addMaterialBtn: "+ Add Another Material",
        totalWeightLabel: "Total Weight",
        mixedScrapLabel: "Mixed Scrap",
        selectForPool: "Select for trip",
        acceptPooledBtn: "Create Planned Trip",
        clearSelectionBtn: "Clear",
        pooledBatchNote: "Creating a planned trip accepts the selected requests together in stop order (route mapping/ETAs pending).",
        plannedTripsTag: "PLANNED TRIPS",
        plannedTripsTitle: "My Planned Pickup Trips",
        noPlannedTrips: "No planned trips yet. Select pending requests below to create a trip.",
        startPickupBtn: "Begin This Pickup",
        releaseBtn: "Release to Pending",
        etaPendingNote: "ETA: Pending route mapping",
        pickupStartedLabel: "Pickup in progress",
        cutoffBlockedMsg: "This pickup has already begun and can no longer be cancelled.",
        cancelAcceptedHint: "You can cancel until pickup begins.",
        moveUpLabel: "Move Up",
        moveDownLabel: "Move Down",
        pickupCoordsLabel: "Pickup GPS Location (for 1 km radius matching)",
        useGpsBtn: "📍 Use Current Location (GPS)",
        invalidCoordsError: "Please tap 'Use Current Location (GPS)' before submitting so nearby collectors within 1 km can match your request.",
        gpsLocating: "Getting your current GPS location...",
        gpsSuccess: "Current GPS location captured.",
        gpsDenied: "Location access was denied. Please enable location permission in your browser and tap 'Use Current Location (GPS)'.",
        gpsUnavailable: "Unable to get your current GPS location. Please check device location settings and try again.",
        gpsUnsupported: "GPS location is not supported in this browser. Nearby 1 km matching requires browser location access.",
        serviceBaseTitle: "Service-Base Location",
        serviceBaseSubtitle: "Set a fixed base location to view customer requests within a 1 km radius.",
        baseLabelInput: "Base Area / Location Label",
        saveBaseBtn: "Save Base Location",
        editBaseBtn: "Edit Base Location",
        cancelBaseEditBtn: "Cancel",
        baseNotSetShort: "Not Set",
        radiusMatchingNote: "1 km Haversine radius matching",
        baseRequiredMessage: "Select My Service Base Location",
        baseSavedMessage: "Service-base location saved. Showing nearby requests within 1 km.",
        baseInvalidMessage: "Please enter a base location label and tap 'Use Current Location (GPS)' first.",
        kmAwayLabel: "km away",
        noNearbyWithinRadius: "No pickup requests found within 1 km of your saved service-base location.",
        heroTitleLead: "Give Your Scrap",
        heroTitleAccent: "a Second Life.",
        tag: "♻ SMART RECYCLING PLATFORM",
        heroNote: "🌱 Simple. Smart. Sustainable.",
        pageTitle: "ScrapConnect | Smart Scrap Collection",
        footerText: "© 2026 ScrapConnect | Making Recycling Easier 🌱",
        heroCardTag: "SMART PICKUP",
        heroCardTitle: "Pickup made simple",
        heroCardLive: "● Live",
        heroCardPickupTag: "YOUR PICKUP",
        heroCardScrapDesc: "Mixed recyclable scrap",
        heroCardWeight: "15 kg",
        heroCardCollector: "Nearby collector",
        heroCardReady: "Ready for pickup",
        heroCardFooter: "A cleaner neighbourhood starts here.",
        ourProcess: "OUR PROCESS",
        journeyDescription: "A simple journey towards responsible recycling.",
        doorstep: "Your Doorstep",
        doorstepText: "Submit your scrap pickup request.",
        nearbyCollector: "Nearby Collector",
        collectorText: "Get connected with a local collector.",
        recycling: "Recycling",
        recyclingText: "Give recyclable materials another life.",
        whatWeCollect: "WHAT WE COLLECT",
        materialsTitle: "Every Material Has a Second Chance.",
        materialsDescription: "Explore common recyclable materials.",
        paper: "Paper",
        cardboard: "Cardboard",
        plastic: "Plastic",
        metal: "Metal",
        iron: "Iron",
        otherMetal: "Other Metal",
        whyUs: "WHY SCRAPCONNECT?",
        whyTitle: "Designed for People. Inspired by Nature.",
        nearbyMatching: "Nearby Matching",
        nearbyMatchingText: "Connect customers with available local collectors.",
        flexiblePickups: "Flexible Pickups",
        flexiblePickupsText: "Choose individual pickups or suitable pooled trips.",
        multipleLanguages: "Multiple Languages",
        multipleLanguagesText: "Make the platform accessible to more Indian users.",
        lowData: "Low Data Usage",
        lowDataText: "Designed to minimise unnecessary internet consumption.",
        customerPanel: "CUSTOMER PANEL",
        customerWelcome: "Turn your recyclable waste into something valuable.",
        requestDescription: "Tell us what you want to recycle.",
        samplePrices: "Illustrative demo prices per kg.",
        priceNote: "These are sample prices for demonstration. Final prices depend on material quality and weight.",
        requestTrackerTag: "REQUEST TRACKER",
        collectorPanel: "COLLECTOR PANEL",
        collectorWelcome: "Find nearby scrap pickup opportunities.",
        availabilityDescription: "Let nearby customers know when you are available.",
        vehicleCapacity: "Vehicle Capacity",
        pickupRequests: "Pickup Requests",
        pickupOpportunities: "PICKUP OPPORTUNITIES",
        newRequests: "New nearby requests will appear here.",
        materialSelectAria: "Scrap Material",
        weightPlaceholder: "Weight (kg)",
        weightAria: "Approximate Weight (kg)",
        removeMaterialTitle: "Remove material",
        locationPlaceholder: "Enter your area or locality",
        landmarkPlaceholder: "Enter a nearby landmark",
        baseLabelPlaceholder: "e.g. Adajan Depot",
        kgUnit: "kg",
        estPrefix: "Est.",
        statusPending: "Pending",
        statusAccepted: "Accepted",
        statusRejected: "Rejected",
        statusCompleted: "Completed",
        statusCancelled: "Cancelled",
        tripStatusPlanned: "Planned",
        tripStatusInProgress: "In Progress",
        tripStatusCompleted: "Completed",
        acceptBtn: "Accept",
        rejectBtn: "Reject",
        completeBtn: "Mark Completed",
        cancelBtn: "Cancel",
        nearLabel: "Near",
        requestedAtLabel: "Requested at",
        justNowLabel: "Just now",
        tripPrefix: "Trip",
        stopLabel: "Stop",
        ofLabel: "of",
        stopsUnit: "stop(s)",
        activeLoadLabel: "Active load",
        totalLabel: "Total",
        availableCountLabel: "Available",
        loadedCountLabel: "loaded",
        selectedCountLabel: "selected",
        projectedLoadLabel: "Projected load",
        projectedCapacityError: "Projected load ({projected} {kgUnit}) exceeds the {max} {kgUnit} vehicle capacity.",
        feedbackOnlineFirstAccept: "Please go online before accepting pickup requests.",
        feedbackOutsideRadius: "Cannot accept: request is outside your 1 km service radius.",
        feedbackCapacityExceededSingle: "Cannot accept: {reqWeight} {kgUnit} exceeds the {max} {kgUnit} vehicle capacity ({currentLoad} {kgUnit} currently loaded).",
        feedbackAcceptedSingle: "Pickup accepted ({nextLoad} {kgUnit} / {max} {kgUnit} loaded).",
        feedbackOnlineFirstTrip: "Please go online before creating a planned trip.",
        feedbackTripCancelledUnavailable: "Trip creation cancelled: one or more selected requests are no longer pending within 1 km. No requests were accepted.",
        feedbackTripCancelledCapacity: "Trip creation cancelled: {batchWeight} {kgUnit} exceeds the {max} {kgUnit} vehicle capacity ({currentLoad} {kgUnit} currently loaded). No requests were accepted.",
        feedbackTripCreated: "{tripLabel} created with {count} {stopsUnit}, {batchWeight} {kgUnit} ({nextLoad} {kgUnit} / {max} {kgUnit} loaded).",
        feedbackPickupStarted: "Pickup started for this customer. Cancellation is now locked for this stop.",
        feedbackReleasedToPending: "Uncompleted request released back to pending.",
        feedbackTripOrderUpdated: "Trip stop order updated.",
        feedbackRequestRejected: "Pickup request rejected.",
        feedbackRequestCompleted: "Pickup marked as completed. Vehicle capacity updated.",
        feedbackCollectorOnline: "You are now online and ready to accept pickups.",
        feedbackCollectorOffline: "You are now offline.",
        kmUnit: "km",
        serviceBaseUnavailableError: "Location verification required: no collector service-base GPS location is saved yet, so your 1 km eligibility cannot be verified.",
        outOfRadiusError: "Pickup request blocked: your GPS location is {distance} {kmUnit} away, which is beyond the {maxRadius} {kmUnit} service area.",
        feedbackLocationVerificationRequired: "Location verification required: please save your service-base GPS location first.",
        feedbackRequestCoordsMissing: "Cannot accept: this request does not have valid customer GPS coordinates for 1 km verification.",
        earningsTag: "EARNINGS SUMMARY",
        earningsSummaryTitle: "Verified Earnings & Collections",
        totalEarningsLabel: "Total Earnings",
        totalEarningsHint: "Verified Paid + Pending",
        paidAmountLabel: "Paid Amount",
        pendingAmountLabel: "Pending Amount",
        todaysEarningsLabel: "Today's Earnings",
        totalScrapCollectedLabel: "Total Scrap Collected",
        completedPickupsCountLabel: "Completed Pickups",
        collectionHistoryTag: "COLLECTION HISTORY",
        collectionHistoryTitle: "Completed Pickups & Payments",
        historyFilterLabel: "Filter",
        historyFilterAll: "All Completed",
        paymentPaid: "Paid",
        paymentPending: "Pending",
        historyFilterLegacy: "Historical Estimates",
        completeModalTag: "VERIFIED COLLECTION",
        completeModalTitle: "Complete Pickup & Enter Actual Weights",
        closeBtnTitle: "Close",
        actualTotalWeightLabel: "Actual Total Weight",
        calculatedFinalLabel: "Calculated Amount",
        finalAmountInputLabel: "Final Amount (₹) — adjust if needed for quality",
        finalAmountPlaceholder: "Final amount (₹)",
        paymentStatusLabel: "Payment Status",
        choosePaymentStatus: "Choose payment status",
        confirmCompleteBtn: "Confirm & Save Pickup",
        earningsLegacyCountNote: "+{count} historical estimate(s) excluded from earnings",
        noCollectionHistory: "No completed pickups match this filter yet.",
        historicalEstimateBadge: "Historical Estimate (Unverified)",
        historicalEstimateNote: "Estimated before weight/amount verification — not counted in earnings.",
        actualWeightLabel: "Actual Weight",
        estimatedWeightShortLabel: "Est. Weight",
        finalAmountBadgeLabel: "Final",
        completedAtLabel: "Completed",
        markPaidBtn: "Mark as Paid",
        completeModalEstPrefix: "Est.",
        customerEstLabel: "Customer Est.",
        completeWeightInvalidError: "Please enter a valid positive actual weight for every material.",
        completeFinalAmountInvalidError: "Please enter a valid final amount (0 or more).",
        completePaymentStatusError: "Please select Paid or Pending before confirming completion.",
        feedbackPaymentMarkedPaid: "Payment status updated to Paid.",
        collectorProfileTitle: "Collector Profile",
        collectorProfileDesc: "Switch between simulated collector accounts or create a new profile in this browser.",
        collectorProfileLabel: "Active Collector",
        addCollectorBtn: "+ Add Collector",
        newCollectorPlaceholder: "Enter collector name (e.g., Ramesh)",
        saveCollectorBtn: "Save Profile",
        cancelAddCollectorBtn: "Cancel",
        collectorProfileAdded: "New collector profile created and selected.",
        collectorProfileNameRequired: "Please enter a collector name.",
        collectorProfileDuplicate: "A collector profile with this name already exists.",
        collectorOnlineShort: "Online",
        collectorOfflineShort: "Offline",
        assignedToOtherError: "This pickup request has already been accepted by another collector.",
        feedbackAssignedOther: "This pickup belongs to another collector profile.",
        feedbackAlreadyRejected: "Cannot accept: you already rejected this pickup request.",
        statusUnmatched: "Unmatched",
        unmatchedSavedNoBase: "Request saved on this device, but no collector service location is saved yet ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). We will match it when a nearby collector is ready.",
        unmatchedSavedNoOnline: "Request saved on this device, but no collector is currently online ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). It will appear for collectors once someone comes online nearby.",
        unmatchedSavedNoEligible: "Request saved on this device, but no nearby collector within {maxRadius} {kmUnit} with enough capacity is available right now ({totalWeight} {kgUnit} • {estPrefix} ₹{est}).",
        statusHintUnmatchedNoBase: "Saved on this device. Waiting for a nearby collector to set their service location.",
        statusHintUnmatchedNoOnline: "Saved on this device. Collectors are registered, but none are online right now.",
        statusHintUnmatchedNoEligible: "Saved on this device. No online collector within 1 km currently has enough vehicle space (40 kg limit).",
        addressConfirmLabel: "I confirm the entered area and landmark correspond to the captured GPS location.",
        addressConfirmNote: "Customer confirmation only — entered text is not automatically verified against map addresses.",
        addressConfirmRequiredError: "Please confirm that the entered area and landmark match your captured GPS location before submitting.",
        addressHiddenPlaceholder: "Full address and landmark hidden until you accept this pickup",
        statusHintPendingAllDeclined: "Nearby available collectors declined this request for now. It remains saved and open if another nearby collector becomes available, or you can cancel it.",
        assignedCollectorLabel: "Assigned collector",
        loginCardTag: "DEMO LOGIN",
        loginCardTitle: "Sign In with Phone",
        loginDemoNotice: "Frontend Demo Only ? OTP is simulated on this screen. No real SMS or backend authentication is used.",
        loginRoleLabel: "Continue As",
        loginPhoneLabel: "Mobile Number (10 digits)",
        loginPhonePlaceholder: "Enter 10-digit mobile number",
        sendOtpBtn: "Send Demo OTP ?",
        demoOtpBannerLabel: "Demo OTP (simulated ? no SMS sent):",
        otpInputLabel: "Enter 6-Digit Demo OTP",
        otpInputPlaceholder: "Enter 6-digit OTP",
        verifyOtpBtn: "Verify & Continue ?",
        resendOtpBtn: "Resend Demo OTP",
        changePhoneRoleBtn: "Change Number / Role",
        logoutBtn: "Logout",
        signedInCustomerLabel: "Customer",
        signedInCollectorLabel: "Collector",
        authInvalidPhoneError: "Please enter a valid 10-digit mobile number.",
        authOtpSentInfo: "Demo OTP generated below. Enter it to verify and open your dashboard.",
        authOtpRequiredError: "Please enter the 6-digit Demo OTP shown above.",
        authOtpInvalidError: "Incorrect Demo OTP. Please check the code shown above or resend.",
        authOtpExpiredError: "OTP expired. Please request a new OTP.",
        authRoleGuardError: "Please log in with the matching role to perform this action.",
        authOwnershipError: "You can only modify requests belonging to your signed-in account.",
        otpCountdownLabel: "OTP expires in",
        otpExpiredTimerLabel: "Expired",
        collectorTabHome: "Home",
        collectorTabLive: "Go Online",
        collectorTabHistory: "History",
        collectorHomeCtaTitle: "Ready to collect scrap?",
        collectorHomeCtaDesc: "Ensure your service-base GPS location is saved below, then open Go Online to start receiving nearby requests.",
        collectorOpenLiveBtn: "Go Online & View Pickups →",
        optionalTag: "(Optional)",
        requiredGpsNote: "Required for 1 km matching",
        defaultServiceBaseLabel: "GPS Service Base",
        baseGpsRequiredMessage: "Please tap 'Use Current Location (GPS)' first to set your service-base location.",
        collectorStatusOnlineBadge: "ONLINE • Receiving Nearby Requests",
        collectorStatusOfflineBadge: "OFFLINE • Not Visible to Customers",
        liveSubFilterAll: "All Active",
        liveSubFilterNearby: "Nearby Requests",
        liveSubFilterTrips: "Planned Trips",
        incomingPopupTag: "NEW NEARBY REQUEST",
        incomingPopupViewBtn: "View in Go Online",
        incomingPopupDismissBtn: "Dismiss",
        weightPendingPickupLabel: "Weight pending – measured at pickup",
        selectMaterialsOnlyLabel: "Select Scrap Materials",
        weighingNoticeTitle: "Pricing & Weighing",
        weighedAtPickupBadge: "Weighed at Pickup",
        weighingNoticePrompt: "Select one or more scrap materials above. Your collector will weigh the scrap at the pickup location to calculate the final payout.",
        weighingNoticeDisclaimer: "No total payout is estimated upfront. Final payment depends on actual measured weight, today's per-kg rates, and material quality.",
        addressLockedHint: "Capture your current GPS location above first to unlock address and landmark fields.",
        addressUnlockedHint: "GPS location captured — you can now enter your pickup address and landmark.",
        retryGpsBtn: "🔄 Retry GPS Location",
        successUnweighed: "Your pickup request has been submitted! Your collector will weigh the scrap at the pickup location.",
        unmatchedSavedNoBaseUnweighed: "Request saved on this device, but no collector service location is saved yet. Your collector will weigh it at pickup once matched nearby.",
        unmatchedSavedNoOnlineUnweighed: "Request saved on this device, but no collector is currently online. It will appear for collectors once someone comes online nearby.",
        unmatchedSavedNoEligibleUnweighed: "Request saved on this device, but no nearby collector within {maxRadius} {kmUnit} is currently available to take an unweighed pickup.",
        feedbackActiveUnweighedLimit: "Cannot accept: you already have an active unweighed pickup. Please weigh and complete it before accepting another unweighed request.",
        feedbackCapacityFullUnweighed: "Cannot accept: vehicle is already at {currentLoad} {kgUnit} / {max} {kgUnit} capacity.",
        feedbackAcceptedUnweighed: "Pickup accepted! Weight will be measured at pickup (complete it before accepting another unweighed request).",
        pooledUnweighedLimitError: "Only one unweighed pickup is allowed at a time (including active pickups and selected trip stops).",
        unweighedActiveLoadNote: "+ unweighed pickup",
        completeCapacityExceededError: "Cannot complete: actual weight brings active trip load to {projected} {kgUnit}, which exceeds the {max} {kgUnit} vehicle capacity.",
        demoEntryTag: "COMPETITION SANDBOX",
        demoEntryBtn: "🏆 Enter Competition Demo Mode",
        demoPreviewTitle: "Competition Demo Mode Ready",
        demoPreviewDesc: "Explore Customer and Collector flows using 3 isolated sample requests in temporary session storage. Normal OTP and saved records remain untouched.",
        demoOtpSkipBtn: "Skip OTP & Open Demo Dashboard →",
        demoExitPreviewBtn: "Back to Normal OTP Login",
        demoBannerTag: "COMPETITION DEMO MODE",
        demoBannerNotice: "Isolated session-only sandbox with sample data. Saved records are untouched.",
        demoSwitchToCollectorBtn: "Switch to Demo Collector",
        demoSwitchToCustomerBtn: "Switch to Demo Customer",
        demoResetBtn: "Reset Demo Data",
        demoExitBtn: "Exit Demo Mode",
        demoSampleBadge: "SAMPLE",
        demoGoOnlinePrompt: "Demo ready — click Go Online above to display the 3 sample nearby pickup requests.",
        demoSampleBaseLabel: "Demo Service Base",
        demoSampleLoc1: "Sample Pickup Location 1",
        demoSampleLandmark1: "Sample Landmark A",
        demoSampleLoc2: "Sample Pickup Location 2",
        demoSampleLandmark2: "Sample Landmark B",
        demoSampleLoc3: "Sample Pickup Location 3",
        demoSampleLandmark3: "Sample Landmark C",
        demoResetSuccessFeedback: "Demo sample data reset cleanly (3 sample requests ready when you go online).",
        demoStorageErrorFeedback: "Unable to initialize temporary demo session storage in this browser."
    },

    hi: {
        getStarted: "शुरू करें →",
        heroTitle: "अपने कबाड़ को दें एक नई ज़िंदगी।",
        heroDescription: "नज़दीकी कबाड़ीवालों से जुड़ें और आसानी से पिकअप बुक करें।",
        journeyTitle: "कबाड़ से बेहतर कल की ओर।",
        customerRole: "मैं ग्राहक हूँ",
        collectorRole: "मैं कबाड़ीवाला हूँ",
        customerTitle: "ScrapConnect में आपका स्वागत है!",
        collectorTitle: "कलेक्टर का स्वागत है!",
        schedulePickup: "कबाड़ पिकअप बुक करें",
        selectMaterial: "कबाड़ का प्रकार चुनें",
        weightLabel: "अनुमानित वज़न (किलो)",
        locationLabel: "पिकअप का स्थान",
        landmarkLabel: "नज़दीकी पहचान की जगह",
        submitRequest: "पिकअप अनुरोध भेजें →",
        scrapPrices: "आज के अनुमानित कबाड़ के दाम",
        availability: "मेरी उपलब्धता",
        goOnline: "ऑनलाइन हों",
        goOffline: "ऑफलाइन हों",
        nearbyRequests: "आस-पास के अनुरोध",
        noRequests: "अभी कोई पिकअप अनुरोध नहीं है",
        backHome: "← होम पर वापस जाएँ",
        success: "आपका पिकअप अनुरोध सफलतापूर्वक भेज दिया गया!",
        error: "कृपया सभी जानकारी सही से भरें।",
        payoutPreviewLabel: "अनुमानित राशि",
        payoutPrompt: "अनुमान देखने के लिए सामग्री चुनें और वज़न दर्ज करें।",
        payoutDisclaimer: "यह केवल अनुमानित राशि है। अंतिम मूल्य वास्तविक तौल और सामग्री की गुणवत्ता पर निर्भर करेगा।",
        payoutCapacityNote: "नोट: यह एक कलेक्टर ट्रिप की 40 किलो क्षमता से अधिक है।",
        duplicateError: "यह पिकअप अनुरोध पहले से लंबित है।",
        cancelSuccess: "पिकअप अनुरोध रद्द कर दिया गया।",
        yourRequests: "मेरे पिकअप अनुरोध",
        customerNoRequests: "आपके भेजे गए पिकअप अनुरोध और उनकी स्थिति यहाँ दिखाई देगी।",
        estimateSubjectNote: "तौल और गुणवत्ता पर निर्भर",
        statusHintPending: "नज़दीकी कलेक्टर द्वारा स्वीकार किए जाने की प्रतीक्षा है।",
        statusHintAccepted: "कलेक्टर ने अनुरोध स्वीकार कर लिया है — पिकअप निर्धारित है।",
        statusHintCompleted: "पिकअप पूरा हो गया है।",
        statusHintRejected: "कलेक्टर ने अनुरोध अस्वीकार कर दिया। आप नया अनुरोध भेज सकते हैं।",
        statusHintCancelled: "आपके द्वारा रद्द किया गया।",
        selectMaterialsLabel: "कबाड़ के प्रकार और अनुमानित वज़न",
        chooseMaterial: "सामग्री चुनें",
        addMaterialBtn: "+ एक और सामग्री जोड़ें",
        totalWeightLabel: "कुल वज़न",
        mixedScrapLabel: "मिश्रित कबाड़",
        selectForPool: "ट्रिप के लिए चुनें",
        acceptPooledBtn: "योजनाबद्ध ट्रिप बनाएँ",
        clearSelectionBtn: "साफ़ करें",
        pooledBatchNote: "योजनाबद्ध ट्रिप बनाने से चुने गए अनुरोध स्टॉप क्रम में एक साथ स्वीकार हो जाएँगे (रूट मैपिंग/ETA लंबित)।",
        plannedTripsTag: "योजनाबद्ध ट्रिप",
        plannedTripsTitle: "मेरी योजनाबद्ध पिकअप ट्रिप",
        noPlannedTrips: "अभी कोई योजनाबद्ध ट्रिप नहीं है। ट्रिप बनाने के लिए नीचे लंबित अनुरोध चुनें।",
        startPickupBtn: "यह पिकअप शुरू करें",
        releaseBtn: "लंबित में वापस भेजें",
        etaPendingNote: "ETA: रूट मैपिंग लंबित",
        pickupStartedLabel: "पिकअप शुरू हो चुका है",
        cutoffBlockedMsg: "यह पिकअप पहले ही शुरू हो चुका है और अब रद्द नहीं किया जा सकता।",
        cancelAcceptedHint: "पिकअप शुरू होने तक आप रद्द कर सकते हैं।",
        moveUpLabel: "ऊपर करें",
        moveDownLabel: "नीचे करें",
        pickupCoordsLabel: "पिकअप GPS स्थान (1 किमी दायरे में मिलान के लिए)",
        useGpsBtn: "📍 वर्तमान स्थान उपयोग करें (GPS)",
        invalidCoordsError: "कृपया अनुरोध भेजने से पहले 'वर्तमान स्थान उपयोग करें (GPS)' पर टैप करें ताकि 1 किमी के भीतर नज़दीकी कलेक्टर आपका अनुरोध देख सकें।",
        gpsLocating: "आपका वर्तमान GPS स्थान प्राप्त किया जा रहा है...",
        gpsSuccess: "वर्तमान GPS स्थान प्राप्त हो गया है।",
        gpsDenied: "स्थान की अनुमति अस्वीकार कर दी गई। कृपया ब्राउज़र में स्थान की अनुमति दें और 'वर्तमान स्थान उपयोग करें (GPS)' पर टैप करें।",
        gpsUnavailable: "आपका वर्तमान GPS स्थान प्राप्त नहीं हो सका। कृपया डिवाइस की लोकेशन सेटिंग जांचें और पुनः प्रयास करें।",
        gpsUnsupported: "इस ब्राउज़र में GPS स्थान समर्थित नहीं है। 1 किमी के भीतर मिलान के लिए ब्राउज़र लोकेशन एक्सेस आवश्यक है।",
        serviceBaseTitle: "सेवा-आधार स्थान",
        serviceBaseSubtitle: "1 किमी दायरे में ग्राहकों के अनुरोध देखने के लिए एक निश्चित आधार स्थान सेट करें।",
        baseLabelInput: "आधार क्षेत्र / स्थान का नाम",
        saveBaseBtn: "आधार स्थान सहेजें",
        editBaseBtn: "आधार स्थान बदलें",
        cancelBaseEditBtn: "रद्द करें",
        baseNotSetShort: "सेट नहीं है",
        radiusMatchingNote: "1 किमी हैवरसाइन दायरा मिलान",
        baseRequiredMessage: "मेरा सेवा-आधार स्थान चुनें",
        baseSavedMessage: "सेवा-आधार स्थान सहेजा गया। 1 किमी के भीतर नज़दीकी अनुरोध दिखाए जा रहे हैं।",
        baseInvalidMessage: "कृपया आधार स्थान का नाम दर्ज करें और पहले 'वर्तमान स्थान उपयोग करें (GPS)' पर टैप करें।",
        kmAwayLabel: "किमी दूर",
        noNearbyWithinRadius: "आपके सहेजे गए सेवा-आधार स्थान के 1 किमी भीतर कोई पिकअप अनुरोध नहीं मिला।",
        heroTitleLead: "अपने कबाड़ को दें",
        heroTitleAccent: "एक नई ज़िंदगी।",
        tag: "♻ स्मार्ट रीसाइक्लिंग प्लेटफ़ॉर्म",
        heroNote: "🌱 सरल. स्मार्ट. टिकाऊ.",
        pageTitle: "ScrapConnect | स्मार्ट कबाड़ संग्रह",
        footerText: "© 2026 ScrapConnect | रीसाइक्लिंग को आसान बनाते हुए 🌱",
        heroCardTag: "स्मार्ट पिकअप",
        heroCardTitle: "पिकअप हुआ आसान",
        heroCardLive: "● लाइव",
        heroCardPickupTag: "आपका पिकअप",
        heroCardScrapDesc: "मिश्रित रीसाइक्लिंग कबाड़",
        heroCardWeight: "15 किलो",
        heroCardCollector: "नज़दीकी कबाड़ीवाला",
        heroCardReady: "पिकअप के लिए तैयार",
        heroCardFooter: "एक साफ़ मोहल्ले की शुरुआत यहीं से होती है।",
        ourProcess: "हमारी प्रक्रिया",
        journeyDescription: "ज़िम्मेदार रीसाइक्लिंग की ओर एक सरल सफ़र।",
        doorstep: "आपका दरवाज़ा",
        doorstepText: "अपना कबाड़ पिकअप अनुरोध सबमिट करें।",
        nearbyCollector: "नज़दीकी कलेक्टर",
        collectorText: "स्थानीय कलेक्टर से जुड़ें।",
        recycling: "रीसाइक्लिंग",
        recyclingText: "रीसायकल होने वाली सामग्री को दूसरा जीवन दें।",
        whatWeCollect: "हम क्या एकत्र करते हैं",
        materialsTitle: "हर सामग्री को दूसरा अवसर मिलता है।",
        materialsDescription: "सामान्य रीसायकल होने वाली सामग्री देखें।",
        paper: "कागज़",
        cardboard: "गत्ता",
        plastic: "प्लास्टिक",
        metal: "धातु",
        iron: "लोहा",
        otherMetal: "अन्य धातु",
        whyUs: "ScrapConnect क्यों?",
        whyTitle: "लोगों के लिए बनाया गया। प्रकृति से प्रेरित।",
        nearbyMatching: "नज़दीकी मिलान",
        nearbyMatchingText: "उपलब्ध स्थानीय कलेक्टरों से ग्राहकों को जोड़ता है।",
        flexiblePickups: "लचीले पिकअप",
        flexiblePickupsText: "व्यक्तिगत पिकअप या उपयुक्त योजनाबद्ध ट्रिप चुनें।",
        multipleLanguages: "कई भाषाएँ",
        multipleLanguagesText: "अधिक भारतीय उपयोगकर्ताओं के लिए प्लेटफ़ॉर्म सुलभ बनाता है।",
        lowData: "कम डेटा उपयोग",
        lowDataText: "अनावश्यक इंटरनेट खपत कम करने के लिए डिज़ाइन किया गया।",
        customerPanel: "ग्राहक पैनल",
        customerWelcome: "अपने रीसायकल होने वाले कचरे को मूल्यवान बनाएँ।",
        requestDescription: "हमें बताएँ कि आप क्या रीसायकल करना चाहते हैं।",
        samplePrices: "प्रति किलो उदाहरण डेमो दाम।",
        priceNote: "ये केवल प्रदर्शन के लिए नमूना दाम हैं। अंतिम दाम सामग्री की गुणवत्ता और वज़न पर निर्भर करते हैं।",
        requestTrackerTag: "अनुरोध ट्रैकर",
        collectorPanel: "कलेक्टर पैनल",
        collectorWelcome: "आस-पास कबाड़ पिकअप के अवसर खोजें।",
        availabilityDescription: "आस-पास के ग्राहकों को बताएँ कि आप कब उपलब्ध हैं।",
        vehicleCapacity: "वाहन क्षमता",
        pickupRequests: "पिकअप अनुरोध",
        pickupOpportunities: "पिकअप के अवसर",
        newRequests: "नए नज़दीकी अनुरोध यहाँ दिखाई देंगे।",
        materialSelectAria: "कबाड़ की सामग्री",
        weightPlaceholder: "वज़न (किलो)",
        weightAria: "अनुमानित वज़न (किलो)",
        removeMaterialTitle: "सामग्री हटाएँ",
        locationPlaceholder: "अपना क्षेत्र या मोहल्ला दर्ज करें",
        landmarkPlaceholder: "नज़दीकी पहचान की कोई जगह दर्ज करें",
        baseLabelPlaceholder: "जैसे: अडाजण डिपो",
        kgUnit: "किलो",
        estPrefix: "अनुमानित",
        statusPending: "लंबित",
        statusAccepted: "स्वीकृत",
        statusRejected: "अस्वीकृत",
        statusCompleted: "पूर्ण",
        statusCancelled: "रद्द",
        tripStatusPlanned: "योजनाबद्ध",
        tripStatusInProgress: "प्रगति पर",
        tripStatusCompleted: "पूर्ण",
        acceptBtn: "स्वीकार करें",
        rejectBtn: "अस्वीकार करें",
        completeBtn: "पूर्ण चिह्नित करें",
        cancelBtn: "रद्द करें",
        nearLabel: "पास",
        requestedAtLabel: "अनुरोध समय",
        justNowLabel: "अभी-अभी",
        tripPrefix: "ट्रिप",
        stopLabel: "स्टॉप",
        ofLabel: "में से",
        stopsUnit: "स्टॉप",
        activeLoadLabel: "सक्रिय भार",
        totalLabel: "कुल",
        availableCountLabel: "उपलब्ध",
        loadedCountLabel: "लोड है",
        selectedCountLabel: "चयनित",
        projectedLoadLabel: "अनुमानित भार",
        projectedCapacityError: "अनुमानित भार ({projected} {kgUnit}) {max} {kgUnit} वाहन क्षमता से अधिक है।",
        feedbackOnlineFirstAccept: "पिकअप अनुरोध स्वीकार करने से पहले कृपया ऑनलाइन हों।",
        feedbackOutsideRadius: "स्वीकार नहीं किया जा सकता: अनुरोध आपके 1 किमी सेवा दायरे से बाहर है।",
        feedbackCapacityExceededSingle: "स्वीकार नहीं किया जा सकता: {reqWeight} {kgUnit} वज़न {max} {kgUnit} वाहन क्षमता से अधिक है (वर्तमान में {currentLoad} {kgUnit} लोड है)।",
        feedbackAcceptedSingle: "पिकअप स्वीकार किया गया ({nextLoad} {kgUnit} / {max} {kgUnit} लोड है)।",
        feedbackOnlineFirstTrip: "योजनाबद्ध ट्रिप बनाने से पहले कृपया ऑनलाइन हों।",
        feedbackTripCancelledUnavailable: "ट्रिप बनाना रद्द हुआ: चुने गए एक या अधिक अनुरोध अब 1 किमी के भीतर लंबित नहीं हैं। कोई अनुरोध स्वीकार नहीं किया गया।",
        feedbackTripCancelledCapacity: "ट्रिप बनाना रद्द हुआ: {batchWeight} {kgUnit} वज़न {max} {kgUnit} वाहन क्षमता से अधिक है (वर्तमान में {currentLoad} {kgUnit} लोड है)। कोई अनुरोध स्वीकार नहीं किया गया।",
        feedbackTripCreated: "{tripLabel} बनाई गई — {count} {stopsUnit}, {batchWeight} {kgUnit} ({nextLoad} {kgUnit} / {max} {kgUnit} लोड है)।",
        feedbackPickupStarted: "इस ग्राहक के लिए पिकअप शुरू हो चुका है। इस स्टॉप के लिए रद्दीकरण अब लॉक है।",
        feedbackReleasedToPending: "अपूर्ण अनुरोध वापस लंबित में भेज दिया गया।",
        feedbackTripOrderUpdated: "ट्रिप स्टॉप क्रम अपडेट किया गया।",
        feedbackRequestRejected: "पिकअप अनुरोध अस्वीकार किया गया।",
        feedbackRequestCompleted: "पिकअप पूर्ण चिह्नित किया गया। वाहन क्षमता अपडेट हो गई।",
        feedbackCollectorOnline: "आप अब ऑनलाइन हैं और पिकअप स्वीकार करने के लिए तैयार हैं।",
        feedbackCollectorOffline: "आप अब ऑफ़लाइन हैं।",
        kmUnit: "किमी",
        serviceBaseUnavailableError: "स्थान सत्यापन आवश्यक है: अभी तक कलेक्टर का सेवा-आधार GPS स्थान सहेजा नहीं गया है, इसलिए आपकी 1 किमी पात्रता सत्यापित नहीं की जा सकती।",
        outOfRadiusError: "पिकअप अनुरोध रोका गया: आपका GPS स्थान {distance} {kmUnit} दूर है, जो हमारे {maxRadius} {kmUnit} सेवा दायरे से बाहर है।",
        feedbackLocationVerificationRequired: "स्थान सत्यापन आवश्यक है: कृपया पहले अपना सेवा-आधार GPS स्थान सहेजें।",
        feedbackRequestCoordsMissing: "स्वीकार नहीं किया जा सकता: 1 किमी सत्यापन के लिए इस अनुरोध में मान्य ग्राहक GPS निर्देशांक नहीं हैं।",
        earningsTag: "कमाई सारांश",
        earningsSummaryTitle: "सत्यापित कमाई और संग्रह",
        totalEarningsLabel: "कुल कमाई",
        totalEarningsHint: "सत्यापित भुगतान + लंबित",
        paidAmountLabel: "भुगतान की गई राशि",
        pendingAmountLabel: "लंबित राशि",
        todaysEarningsLabel: "आज की कमाई",
        totalScrapCollectedLabel: "कुल एकत्रित कबाड़",
        completedPickupsCountLabel: "पूर्ण पिकअप",
        collectionHistoryTag: "संग्रह इतिहास",
        collectionHistoryTitle: "पूर्ण पिकअप और भुगतान",
        historyFilterLabel: "फ़िल्टर",
        historyFilterAll: "सभी पूर्ण",
        paymentPaid: "भुगतान हो गया",
        paymentPending: "लंबित",
        historyFilterLegacy: "पुराने अनुमान",
        completeModalTag: "सत्यापित संग्रह",
        completeModalTitle: "पिकअप पूरा करें और वास्तविक वज़न दर्ज करें",
        closeBtnTitle: "बंद करें",
        actualTotalWeightLabel: "वास्तविक कुल वज़न",
        calculatedFinalLabel: "गणना की गई राशि",
        finalAmountInputLabel: "अंतिम राशि (₹) — गुणवत्ता के अनुसार बदल सकते हैं",
        finalAmountPlaceholder: "अंतिम राशि (₹)",
        paymentStatusLabel: "भुगतान स्थिति",
        choosePaymentStatus: "भुगतान स्थिति चुनें",
        confirmCompleteBtn: "पुष्टि करें और पिकअप सहेजें",
        earningsLegacyCountNote: "+{count} पुराने अनुमान कमाई में नहीं जोड़े गए",
        noCollectionHistory: "इस फ़िल्टर से मेल खाने वाला अभी कोई पूर्ण पिकअप नहीं है।",
        historicalEstimateBadge: "पुराना अनुमान (असत्यापित)",
        historicalEstimateNote: "वज़न/राशि सत्यापन से पहले का अनुमान — कमाई में शामिल नहीं।",
        actualWeightLabel: "वास्तविक वज़न",
        estimatedWeightShortLabel: "अनुमानित वज़न",
        finalAmountBadgeLabel: "अंतिम",
        completedAtLabel: "पूर्ण हुआ",
        markPaidBtn: "भुगतान हुआ चिह्नित करें",
        completeModalEstPrefix: "अनुमान",
        customerEstLabel: "ग्राहक अनुमान",
        completeWeightInvalidError: "कृपया प्रत्येक सामग्री के लिए मान्य सकारात्मक वास्तविक वज़न दर्ज करें।",
        completeFinalAmountInvalidError: "कृपया मान्य अंतिम राशि (0 या अधिक) दर्ज करें।",
        completePaymentStatusError: "पूर्ण करने की पुष्टि करने से पहले कृपया 'भुगतान हो गया' या 'लंबित' चुनें।",
        feedbackPaymentMarkedPaid: "भुगतान स्थिति 'भुगतान हो गया' में अपडेट हो गई।",
        collectorProfileTitle: "कबाड़ीवाला प्रोफ़ाइल",
        collectorProfileDesc: "इस ब्राउज़र में सिम्युलेटेड कबाड़ीवाला खातों के बीच स्विच करें या नई प्रोफ़ाइल बनाएं।",
        collectorProfileLabel: "सक्रिय कबाड़ीवाला",
        addCollectorBtn: "+ कबाड़ीवाला जोड़ें",
        newCollectorPlaceholder: "कबाड़ीवाले का नाम दर्ज करें (जैसे, रमेश)",
        saveCollectorBtn: "प्रोफ़ाइल सहेजें",
        cancelAddCollectorBtn: "रद्द करें",
        collectorProfileAdded: "नई कबाड़ीवाला प्रोफ़ाइल बनाई और चुनी गई।",
        collectorProfileNameRequired: "कृपया कबाड़ीवाले का नाम दर्ज करें।",
        collectorProfileDuplicate: "इस नाम की कबाड़ीवाला प्रोफ़ाइल पहले से मौजूद है।",
        collectorOnlineShort: "ऑनलाइन",
        collectorOfflineShort: "ऑफ़लाइन",
        assignedToOtherError: "यह पिकअप अनुरोध पहले ही किसी अन्य कबाड़ीवाले द्वारा स्वीकार कर लिया गया है।",
        feedbackAssignedOther: "यह पिकअप किसी अन्य कबाड़ीवाला प्रोफ़ाइल का है।",
        feedbackAlreadyRejected: "स्वीकार नहीं किया जा सकता: आप इस पिकअप अनुरोध को पहले ही अस्वीकार कर चुके हैं।",
        statusUnmatched: "मिलान प्रतीक्षित",
        unmatchedSavedNoBase: "अनुरोध इस डिवाइस पर सहेजा गया है, लेकिन अभी तक किसी कबाड़ीवाले का सेवा स्थान सहेजा नहीं गया है ({totalWeight} {kgUnit} • {estPrefix} ₹{est})। नज़दीकी कबाड़ीवाला तैयार होने पर इसका मिलान होगा।",
        unmatchedSavedNoOnline: "अनुरोध इस डिवाइस पर सहेजा गया है, लेकिन अभी कोई कबाड़ीवाला ऑनलाइन नहीं है ({totalWeight} {kgUnit} • {estPrefix} ₹{est})। नज़दीक कोई ऑनलाइन आने पर यह अनुरोध दिखाई देगा।",
        unmatchedSavedNoEligible: "अनुरोध इस डिवाइस पर सहेजा गया है, लेकिन अभी {maxRadius} {kmUnit} के भीतर पर्याप्त क्षमता वाला कोई नज़दीकी कबाड़ीवाला उपलब्ध नहीं है ({totalWeight} {kgUnit} • {estPrefix} ₹{est})।",
        statusHintUnmatchedNoBase: "इस डिवाइस पर सहेजा गया। नज़दीकी कबाड़ीवाले द्वारा अपना सेवा स्थान सेट करने की प्रतीक्षा है।",
        statusHintUnmatchedNoOnline: "इस डिवाइस पर सहेजा गया। कबाड़ीवाले उपलब्ध हैं, लेकिन अभी कोई ऑनलाइन नहीं है।",
        statusHintUnmatchedNoEligible: "इस डिवाइस पर सहेजा गया। 1 किमी के भीतर किसी भी ऑनलाइन कबाड़ीवाले के पास अभी पर्याप्त जगह (40 किग्रा सीमा) नहीं है।",
        addressConfirmLabel: "मैं पुष्टि करता/करती हूँ कि दर्ज किया गया क्षेत्र और लैंडमार्क कैप्चर किए गए GPS स्थान से मेल खाता है।",
        addressConfirmNote: "केवल ग्राहक की पुष्टि — दर्ज किए गए पते की स्वचालित रूप से मानचित्र से जांच नहीं होती है।",
        addressConfirmRequiredError: "सबमिट करने से पहले कृपया पुष्टि करें कि दर्ज किया गया क्षेत्र और लैंडमार्क आपके कैप्चर किए गए GPS स्थान से मेल खाता है।",
        addressHiddenPlaceholder: "जब तक आप यह पिकअप स्वीकार नहीं करते, तब तक पूरा पता और लैंडमार्क छिपा रहेगा",
        statusHintPendingAllDeclined: "पास के उपलब्ध कबाड़ीवालों ने अभी यह अनुरोध अस्वीकार कर दिया है। यह सहेजा हुआ और खुला रहेगा ताकि कोई अन्य नज़दीकी कबाड़ीवाला उपलब्ध होने पर इसे देख सके, या आप इसे रद्द कर सकते हैं।",
        assignedCollectorLabel: "नियुक्त कबाड़ीवाला",
        loginCardTag: "डेमो लॉगिन",
        loginCardTitle: "फ़ोन नंबर से साइन इन करें",
        loginDemoNotice: "केवल फ्रंटएंड डेमो — OTP इसी स्क्रीन पर सिम्युलेट किया जाता है। कोई वास्तविक SMS या सर्वर प्रमाणीकरण नहीं है।",
        loginRoleLabel: "भूमिका चुनें",
        loginPhoneLabel: "मोबाइल नंबर (10 अंक)",
        loginPhonePlaceholder: "10 अंकों का मोबाइल नंबर दर्ज करें",
        sendOtpBtn: "डेमो OTP भेजें →",
        demoOtpBannerLabel: "डेमो OTP (सिम्युलेटेड — कोई SMS नहीं भेजा गया):",
        otpInputLabel: "6 अंकों का डेमो OTP दर्ज करें",
        otpInputPlaceholder: "6 अंकों का OTP दर्ज करें",
        verifyOtpBtn: "सत्यापित करें और आगे बढ़ें →",
        resendOtpBtn: "डेमो OTP फिर भेजें",
        changePhoneRoleBtn: "नंबर / भूमिका बदलें",
        logoutBtn: "लॉगआउट",
        signedInCustomerLabel: "ग्राहक",
        signedInCollectorLabel: "कबाड़ीवाला",
        authInvalidPhoneError: "कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।",
        authOtpSentInfo: "नीचे डेमो OTP दिखाया गया है। डैशबोर्ड खोलने के लिए इसे दर्ज करें।",
        authOtpRequiredError: "कृपया ऊपर दिखाया गया 6 अंकों का डेमो OTP दर्ज करें।",
        authOtpInvalidError: "गलत डेमो OTP। कृपया ऊपर दिखाया कोड जांचें या पुनः भेजें।",
        authOtpExpiredError: "OTP समाप्त हो गया है। कृपया नया OTP अनुरोध करें।",
        authRoleGuardError: "यह कार्रवाई करने के लिए कृपया सही भूमिका से लॉगिन करें।",
        authOwnershipError: "आप केवल अपने साइन-इन खाते के अनुरोध ही बदल सकते हैं।",
        otpCountdownLabel: "OTP समाप्त होने में समय",
        otpExpiredTimerLabel: "समाप्त",
        collectorTabHome: "होम",
        collectorTabLive: "ऑनलाइन जाएँ",
        collectorTabHistory: "इतिहास",
        collectorHomeCtaTitle: "कबाड़ पिकअप शुरू करने के लिए तैयार हैं?",
        collectorHomeCtaDesc: "सुनिश्चित करें कि नीचे आपका सर्विस-बेस GPS स्थान सहेजा गया है, फिर नज़दीकी अनुरोध पाने के लिए 'ऑनलाइन जाएँ' खोलें।",
        collectorOpenLiveBtn: "ऑनलाइन जाएँ और पिकअप देखें →",
        optionalTag: "(वैकल्पिक)",
        requiredGpsNote: "1 किमी मिलान के लिए आवश्यक",
        defaultServiceBaseLabel: "GPS सर्विस बेस",
        baseGpsRequiredMessage: "अपना सर्विस-बेस स्थान सेट करने के लिए कृपया पहले 'वर्तमान स्थान (GPS) उपयोग करें' पर टैप करें।",
        collectorStatusOnlineBadge: "ऑनलाइन • नज़दीकी अनुरोध मिल रहे हैं",
        collectorStatusOfflineBadge: "ऑफ़लाइन • ग्राहकों को दिखाई नहीं दे रहे",
        liveSubFilterAll: "सभी सक्रिय",
        liveSubFilterNearby: "नज़दीकी अनुरोध",
        liveSubFilterTrips: "नियोजित ट्रिप्स",
        incomingPopupTag: "नया नज़दीकी अनुरोध",
        incomingPopupViewBtn: "ऑनलाइन टैब में देखें",
        incomingPopupDismissBtn: "बंद करें",
        weightPendingPickupLabel: "वज़न शेष – पिकअप पर मापा जाएगा",
        selectMaterialsOnlyLabel: "कबाड़ की सामग्री चुनें",
        weighingNoticeTitle: "मूल्य और तौल जानकारी",
        weighedAtPickupBadge: "पिकअप पर तौल",
        weighingNoticePrompt: "ऊपर एक या अधिक कबाड़ सामग्री चुनें। अंतिम राशि की गणना के लिए कलेक्टर पिकअप स्थान पर कबाड़ का वज़न करेंगे।",
        weighingNoticeDisclaimer: "अनुमानित कुल राशि पहले से नहीं दिखाई जाती। अंतिम भुगतान वास्तविक तौल, आज की प्रति-किलो दरों और गुणवत्ता पर निर्भर करता है।",
        addressLockedHint: "पता और लैंडमार्क फ़ील्ड अनलॉक करने के लिए पहले ऊपर अपना वर्तमान GPS स्थान कैप्चर करें।",
        addressUnlockedHint: "GPS स्थान कैप्चर हो गया — अब आप अपना पिकअप पता और लैंडमार्क दर्ज कर सकते हैं।",
        retryGpsBtn: "🔄 GPS स्थान पुनः प्रयास करें",
        successUnweighed: "आपका पिकअप अनुरोध सबमिट हो गया है! कलेक्टर पिकअप स्थान पर कबाड़ का वज़न करेंगे।",
        unmatchedSavedNoBaseUnweighed: "अनुरोध इस डिवाइस पर सहेजा गया है, लेकिन अभी तक किसी कलेक्टर का सेवा स्थान सहेजा नहीं गया है। नज़दीकी मिलान होने पर कलेक्टर पिकअप पर तौल करेंगे।",
        unmatchedSavedNoOnlineUnweighed: "अनुरोध इस डिवाइस पर सहेजा गया है, लेकिन अभी कोई कलेक्टर ऑनलाइन नहीं है। नज़दीक कोई ऑनलाइन आने पर यह दिखाई देगा।",
        unmatchedSavedNoEligibleUnweighed: "अनुरोध इस डिवाइस पर सहेजा गया है, लेकिन अभी {maxRadius} {kmUnit} के भीतर बिना तौला पिकअप लेने के लिए कोई नज़दीकी कलेक्टर उपलब्ध नहीं है।",
        feedbackActiveUnweighedLimit: "स्वीकार नहीं कर सकते: आपके पास पहले से एक सक्रिय बिना तौला पिकअप है। दूसरा बिना तौला अनुरोध स्वीकार करने से पहले कृपया उसे तौलकर पूरा करें।",
        feedbackCapacityFullUnweighed: "स्वीकार नहीं कर सकते: वाहन पहले से {currentLoad} {kgUnit} / {max} {kgUnit} क्षमता पर है।",
        feedbackAcceptedUnweighed: "पिकअप स्वीकार किया गया! वज़न पिकअप पर मापा जाएगा (दूसरा बिना तौला अनुरोध लेने से पहले इसे पूरा करें)।",
        pooledUnweighedLimitError: "एक समय में केवल एक बिना तौला पिकअप की अनुमति है (सक्रिय पिकअप और चुने गए ट्रिप स्टॉप सहित)।",
        unweighedActiveLoadNote: "+ बिना तौला पिकअप",
        completeCapacityExceededError: "पूर्ण नहीं कर सकते: वास्तविक वज़न से सक्रिय ट्रिप भार {projected} {kgUnit} हो जाता है, जो {max} {kgUnit} वाहन क्षमता से अधिक है।",
        demoEntryTag: "प्रतियोगिता सैंडबॉक्स",
        demoEntryBtn: "🏆 प्रतियोगिता डेमो मोड खोलें",
        demoPreviewTitle: "प्रतियोगिता डेमो मोड सक्रिय",
        demoPreviewDesc: "अस्थायी सेशन स्टोरेज में 3 नमूना अनुरोधों के साथ ग्राहक और कलेक्टर प्रवाह आज़माएँ। सामान्य OTP और सहेजे गए रिकॉर्ड सुरक्षित रहेंगे।",
        demoOtpSkipBtn: "OTP छोड़कर डेमो डैशबोर्ड खोलें →",
        demoExitPreviewBtn: "सामान्य OTP लॉगिन पर लौटें",
        demoBannerTag: "प्रतियोगिता डेमो मोड",
        demoBannerNotice: "नमूना डेटा के साथ अलग अस्थायी सेशन सैंडबॉक्स। आपके सहेजे गए रिकॉर्ड अपरिवर्तित हैं।",
        demoSwitchToCollectorBtn: "डेमो कलेक्टर पर जाएँ",
        demoSwitchToCustomerBtn: "डेमो ग्राहक पर जाएँ",
        demoResetBtn: "डेमो डेटा रीसेट करें",
        demoExitBtn: "डेमो मोड से बाहर निकलें",
        demoSampleBadge: "नमूना",
        demoGoOnlinePrompt: "डेमो तैयार है — 3 नज़दीकी नमूना पिकअप अनुरोध देखने के लिए ऊपर 'ऑनलाइन हों' पर क्लिक करें।",
        demoSampleBaseLabel: "डेमो सर्विस बेस",
        demoSampleLoc1: "नमूना पिकअप स्थान 1",
        demoSampleLandmark1: "नमूना लैंडमार्क A",
        demoSampleLoc2: "नमूना पिकअप स्थान 2",
        demoSampleLandmark2: "नमूना लैंडमार्क B",
        demoSampleLoc3: "नमूना पिकअप स्थान 3",
        demoSampleLandmark3: "नमूना लैंडमार्क C",
        demoResetSuccessFeedback: "डेमो नमूना डेटा साफ़ रीसेट हो गया (ऑनलाइन होते ही 3 नमूना अनुरोध तैयार हैं)।",
        demoStorageErrorFeedback: "इस ब्राउज़र में अस्थायी डेमो सेशन स्टोरेज शुरू करने में असमर्थ।"
    },

    gu: {
        getStarted: "શરૂ કરો →",
        heroTitle: "તમારા ભંગારને આપો નવું જીવન.",
        heroDescription: "નજીકના ભંગાર કલેક્ટર સાથે જોડાઓ અને સરળતાથી પિકઅપ બુક કરો.",
        journeyTitle: "ભંગારમાંથી વધુ સારા ભવિષ્ય તરફ.",
        customerRole: "હું ગ્રાહક છું",
        collectorRole: "હું કલેક્ટર છું",
        customerTitle: "ScrapConnect માં તમારું સ્વાગત છે!",
        collectorTitle: "કલેક્ટરનું સ્વાગત છે!",
        schedulePickup: "ભંગાર પિકઅપ બુક કરો",
        selectMaterial: "ભંગારનો પ્રકાર પસંદ કરો",
        weightLabel: "અંદાજિત વજન (કિલો)",
        locationLabel: "પિકઅપનું સ્થળ",
        landmarkLabel: "નજીકનું સ્થળ",
        submitRequest: "પિકઅપ વિનંતી મોકલો →",
        scrapPrices: "આજના અંદાજિત ભંગારના ભાવ",
        availability: "મારી ઉપલબ્ધતા",
        goOnline: "ઓનલાઇન થાઓ",
        goOffline: "ઓફલાઇન થાઓ",
        nearbyRequests: "નજીકની વિનંતીઓ",
        noRequests: "હજુ કોઈ પિકઅપ વિનંતી નથી",
        backHome: "← હોમ પર પાછા જાઓ",
        success: "તમારી પિકઅપ વિનંતી સફળતાપૂર્વક મોકલાઈ!",
        error: "કૃપા કરીને બધી માહિતી યોગ્ય રીતે ભરો.",
        payoutPreviewLabel: "અંદાજિત રકમ",
        payoutPrompt: "અંદાજ જોવા માટે પ્રકાર પસંદ કરો અને વજન દાખલ કરો.",
        payoutDisclaimer: "આ માત્ર અંદાજિત રકમ છે. અંતિમ રકમ વાસ્તવિક વજન અને ગુણવત્તા પર આધાર રાખે છે.",
        payoutCapacityNote: "નોંધ: આ એક ટ્રિપની 40 કિલો ક્ષમતા કરતા વધુ છે.",
        duplicateError: "આ પિકઅપ વિનંતી પહેલેથી બાકી છે.",
        cancelSuccess: "પિકઅપ વિનંતી રદ કરવામાં આવી.",
        yourRequests: "મારી પિકઅપ વિનંતીઓ",
        customerNoRequests: "તમારી મોકલેલી પિકઅપ વિનંતીઓ અને સ્થિતિ અહીં દેખાશે.",
        estimateSubjectNote: "વજન અને ગુણવત્તા પર આધારિત",
        statusHintPending: "નજીકના કલેક્ટરની મંજૂરીની રાહ જોઈ રહ્યા છીએ.",
        statusHintAccepted: "કલેક્ટરે સ્વીકાર્યું — પિકઅપ નિર્ધારિત છે.",
        statusHintCompleted: "પિકઅપ પૂર્ણ થયું.",
        statusHintRejected: "કલેક્ટરે અસ્વીકાર્યું. તમે નવી વિનંતી મોકલી શકો છો.",
        statusHintCancelled: "તમારા દ્વારા રદ કરાયેલ.",
        selectMaterialsLabel: "ભંગારના પ્રકાર અને અંદાજિત વજન",
        chooseMaterial: "સામગ્રી પસંદ કરો",
        addMaterialBtn: "+ બીજી સામગ્રી ઉમેરો",
        totalWeightLabel: "કુલ વજન",
        mixedScrapLabel: "મિશ્ર ભંગાર",
        selectForPool: "ટ્રિપ માટે પસંદ કરો",
        acceptPooledBtn: "પ્લાન્ડ ટ્રિપ બનાવો",
        clearSelectionBtn: "સાફ કરો",
        pooledBatchNote: "પ્લાન્ડ ટ્રિપ બનાવવાથી પસંદ કરેલી વિનંતીઓ સ્ટોપ ક્રમમાં એકસાથે સ્વીકૃત થશે (રૂટ મેપિંગ/ETA બાકી).",
        plannedTripsTag: "પ્લાન્ડ ટ્રિપ્સ",
        plannedTripsTitle: "મારી પ્લાન્ડ પિકઅપ ટ્રિપ્સ",
        noPlannedTrips: "હજુ કોઈ પ્લાન્ડ ટ્રિપ નથી. ટ્રિપ બનાવવા નીચેની બાકી વિનંતીઓ પસંદ કરો.",
        startPickupBtn: "આ પિકઅપ શરૂ કરો",
        releaseBtn: "બાકીમાં પાછું મોકલો",
        etaPendingNote: "ETA: રૂટ મેપિંગ બાકી",
        pickupStartedLabel: "પિકઅપ શરૂ થઈ ગયું છે",
        cutoffBlockedMsg: "આ પિકઅપ પહેલેથી શરૂ થઈ ગયું છે અને હવે રદ કરી શકાતું નથી.",
        cancelAcceptedHint: "પિકઅપ શરૂ થાય ત્યાં સુધી તમે રદ કરી શકો છો.",
        moveUpLabel: "ઉપર ખસેડો",
        moveDownLabel: "નીચે ખસેડો",
        pickupCoordsLabel: "પિકઅપ GPS સ્થાન (1 કિમી ત્રિજ્યા મેચિંગ માટે)",
        useGpsBtn: "📍 વર્તમાન સ્થાન વાપરો (GPS)",
        invalidCoordsError: "કૃપા કરીને મોકલતા પહેલા 'વર્તમાન સ્થાન વાપરો (GPS)' પર ટેપ કરો જેથી 1 કિમીની અંદર નજીકના કલેક્ટર તમારી વિનંતી જોઈ શકે.",
        gpsLocating: "તમારું વર્તમાન GPS સ્થાન મેળવી રહ્યું છે...",
        gpsSuccess: "વર્તમાન GPS સ્થાન મેળવાયું.",
        gpsDenied: "સ્થાન પરવાનગી નકારાઈ છે. કૃપા કરીને બ્રાઉઝરમાં સ્થાન પરવાનગી ચાલુ કરો અને 'વર્તમાન સ્થાન વાપરો (GPS)' પર ટેપ કરો.",
        gpsUnavailable: "તમારું વર્તમાન GPS સ્થાન મેળવી શકાયું નહીં. કૃપા કરીને ઉપકરણની સ્થાન સેટિંગ્સ તપાસી ફરી પ્રયાસ કરો.",
        gpsUnsupported: "આ બ્રાઉઝરમાં GPS સ્થાન સપોર્ટેડ નથી. 1 કિમી મેચિંગ માટે બ્રાઉઝર સ્થાન ઍક્સેસ જરૂરી છે.",
        serviceBaseTitle: "સર્વિસ-બેઝ સ્થાન",
        serviceBaseSubtitle: "1 કિમી ત્રિજ્યામાં ગ્રાહક વિનંતીઓ જોવા માટે નિશ્ચિત બેઝ સ્થાન સેટ કરો.",
        baseLabelInput: "બેઝ વિસ્તાર / સ્થાનનું નામ",
        saveBaseBtn: "બેઝ સ્થાન સાચવો",
        editBaseBtn: "બેઝ સ્થાન બદલો",
        cancelBaseEditBtn: "રદ કરો",
        baseNotSetShort: "સેટ નથી",
        radiusMatchingNote: "1 કિમી હેવરસાઇન ત્રિજ્યા મેચિંગ",
        baseRequiredMessage: "મારું સર્વિસ-બેઝ સ્થાન પસંદ કરો",
        baseSavedMessage: "સર્વિસ-બેઝ સ્થાન સાચવાયું. 1 કિમીની અંદર નજીકની વિનંતીઓ દેખાડે છે.",
        baseInvalidMessage: "કૃપા કરીને બેઝ સ્થાનનું નામ દાખલ કરો અને પહેલા 'વર્તમાન સ્થાન વાપરો (GPS)' પર ટેપ કરો.",
        kmAwayLabel: "કિમી દૂર",
        noNearbyWithinRadius: "તમારા સાચવેલા સર્વિસ-બેઝ સ્થાનના 1 કિમીમાં કોઈ પિકઅપ વિનંતી નથી.",
        heroTitleLead: "તમારા ભંગારને આપો",
        heroTitleAccent: "નવું જીવન.",
        tag: "♻ સ્માર્ટ રિસાયક્લિંગ પ્લેટફોર્મ",
        heroNote: "🌱 સરળ. સ્માર્ટ. ટકાઉ.",
        pageTitle: "ScrapConnect | સ્માર્ટ ભંગાર સંગ્રહ",
        footerText: "© 2026 ScrapConnect | રિસાયક્લિંગને સરળ બનાવતા 🌱",
        heroCardTag: "સ્માર્ટ પિકઅપ",
        heroCardTitle: "પિકઅપ થયું સરળ",
        heroCardLive: "● લાઇવ",
        heroCardPickupTag: "તમારું પિકઅપ",
        heroCardScrapDesc: "મિશ્ર રિસાયકલ ભંગાર",
        heroCardWeight: "15 કિલો",
        heroCardCollector: "નજીકનો કલેક્ટર",
        heroCardReady: "પિકઅપ માટે તૈયાર",
        heroCardFooter: "સ્વચ્છ વિસ્તારની શરૂઆત અહીંથી થાય છે.",
        ourProcess: "અમારી પ્રક્રિયા",
        journeyDescription: "જવાબદાર રિસાયક્લિંગ તરફની એક સરળ યાત્રા.",
        doorstep: "તમારા ઘરઆંગણે",
        doorstepText: "તમારી ભંગાર પિકઅપ વિનંતી સબમિટ કરો.",
        nearbyCollector: "નજીકનો કલેક્ટર",
        collectorText: "સ્થાનિક કલેક્ટર સાથે જોડાઓ.",
        recycling: "રિસાયક્લિંગ",
        recyclingText: "રિસાયકલ થઈ શકે તેવી સામગ્રીને નવું જીવન આપો.",
        whatWeCollect: "અમે શું એકત્રિત કરીએ છીએ",
        materialsTitle: "દરેક સામગ્રીને બીજી તક મળે છે.",
        materialsDescription: "સામાન્ય રિસાયકલ થઈ શકે તેવી સામગ્રી જુઓ.",
        paper: "કાગળ",
        cardboard: "પૂંઠું",
        plastic: "પ્લાસ્ટિક",
        metal: "ધાતુ",
        iron: "લોખંડ",
        otherMetal: "અન્ય ધાતુ",
        whyUs: "ScrapConnect શા માટે?",
        whyTitle: "લોકો માટે બનાવેલ. પ્રકૃતિથી પ્રેરિત.",
        nearbyMatching: "નજીકની મેચિંગ",
        nearbyMatchingText: "ઉપલબ્ધ સ્થાનિક કલેક્ટર્સ સાથે ગ્રાહકોને જોડે છે.",
        flexiblePickups: "લવચીક પિકઅપ",
        flexiblePickupsText: "વ્યક્તિગત પિકઅપ અથવા યોગ્ય પ્લાન્ડ ટ્રિપ્સ પસંદ કરો.",
        multipleLanguages: "અનેક ભાષાઓ",
        multipleLanguagesText: "વધુ ભારતીય વપરાશકર્તાઓ માટે પ્લેટફોર્મ સુલભ બનાવે છે.",
        lowData: "ઓછો ડેટા વપરાશ",
        lowDataText: "બિનજરૂરી ઇન્ટરનેટ વપરાશ ઘટાડવા માટે રચાયેલ.",
        customerPanel: "ગ્રાહક પેનલ",
        customerWelcome: "તમારા રિસાયકલ થઈ શકે તેવા કચરાને મૂલ્યવાન બનાવો.",
        requestDescription: "તમે શું રિસાયકલ કરવા માંગો છો તે અમને જણાવો.",
        samplePrices: "પ્રતિ કિલો ઉદાહરણરૂપ ડેમો ભાવ.",
        priceNote: "આ માત્ર દર્શાવવા માટેના નમૂના ભાવ છે. અંતિમ ભાવ સામગ્રીની ગુણવત્તા અને વજન પર આધાર રાખે છે.",
        requestTrackerTag: "વિનંતી ટ્રેકર",
        collectorPanel: "કલેક્ટર પેનલ",
        collectorWelcome: "નજીકની ભંગાર પિકઅપ તકો શોધો.",
        availabilityDescription: "તમે ક્યારે ઉપલબ્ધ છો તે નજીકના ગ્રાહકોને જણાવો.",
        vehicleCapacity: "વાહન ક્ષમતા",
        pickupRequests: "પિકઅપ વિનંતીઓ",
        pickupOpportunities: "પિકઅપ તકો",
        newRequests: "નવી નજીકની વિનંતીઓ અહીં દેખાશે.",
        materialSelectAria: "ભંગારની સામગ્રી",
        weightPlaceholder: "વજન (કિલો)",
        weightAria: "અંદાજિત વજન (કિલો)",
        removeMaterialTitle: "સામગ્રી દૂર કરો",
        locationPlaceholder: "તમારો વિસ્તાર અથવા મોહલ્લો દાખલ કરો",
        landmarkPlaceholder: "નજીકનું કોઈ જાણીતું સ્થળ દાખલ કરો",
        baseLabelPlaceholder: "દા.ત. અડાજણ ડેપો",
        kgUnit: "કિલો",
        estPrefix: "અંદાજ",
        statusPending: "બાકી",
        statusAccepted: "સ્વીકૃત",
        statusRejected: "નામંજૂર",
        statusCompleted: "પૂર્ણ",
        statusCancelled: "રદ",
        tripStatusPlanned: "પ્લાન્ડ",
        tripStatusInProgress: "ચાલુ છે",
        tripStatusCompleted: "પૂર્ણ",
        acceptBtn: "સ્વીકારો",
        rejectBtn: "નામંજૂર કરો",
        completeBtn: "પૂર્ણ થયું માર્ક કરો",
        cancelBtn: "રદ કરો",
        nearLabel: "નજીક",
        requestedAtLabel: "વિનંતી સમય",
        justNowLabel: "હમણાં જ",
        tripPrefix: "ટ્રિપ",
        stopLabel: "સ્ટોપ",
        ofLabel: "માંથી",
        stopsUnit: "સ્ટોપ",
        activeLoadLabel: "સક્રિય ભાર",
        totalLabel: "કુલ",
        availableCountLabel: "ઉપલબ્ધ",
        loadedCountLabel: "લોડ થયેલ",
        selectedCountLabel: "પસંદ કરેલ",
        projectedLoadLabel: "અંદાજિત ભાર",
        projectedCapacityError: "અંદાજિત ભાર ({projected} {kgUnit}) {max} {kgUnit} વાહન ક્ષમતા કરતાં વધુ છે.",
        feedbackOnlineFirstAccept: "પિકઅપ વિનંતીઓ સ્વીકારતા પહેલા કૃપા કરીને ઓનલાઇન થાઓ.",
        feedbackOutsideRadius: "સ્વીકારી શકાતું નથી: વિનંતી તમારા 1 કિમી સેવા વિસ્તારની બહાર છે.",
        feedbackCapacityExceededSingle: "સ્વીકારી શકાતું નથી: {reqWeight} {kgUnit} વજન {max} {kgUnit} વાહન ક્ષમતા કરતાં વધુ છે (હાલમાં {currentLoad} {kgUnit} લોડ છે).",
        feedbackAcceptedSingle: "પિકઅપ સ્વીકારાયું ({nextLoad} {kgUnit} / {max} {kgUnit} લોડ થયેલ).",
        feedbackOnlineFirstTrip: "પ્લાન્ડ ટ્રિપ બનાવતા પહેલા કૃપા કરીને ઓનલાઇન થાઓ.",
        feedbackTripCancelledUnavailable: "ટ્રિપ બનાવવી રદ થઈ: પસંદ કરેલી એક કે વધુ વિનંતીઓ હવે 1 કિમીની અંદર બાકી નથી. કોઈ વિનંતી સ્વીકારાઈ નથી.",
        feedbackTripCancelledCapacity: "ટ્રિપ બનાવવી રદ થઈ: {batchWeight} {kgUnit} વજન {max} {kgUnit} વાહન ક્ષમતા કરતાં વધુ છે (હાલમાં {currentLoad} {kgUnit} લોડ છે). કોઈ વિનંતી સ્વીકારાઈ નથી.",
        feedbackTripCreated: "{tripLabel} બનાવાઈ — {count} {stopsUnit}, {batchWeight} {kgUnit} ({nextLoad} {kgUnit} / {max} {kgUnit} લોડ થયેલ).",
        feedbackPickupStarted: "આ ગ્રાહક માટે પિકઅપ શરૂ થઈ ગયું છે. આ સ્ટોપ માટે રદ કરવાની સુવિધા હવે બંધ છે.",
        feedbackReleasedToPending: "અપૂર્ણ વિનંતી ફરીથી બાકીમાં મોકલવામાં આવી.",
        feedbackTripOrderUpdated: "ટ્રિપ સ્ટોપ ક્રમ અપડેટ કરાયો.",
        feedbackRequestRejected: "પિકઅપ વિનંતી નામંજૂર કરાઈ.",
        feedbackRequestCompleted: "પિકઅપ પૂર્ણ માર્ક થયું. વાહન ક્ષમતા અપડેટ કરાઈ.",
        feedbackCollectorOnline: "તમે હવે ઓનલાઇન છો અને પિકઅપ સ્વીકારવા માટે તૈયાર છો.",
        feedbackCollectorOffline: "તમે હવે ઓફલાઇન છો.",
        kmUnit: "કિમી",
        serviceBaseUnavailableError: "સ્થાન ચકાસણી જરૂરી છે: કલેક્ટરનું સર્વિસ-બેઝ GPS સ્થાન હજુ સુધી સાચવેલું ન હોવાથી તમારી 1 કિમી પાત્રતા ચકાસી શકાઈ નથી.",
        outOfRadiusError: "પિકઅપ વિનંતી રોકી દેવાઈ: તમારું GPS સ્થાન {distance} {kmUnit} દૂર છે, જે અમારા {maxRadius} {kmUnit} સેવા વિસ્તારની બહાર છે.",
        feedbackLocationVerificationRequired: "સ્થાન ચકાસણી જરૂરી છે: કૃપા કરીને પહેલા તમારું સર્વિસ-બેઝ GPS સ્થાન સાચવો.",
        feedbackRequestCoordsMissing: "સ્વીકારી શકાતું નથી: 1 કિમી ચકાસણી માટે આ વિનંતીમાં માન્ય ગ્રાહક GPS કોઓર્ડિનેટ્સ નથી.",
        earningsTag: "કમાણીનો સારાંશ",
        earningsSummaryTitle: "ચકાસાયેલ કમાણી અને સંગ્રહ",
        totalEarningsLabel: "કુલ કમાણી",
        totalEarningsHint: "ચકાસાયેલ ચૂકવેલ + બાકી",
        paidAmountLabel: "ચૂકવેલ રકમ",
        pendingAmountLabel: "બાકી રકમ",
        todaysEarningsLabel: "આજની કમાણી",
        totalScrapCollectedLabel: "કુલ એકત્રિત ભંગાર",
        completedPickupsCountLabel: "પૂર્ણ પિકઅપ",
        collectionHistoryTag: "સંગ્રહ ઇતિહાસ",
        collectionHistoryTitle: "પૂર્ણ પિકઅપ અને ચૂકવણી",
        historyFilterLabel: "ફિલ્ટર",
        historyFilterAll: "બધા પૂર્ણ",
        paymentPaid: "ચૂકવેલ",
        paymentPending: "બાકી",
        historyFilterLegacy: "જૂના અંદાજો",
        completeModalTag: "ચકાસાયેલ સંગ્રહ",
        completeModalTitle: "પિકઅપ પૂર્ણ કરો અને વાસ્તવિક વજન દાખલ કરો",
        closeBtnTitle: "બંધ કરો",
        actualTotalWeightLabel: "વાસ્તવિક કુલ વજન",
        calculatedFinalLabel: "ગણતરી કરેલ રકમ",
        finalAmountInputLabel: "અંતિમ રકમ (₹) — ગુણવત્તા મુજબ ફેરફાર કરી શકો છો",
        finalAmountPlaceholder: "અંતિમ રકમ (₹)",
        paymentStatusLabel: "ચૂકવણીની સ્થિતિ",
        choosePaymentStatus: "ચૂકવણીની સ્થિતિ પસંદ કરો",
        confirmCompleteBtn: "ખાતરી કરો અને પિકઅપ સાચવો",
        earningsLegacyCountNote: "+{count} જૂના અંદાજો કમાણીમાં ગણવામાં આવ્યા નથી",
        noCollectionHistory: "આ ફિલ્ટર મુજબ હજુ કોઈ પૂર્ણ પિકઅપ નથી.",
        historicalEstimateBadge: "જૂનો અંદાજ (અચકાસાયેલ)",
        historicalEstimateNote: "વજન/રકમ ચકાસણી પહેલાનો અંદાજ — કમાણીમાં ગણાતો નથી.",
        actualWeightLabel: "વાસ્તવિક વજન",
        estimatedWeightShortLabel: "અંદાજિત વજન",
        finalAmountBadgeLabel: "અંતિમ",
        completedAtLabel: "પૂર્ણ થયું",
        markPaidBtn: "ચૂકવેલ તરીકે માર્ક કરો",
        completeModalEstPrefix: "અંદાજ",
        customerEstLabel: "ગ્રાહક અંદાજ",
        completeWeightInvalidError: "કૃપા કરીને દરેક સામગ્રી માટે માન્ય હકારાત્મક વાસ્તવિક વજન દાખલ કરો.",
        completeFinalAmountInvalidError: "કૃપા કરીને માન્ય અંતિમ રકમ (0 કે તેથી વધુ) દાખલ કરો.",
        completePaymentStatusError: "પૂર્ણ કરવાની ખાતરી કરતા પહેલા કૃપા કરીને 'ચૂકવેલ' અથવા 'બાકી' પસંદ કરો.",
        feedbackPaymentMarkedPaid: "ચૂકવણીની સ્થિતિ 'ચૂકવેલ' પર અપડેટ કરાઈ.",
        collectorProfileTitle: "કલેક્ટર પ્રોફાઇલ",
        collectorProfileDesc: "આ બ્રાઉઝરમાં સિમ્યુલેટેડ કલેક્ટર ખાતાઓ વચ્ચે સ્વિચ કરો અથવા નવી પ્રોફાઇલ બનાવો.",
        collectorProfileLabel: "સક્રિય કલેક્ટર",
        addCollectorBtn: "+ કલેક્ટર ઉમેરો",
        newCollectorPlaceholder: "કલેક્ટરનું નામ દાખલ કરો (દા.ત., રમેશ)",
        saveCollectorBtn: "પ્રોફાઇલ સાચવો",
        cancelAddCollectorBtn: "રદ કરો",
        collectorProfileAdded: "નવી કલેક્ટર પ્રોફાઇલ બનાવવામાં આવી અને પસંદ કરાઈ.",
        collectorProfileNameRequired: "કૃપા કરીને કલેક્ટરનું નામ દાખલ કરો.",
        collectorProfileDuplicate: "આ નામની કલેક્ટર પ્રોફાઇલ પહેલેથી જ અસ્તિત્વમાં છે.",
        collectorOnlineShort: "ઓનલાઇન",
        collectorOfflineShort: "ઓફલાઇન",
        assignedToOtherError: "આ પિકઅપ વિનંતી પહેલેથી જ અન્ય કલેક્ટર દ્વારા સ્વીકારવામાં આવી છે.",
        feedbackAssignedOther: "આ પિકઅપ અન્ય કલેક્ટર પ્રોફાઇલનું છે.",
        feedbackAlreadyRejected: "સ્વીકારી શકાતું નથી: તમે આ પિકઅપ વિનંતી પહેલેથી જ નકારી દીધી છે.",
        statusUnmatched: "મેળ બાકી",
        unmatchedSavedNoBase: "વિનંતી આ ઉપકરણ પર સાચવવામાં આવી છે, પરંતુ હજી સુધી કોઈ કલેક્ટરનું સેવા સ્થાન સાચવેલું નથી ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). નજીકનો કલેક્ટર તૈયાર થશે ત્યારે તે મેળ ખાશે.",
        unmatchedSavedNoOnline: "વિનંતી આ ઉપકરણ પર સાચવવામાં આવી છે, પરંતુ હાલમાં કોઈ કલેક્ટર ઓનલાઇન નથી ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). નજીકમાં કોઈ ઓનલાઇન થશે ત્યારે આ દેખાશે.",
        unmatchedSavedNoEligible: "વિનંતી આ ઉપકરણ પર સાચવવામાં આવી છે, પરંતુ હાલમાં {maxRadius} {kmUnit} ની અંદર પૂરતી ક્ષમતા સાથે કોઈ નજીકનો કલેક્ટર ઉપલબ્ધ નથી ({totalWeight} {kgUnit} • {estPrefix} ₹{est}).",
        statusHintUnmatchedNoBase: "આ ઉપકરણ પર સાચવેલ. નજીકનો કલેક્ટર પોતાનું સેવા સ્થાન સેટ કરે તેની રાહ જોઈ રહ્યું છે.",
        statusHintUnmatchedNoOnline: "આ ઉપકરણ પર સાચવેલ. કલેક્ટર્સ છે, પરંતુ હાલમાં કોઈ ઓનલાઇન નથી.",
        statusHintUnmatchedNoEligible: "આ ઉપકરણ પર સાચવેલ. 1 કિમીની અંદરના કોઈ પણ ઓનલાઇન કલેક્ટર પાસે હાલમાં પૂરતી જગ્યા (40 કિગ્રા મર્યાદા) નથી.",
        addressConfirmLabel: "હું પુષ્ટિ કરું છું કે દાખલ કરેલ વિસ્તાર અને લેન્ડમાર્ક કેપ્ચર કરેલ GPS સ્થાન સાથે સુસંગત છે.",
        addressConfirmNote: "માત્ર ગ્રાહકની પુષ્ટિ — દાખલ કરેલ લખાણની નકશાના સરનામા સાથે આપોઆપ ચકાસણી થતી નથી.",
        addressConfirmRequiredError: "સબમિટ કરતા પહેલા કૃપા કરીને પુષ્ટિ કરો કે દાખલ કરેલ વિસ્તાર અને લેન્ડમાર્ક તમારા કેપ્ચર કરેલ GPS સ્થાન સાથે મેળ ખાય છે.",
        addressHiddenPlaceholder: "તમે આ પિકઅપ સ્વીકારો ત્યાં સુધી પૂરું સરનામું અને લેન્ડમાર્ક છુપાયેલું રહેશે",
        statusHintPendingAllDeclined: "નજીકના ઉપલબ્ધ કલેક્ટર્સે હાલ પૂરતી આ વિનંતી નકારી છે. જો બીજો કોઈ નજીકનો કલેક્ટર ઉપલબ્ધ થાય તો તે માટે આ વિનંતી સાચવેલી અને ખુલ્લી રહેશે, અથવા તમે તેને રદ કરી શકો છો.",
        assignedCollectorLabel: "સોંપાયેલ કલેક્ટર",
        loginCardTag: "ડેમો લૉગિન",
        loginCardTitle: "ફોન નંબરથી સાઇન ઇન કરો",
        loginDemoNotice: "ફક્ત ફ્રન્ટએન્ડ ડેમો — OTP આ સ્ક્રીન પર સિમ્યુલેટ થાય છે. કોઈ વાસ્તવિક SMS કે સર્વર ચકાસણી નથી.",
        loginRoleLabel: "ભૂમિકા પસંદ કરો",
        loginPhoneLabel: "મોબાઇલ નંબર (10 અંક)",
        loginPhonePlaceholder: "10 અંકનો મોબાઇલ નંબર દાખલ કરો",
        sendOtpBtn: "ડેમો OTP મોકલો →",
        demoOtpBannerLabel: "ડેમો OTP (સિમ્યુલેટેડ — કોઈ SMS મોકલાયો નથી):",
        otpInputLabel: "6 અંકનો ડેમો OTP દાખલ કરો",
        otpInputPlaceholder: "6 અંકનો OTP દાખલ કરો",
        verifyOtpBtn: "ચકાસો અને આગળ વધો →",
        resendOtpBtn: "ડેમો OTP ફરી મોકલો",
        changePhoneRoleBtn: "નંબર / ભૂમિકા બદલો",
        logoutBtn: "લૉગઆઉટ",
        signedInCustomerLabel: "ગ્રાહક",
        signedInCollectorLabel: "કલેક્ટર",
        authInvalidPhoneError: "કૃપા કરીને માન્ય 10 અંકનો મોબાઇલ નંબર દાખલ કરો.",
        authOtpSentInfo: "નીચે ડેમો OTP બતાવ્યો છે. ડેશબોર્ડ ખોલવા માટે તે દાખલ કરો.",
        authOtpRequiredError: "કૃપા કરીને ઉપર બતાવેલ 6 અંકનો ડેમો OTP દાખલ કરો.",
        authOtpInvalidError: "ખોટો ડેમો OTP. ઉપર બતાવેલ કોડ તપાસો અથવા ફરી મોકલો.",
        authOtpExpiredError: "OTP સમયસીમા સમાપ્ત થઈ ગઈ છે. કૃપા કરીને નવો OTP વિનંતી કરો.",
        authRoleGuardError: "આ ક્રિયા કરવા માટે કૃપા કરીને યોગ્ય ભૂમિકાથી લૉગિન કરો.",
        authOwnershipError: "તમે ફક્ત તમારા સાઇન-ઇન ખાતાની વિનંતીઓ જ બદલી શકો છો.",
        otpCountdownLabel: "OTP સમય બાકી",
        otpExpiredTimerLabel: "સમાપ્ત",
        collectorTabHome: "હોમ",
        collectorTabLive: "ઓનલાઇન જાઓ",
        collectorTabHistory: "ઇતિહાસ",
        collectorHomeCtaTitle: "ભંગાર પિકઅપ માટે તૈયાર છો?",
        collectorHomeCtaDesc: "ખાતરી કરો કે નીચે તમારું સર્વિસ-બેઝ GPS સ્થાન સાચવેલું છે, પછી નજીકની વિનંતીઓ મેળવવા 'ઓનલાઇન જાઓ' ખોલો.",
        collectorOpenLiveBtn: "ઓનલાઇન જાઓ અને પિકઅપ જુઓ →",
        optionalTag: "(વૈકલ્પિક)",
        requiredGpsNote: "1 કિમી મેચિંગ માટે જરૂરી",
        defaultServiceBaseLabel: "GPS સર્વિસ બેઝ",
        baseGpsRequiredMessage: "તમારું સર્વિસ-બેઝ સ્થાન સેટ કરવા કૃપા કરીને પહેલા 'વર્તમાન સ્થાન (GPS) વાપરો' પર ટેપ કરો.",
        collectorStatusOnlineBadge: "ઓનલાઇન • નજીકની વિનંતીઓ મળી રહી છે",
        collectorStatusOfflineBadge: "ઓફલાઇન • ગ્રાહકોને દેખાતા નથી",
        liveSubFilterAll: "બધું સક્રિય",
        liveSubFilterNearby: "નજીકની વિનંતીઓ",
        liveSubFilterTrips: "આયોજિત ટ્રિપ્સ",
        incomingPopupTag: "નવી નજીકની વિનંતી",
        incomingPopupViewBtn: "ઓનલાઇન ટેબમાં જુઓ",
        incomingPopupDismissBtn: "બંધ કરો",
        weightPendingPickupLabel: "વજન બાકી – પિકઅપ સમયે મપાશે",
        selectMaterialsOnlyLabel: "ભંગારની સામગ્રી પસંદ કરો",
        weighingNoticeTitle: "કિંમત અને વજન માહિતી",
        weighedAtPickupBadge: "પિકઅપ પર વજન",
        weighingNoticePrompt: "ઉપર એક કે વધુ ભંગારની સામગ્રી પસંદ કરો. અંતિમ રકમ ગણવા માટે કલેક્ટર પિકઅપ સ્થળે વજન કરશે.",
        weighingNoticeDisclaimer: "અગાઉથી અંદાજિત કુલ રકમ દર્શાવવામાં આવતી નથી. અંતિમ ચુકવણી વાસ્તવિક માપેલા વજન, આજના કિલો દીઠ ભાવ અને ગુણવત્તા પર આધાર રાખે છે.",
        addressLockedHint: "સરનામું અને લેન્ડમાર્ક અનલોક કરવા માટે પહેલા ઉપર તમારું વર્તમાન GPS સ્થાન કેપ્ચર કરો.",
        addressUnlockedHint: "GPS સ્થાન કેપ્ચર થયું — હવે તમે તમારું પિકઅપ સરનામું અને લેન્ડમાર્ક દાખલ કરી શકો છો.",
        retryGpsBtn: "🔄 GPS સ્થાન ફરી પ્રયાસ કરો",
        successUnweighed: "તમારી પિકઅપ વિનંતી સબમિટ થઈ ગઈ છે! કલેક્ટર પિકઅપ સ્થળે ભંગારનું વજન કરશે.",
        unmatchedSavedNoBaseUnweighed: "વિનંતી આ ઉપકરણ પર સાચવાઈ છે, પરંતુ હજી સુધી કોઈ કલેક્ટરનું સેવા સ્થાન સાચવેલું નથી. નજીકમાં મેળ થશે ત્યારે કલેક્ટર પિકઅપ પર વજન કરશે.",
        unmatchedSavedNoOnlineUnweighed: "વિનંતી આ ઉપકરણ પર સાચવાઈ છે, પરંતુ હાલમાં કોઈ કલેક્ટર ઓનલાઇન નથી. નજીકમાં કોઈ ઓનલાઇન થશે ત્યારે તે દેખાશે.",
        unmatchedSavedNoEligibleUnweighed: "વિનંતી આ ઉપકરણ પર સાચવાઈ છે, પરંતુ હાલમાં {maxRadius} {kmUnit} ની અંદર વજન વિનાનું પિકઅપ લેવા કોઈ નજીકનો કલેક્ટર ઉપલબ્ધ નથી.",
        feedbackActiveUnweighedLimit: "સ્વીકારી શકાતું નથી: તમારી પાસે પહેલેથી જ એક સક્રિય વજન વિનાનું પિકઅપ છે. બીજી વજન વિનાની વિનંતી સ્વીકારતા પહેલા કૃપા કરીને તે વજન કરીને પૂર્ણ કરો.",
        feedbackCapacityFullUnweighed: "સ્વીકારી શકાતું નથી: વાહન પહેલેથી {currentLoad} {kgUnit} / {max} {kgUnit} ક્ષમતા પર છે.",
        feedbackAcceptedUnweighed: "પિકઅપ સ્વીકારાયું! વજન પિકઅપ પર મપાશે (બીજી વજન વિનાની વિનંતી લેતા પહેલા આ પૂર્ણ કરો).",
        pooledUnweighedLimitError: "એક સમયે ફક્ત એક જ વજન વિનાના પિકઅપની મંજૂરી છે (સક્રિય પિકઅપ અને પસંદ કરેલા ટ્રિપ સ્ટોપ સહિત).",
        unweighedActiveLoadNote: "+ વજન વિનાનું પિકઅપ",
        completeCapacityExceededError: "પૂર્ણ કરી શકાતું નથી: વાસ્તવિક વજનથી સક્રિય ટ્રિપ ભાર {projected} {kgUnit} થાય છે, જે {max} {kgUnit} વાહન ક્ષમતા કરતાં વધુ છે.",
        demoEntryTag: "સ્પર્ધા સેન્ડબોક્સ",
        demoEntryBtn: "🏆 કોમ્પિટિશન ડેમો મોડ ખોલો",
        demoPreviewTitle: "કોમ્પિટિશન ડેમો મોડ તૈયાર",
        demoPreviewDesc: "અસ્થાયી સેશન સ્ટોરેજમાં 3 નમૂના વિનંતીઓ સાથે ગ્રાહક અને કલેક્ટર પ્રવાહ અજમાવો. સામાન્ય OTP અને સાચવેલા રેકોર્ડ અકબંધ રહેશે.",
        demoOtpSkipBtn: "OTP વિના ડેમો ડેશબોર્ડ ખોલો →",
        demoExitPreviewBtn: "સામાન્ય OTP લૉગિન પર પાછા જાઓ",
        demoBannerTag: "કોમ્પિટિશન ડેમો મોડ",
        demoBannerNotice: "નમૂના ડેટા સાથે અલગ સેશન-માત્ર સેન્ડબોક્સ. તમારા સાચવેલા રેકોર્ડ અસુરક્ષિત થતા નથી.",
        demoSwitchToCollectorBtn: "ડેમો કલેક્ટર પર જાઓ",
        demoSwitchToCustomerBtn: "ડેમો ગ્રાહક પર જાઓ",
        demoResetBtn: "ડેમો ડેટા રીસેટ કરો",
        demoExitBtn: "ડેમો મોડ બંધ કરો",
        demoSampleBadge: "નમૂનો",
        demoGoOnlinePrompt: "ડેમો તૈયાર છે — 3 નજીકની નમૂના પિકઅપ વિનંતીઓ જોવા માટે ઉપર 'ઓનલાઇન થાઓ' પર ક્લિક કરો.",
        demoSampleBaseLabel: "ડેમો સર્વિસ બેઝ",
        demoSampleLoc1: "નમૂના પિકઅપ સ્થળ 1",
        demoSampleLandmark1: "નમૂના લેન્ડમાર્ક A",
        demoSampleLoc2: "નમૂના પિકઅપ સ્થળ 2",
        demoSampleLandmark2: "નમૂના લેન્ડમાર્ક B",
        demoSampleLoc3: "નમૂના પિકઅપ સ્થળ 3",
        demoSampleLandmark3: "નમૂના લેન્ડમાર્ક C",
        demoResetSuccessFeedback: "ડેમો નમૂના ડેટા રીસેટ થયો (ઓનલાઇન થતાં જ 3 નમૂના વિનંતીઓ તૈયાર છે).",
        demoStorageErrorFeedback: "આ બ્રાઉઝરમાં અસ્થાયી ડેમો સેશન સ્ટોરેજ શરૂ કરી શકાયું નથી."
    },

    mr: {
        getStarted: "सुरू करा →",
        heroTitle: "तुमच्या भंगाराला द्या नवे जीवन.",
        heroDescription: "जवळच्या भंगार गोळा करणाऱ्यांशी जोडा आणि पिकअप बुक करा.",
        journeyTitle: "भंगारातून चांगल्या उद्याच्या दिशेने.",
        customerRole: "मी ग्राहक आहे",
        collectorRole: "मी कलेक्टर आहे",
        customerTitle: "ScrapConnect मध्ये तुमचे स्वागत आहे!",
        collectorTitle: "कलेक्टरचे स्वागत आहे!",
        schedulePickup: "भंगार पिकअप बुक करा",
        selectMaterial: "भंगाराचा प्रकार निवडा",
        weightLabel: "अंदाजे वजन (किलो)",
        locationLabel: "पिकअपचे ठिकाण",
        landmarkLabel: "जवळची खूण",
        submitRequest: "पिकअप विनंती पाठवा →",
        scrapPrices: "आजचे अंदाजित भंगाराचे दर",
        availability: "माझी उपलब्धता",
        goOnline: "ऑनलाइन व्हा",
        goOffline: "ऑफलाइन व्हा",
        nearbyRequests: "जवळच्या विनंत्या",
        noRequests: "अद्याप कोणतीही पिकअप विनंती नाही",
        backHome: "← मुख्यपृष्ठावर परत जा",
        success: "तुमची पिकअप विनंती यशस्वीरित्या पाठवली!",
        error: "कृपया सर्व माहिती योग्य प्रकारे भरा.",
        payoutPreviewLabel: "अंदाजे रक्कम",
        payoutPrompt: "अंदाज पाहण्यासाठी साहित्य निवडा आणि वजन भरा.",
        payoutDisclaimer: "हा फक्त अंदाजे दर आहे. अंतिम रक्कम प्रत्यक्ष वजन आणि गुणवत्तेवर अवलंबून असेल.",
        payoutCapacityNote: "टीप: हे एका ट्रिपच्या 40 किलो क्षमतेपेक्षा जास्त आहे.",
        duplicateError: "ही पिकअप विनंती आधीपासून प्रलंबित आहे.",
        cancelSuccess: "पिकअप विनंती रद्द केली.",
        yourRequests: "माझ्या पिकअप विनंत्या",
        customerNoRequests: "तुमच्या पाठवलेल्या पिकअप विनंत्या आणि स्थिती येथे दिसेल.",
        estimateSubjectNote: "वजन व गुणवत्तेनुसार",
        statusHintPending: "जवळच्या कलेक्टरच्या स्वीकृतीची प्रतीक्षा आहे.",
        statusHintAccepted: "कलेक्टरने स्वीकारले — पिकअप निश्चित झाले आहे.",
        statusHintCompleted: "पिकअप पूर्ण झाले.",
        statusHintRejected: "कलेक्टरने नाकारले. तुम्ही नवीन विनंती पाठवू शकता.",
        statusHintCancelled: "तुम्ही रद्द केले.",
        selectMaterialsLabel: "भंगाराचे प्रकार आणि अंदाजे वजन",
        chooseMaterial: "साहित्य निवडा",
        addMaterialBtn: "+ आणखी साहित्य जोडा",
        totalWeightLabel: "एकूण वजन",
        mixedScrapLabel: "मिश्र भंगार",
        selectForPool: "ट्रिपसाठी निवडा",
        acceptPooledBtn: "नियोजित ट्रिप तयार करा",
        clearSelectionBtn: "साफ करा",
        pooledBatchNote: "नियोजित ट्रिप तयार केल्याने निवडलेल्या विनंत्या स्टॉप क्रमानुसार एकत्र स्वीकारल्या जातील (रूट मॅपिंग/ETA प्रलंबित).",
        plannedTripsTag: "नियोजित ट्रिप",
        plannedTripsTitle: "माझ्या नियोजित पिकअप ट्रिप",
        noPlannedTrips: "अद्याप कोणतीही नियोजित ट्रिप नाही. ट्रिप तयार करण्यासाठी खाली प्रलंबित विनंत्या निवडा.",
        startPickupBtn: "हा पिकअप सुरू करा",
        releaseBtn: "प्रलंबितमध्ये परत पाठवा",
        etaPendingNote: "ETA: रूट मॅपिंग प्रलंबित",
        pickupStartedLabel: "पिकअप सुरू झाले आहे",
        cutoffBlockedMsg: "हा पिकअप आधीच सुरू झाला आहे आणि आता रद्द करता येणार नाही.",
        cancelAcceptedHint: "पिकअप सुरू होईपर्यंत तुम्ही रद्द करू शकता.",
        moveUpLabel: "वर हलवा",
        moveDownLabel: "खाली हलवा",
        pickupCoordsLabel: "पिकअप GPS स्थान (1 किमी त्रिज्येत जुळणीसाठी)",
        useGpsBtn: "📍 सध्याचे स्थान वापरा (GPS)",
        invalidCoordsError: "कृपया पाठवण्यापूर्वी 'सध्याचे स्थान वापरा (GPS)' वर टॅप करा जेणेकरून 1 किमीच्या आतील जवळचे कलेक्टर तुमची विनंती पाहू शकतील.",
        gpsLocating: "तुमचे सध्याचे GPS स्थान मिळवत आहे...",
        gpsSuccess: "सध्याचे GPS स्थान मिळाले आहे.",
        gpsDenied: "स्थानाची परवानगी नाकारली आहे. कृपया ब्राउझरमध्ये स्थान परवानगी द्या आणि 'सध्याचे स्थान वापरा (GPS)' वर टॅप करा.",
        gpsUnavailable: "सध्याचे GPS स्थान मिळू शकले नाही. कृपया डिव्हाइसच्या लोकेशन सेटिंग्ज तपासा आणि पुन्हा प्रयत्न करा.",
        gpsUnsupported: "या ब्राउझरमध्ये GPS स्थान समर्थित नाही. 1 किमी जुळणीसाठी ब्राउझर लोकेशन प्रवेश आवश्यक आहे.",
        serviceBaseTitle: "सेवा-आधार ठिकाण",
        serviceBaseSubtitle: "1 किमी त्रिज्येतील ग्राहक विनंत्या पाहण्यासाठी स्थिर आधार ठिकाण सेट करा.",
        baseLabelInput: "आधार क्षेत्र / ठिकाणाचे नाव",
        saveBaseBtn: "आधार ठिकाण जतन करा",
        editBaseBtn: "आधार ठिकाण बदला",
        cancelBaseEditBtn: "रद्द करा",
        baseNotSetShort: "सेट नाही",
        radiusMatchingNote: "1 किमी हॅव्हरसाइन त्रिज्या जुळणी",
        baseRequiredMessage: "माझे सेवा-आधार ठिकाण निवडा",
        baseSavedMessage: "सेवा-आधार ठिकाण जतन झाले. 1 किमीच्या आतील जवळच्या विनंत्या दाखवत आहे.",
        baseInvalidMessage: "कृपया आधार ठिकाणाचे नाव प्रविष्ट करा आणि आधी 'सध्याचे स्थान वापरा (GPS)' वर टॅप करा.",
        kmAwayLabel: "किमी दूर",
        noNearbyWithinRadius: "तुमच्या जतन केलेल्या सेवा-आधार ठिकाणापासून 1 किमीच्या आत कोणतीही पिकअप विनंती नाही.",
        heroTitleLead: "तुमच्या भंगाराला द्या",
        heroTitleAccent: "नवे जीवन.",
        tag: "♻ स्मार्ट रिसायक्लिंग प्लॅटफॉर्म",
        heroNote: "🌱 सोपे. स्मार्ट. शाश्वत.",
        pageTitle: "ScrapConnect | स्मार्ट भंगार संकलन",
        footerText: "© 2026 ScrapConnect | रिसायक्लिंग सोपे करत आहोत 🌱",
        heroCardTag: "स्मार्ट पिकअप",
        heroCardTitle: "पिकअप झाले सोपे",
        heroCardLive: "● लाइव्ह",
        heroCardPickupTag: "तुमचे पिकअप",
        heroCardScrapDesc: "मिश्र पुनर्वापरयोग्य भंगार",
        heroCardWeight: "15 किलो",
        heroCardCollector: "जवळचे कलेक्टर",
        heroCardReady: "पिकअपसाठी तयार",
        heroCardFooter: "स्वच्छ परिसर इथूनच सुरू होतो.",
        ourProcess: "आमची प्रक्रिया",
        journeyDescription: "जबाबदार रिसायक्लिंगच्या दिशेने एक सोपा प्रवास.",
        doorstep: "तुमचे दार",
        doorstepText: "तुमची भंगार पिकअप विनंती सबमिट करा.",
        nearbyCollector: "जवळचे कलेक्टर",
        collectorText: "स्थानिक कलेक्टरशी संपर्क साधा.",
        recycling: "रिसायक्लिंग",
        recyclingText: "पुनर्वापरयोग्य साहित्याला नवे जीवन द्या.",
        whatWeCollect: "आम्ही काय गोळा करतो",
        materialsTitle: "प्रत्येक वस्तूला दुसरी संधी मिळते.",
        materialsDescription: "सामान्य पुनर्वापरयोग्य साहित्य पहा.",
        paper: "कागद",
        cardboard: "पुठ्ठा",
        plastic: "प्लास्टिक",
        metal: "धातू",
        iron: "लोखंड",
        otherMetal: "इतर धातू",
        whyUs: "ScrapConnect का?",
        whyTitle: "लोकांसाठी तयार. निसर्गापासून प्रेरित.",
        nearbyMatching: "जवळची जुळणी",
        nearbyMatchingText: "उपलब्ध स्थानिक कलेक्टरशी ग्राहकांना जोडते.",
        flexiblePickups: "लवचिक पिकअप",
        flexiblePickupsText: "वैयक्तिक पिकअप किंवा योग्य नियोजित ट्रिप निवडा.",
        multipleLanguages: "अनेक भाषा",
        multipleLanguagesText: "अधिक भारतीय वापरकर्त्यांसाठी प्लॅटफॉर्म सुलभ करते.",
        lowData: "कमी डेटा वापर",
        lowDataText: "अनावश्यक इंटरनेट वापर कमी करण्यासाठी तयार केलेले.",
        customerPanel: "ग्राहक पॅनेल",
        customerWelcome: "तुमच्या पुनर्वापरयोग्य कचऱ्याचे मौल्यवान गोष्टीमध्ये रूपांतर करा.",
        requestDescription: "तुम्हाला काय रिसायकल करायचे आहे ते आम्हाला सांगा.",
        samplePrices: "प्रति किलो अंदाजे नमुना दर.",
        priceNote: "हे प्रदर्शनासाठी नमुना दर आहेत. अंतिम दर साहित्याच्या गुणवत्तेवर आणि वजनावर अवलंबून असतील.",
        requestTrackerTag: "विनंती ट्रॅकर",
        collectorPanel: "कलेक्टर पॅनेल",
        collectorWelcome: "जवळच्या भंगार पिकअप संधी शोधा.",
        availabilityDescription: "तुम्ही कधी उपलब्ध आहात हे जवळच्या ग्राहकांना कळवा.",
        vehicleCapacity: "वाहन क्षमता",
        pickupRequests: "पिकअप विनंत्या",
        pickupOpportunities: "पिकअप संधी",
        newRequests: "जवळच्या नवीन विनंत्या येथे दिसतील.",
        materialSelectAria: "भंगाराचा प्रकार",
        weightPlaceholder: "वजन (किलो)",
        weightAria: "अंदाजे वजन (किलो)",
        removeMaterialTitle: "साहित्य काढून टाका",
        locationPlaceholder: "तुमचा परिसर किंवा विभाग प्रविष्ट करा",
        landmarkPlaceholder: "जवळची खूण प्रविष्ट करा",
        baseLabelPlaceholder: "उदा. अडाजन डेपो",
        kgUnit: "किलो",
        estPrefix: "अंदाजे",
        statusPending: "प्रलंबित",
        statusAccepted: "स्वीकारले",
        statusRejected: "नाकारले",
        statusCompleted: "पूर्ण",
        statusCancelled: "रद्द",
        tripStatusPlanned: "नियोजित",
        tripStatusInProgress: "सुरू आहे",
        tripStatusCompleted: "पूर्ण",
        acceptBtn: "स्वीकारा",
        rejectBtn: "नाकारा",
        completeBtn: "पूर्ण झाले म्हणून चिन्हांकित करा",
        cancelBtn: "रद्द करा",
        nearLabel: "जवळ",
        requestedAtLabel: "विनंतीची वेळ",
        justNowLabel: "आत्ताच",
        tripPrefix: "ट्रिप",
        stopLabel: "स्टॉप",
        ofLabel: "पैकी",
        stopsUnit: "स्टॉप",
        activeLoadLabel: "सक्रिय वजन",
        totalLabel: "एकूण",
        availableCountLabel: "उपलब्ध",
        loadedCountLabel: "लोड आहे",
        selectedCountLabel: "निवडले",
        projectedLoadLabel: "अंदाजित वजन",
        projectedCapacityError: "अंदाजित वजन ({projected} {kgUnit}) {max} {kgUnit} वाहन क्षमतेपेक्षा जास्त आहे.",
        feedbackOnlineFirstAccept: "पिकअप विनंत्या स्वीकारण्यापूर्वी कृपया ऑनलाइन व्हा.",
        feedbackOutsideRadius: "स्वीकारता येत नाही: विनंती तुमच्या 1 किमी सेवा क्षेत्राबाहेर आहे.",
        feedbackCapacityExceededSingle: "स्वीकारता येत नाही: {reqWeight} {kgUnit} वजन {max} {kgUnit} वाहन क्षमतेपेक्षा जास्त आहे (सध्या {currentLoad} {kgUnit} लोड आहे).",
        feedbackAcceptedSingle: "पिकअप स्वीकारले ({nextLoad} {kgUnit} / {max} {kgUnit} लोड आहे).",
        feedbackOnlineFirstTrip: "नियोजित ट्रिप तयार करण्यापूर्वी कृपया ऑनलाइन व्हा.",
        feedbackTripCancelledUnavailable: "ट्रिप तयार करणे रद्द झाले: निवडलेल्या एक किंवा अधिक विनंत्या आता 1 किमीच्या आत प्रलंबित नाहीत. कोणतीही विनंती स्वीकारली नाही.",
        feedbackTripCancelledCapacity: "ट्रिप तयार करणे रद्द झाले: {batchWeight} {kgUnit} वजन {max} {kgUnit} वाहन क्षमतेपेक्षा जास्त आहे (सध्या {currentLoad} {kgUnit} लोड आहे). कोणतीही विनंती स्वीकारली नाही.",
        feedbackTripCreated: "{tripLabel} तयार झाली — {count} {stopsUnit}, {batchWeight} {kgUnit} ({nextLoad} {kgUnit} / {max} {kgUnit} लोड आहे).",
        feedbackPickupStarted: "या ग्राहकासाठी पिकअप सुरू झाले आहे. या स्टॉपसाठी रद्द करणे आता लॉक केले आहे.",
        feedbackReleasedToPending: "अपूर्ण विनंती पुन्हा प्रलंबित स्थितीत पाठवली आहे.",
        feedbackTripOrderUpdated: "ट्रिप स्टॉप क्रम अद्यतनित केला आहे.",
        feedbackRequestRejected: "पिकअप विनंती नाकारली.",
        feedbackRequestCompleted: "पिकअप पूर्ण झाले म्हणून चिन्हांकित केले. वाहन क्षमता अद्यतनित केली.",
        feedbackCollectorOnline: "तुम्ही आता ऑनलाइन आहात आणि पिकअप स्वीकारण्यास तयार आहात.",
        feedbackCollectorOffline: "तुम्ही आता ऑफलाइन आहात.",
        kmUnit: "किमी",
        serviceBaseUnavailableError: "ठिकाणाची पडताळणी आवश्यक आहे: कलेक्टरचे सेवा-आधार GPS ठिकाण अद्याप जतन केलेले नसल्याने तुमची 1 किमी पात्रता तपासता आली नाही.",
        outOfRadiusError: "पिकअप विनंती थांबवली आहे: तुमचे GPS ठिकाण {distance} {kmUnit} दूर आहे, जे आमच्या {maxRadius} {kmUnit} सेवा क्षेत्राबाहेर आहे.",
        feedbackLocationVerificationRequired: "ठिकाणाची पडताळणी आवश्यक आहे: कृपया प्रथम तुमचे सेवा-आधार GPS ठिकाण जतन करा.",
        feedbackRequestCoordsMissing: "स्वीकारता येत नाही: 1 किमी पडताळणीसाठी या विनंतीकडे वैध ग्राहक GPS निर्देशांक नाहीत.",
        earningsTag: "कमाईचा सारांश",
        earningsSummaryTitle: "पडताळलेली कमाई आणि संकलन",
        totalEarningsLabel: "एकूण कमाई",
        totalEarningsHint: "पडताळलेले दिलेले + प्रलंबित",
        paidAmountLabel: "दिलेली रक्कम",
        pendingAmountLabel: "प्रलंबित रक्कम",
        todaysEarningsLabel: "आजची कमाई",
        totalScrapCollectedLabel: "एकूण गोळा केलेला भंगार",
        completedPickupsCountLabel: "पूर्ण झालेले पिकअप",
        collectionHistoryTag: "संकलन इतिहास",
        collectionHistoryTitle: "पूर्ण झालेले पिकअप आणि देयके",
        historyFilterLabel: "फिल्टर",
        historyFilterAll: "सर्व पूर्ण",
        paymentPaid: "दिलेले",
        paymentPending: "प्रलंबित",
        historyFilterLegacy: "जुने अंदाज",
        completeModalTag: "पडताळलेले संकलन",
        completeModalTitle: "पिकअप पूर्ण करा आणि प्रत्यक्ष वजन भरा",
        closeBtnTitle: "बंद करा",
        actualTotalWeightLabel: "प्रत्यक्ष एकूण वजन",
        calculatedFinalLabel: "मोजलेली रक्कम",
        finalAmountInputLabel: "अंतिम रक्कम (₹) — गुणवत्तेनुसार बदलू शकता",
        finalAmountPlaceholder: "अंतिम रक्कम (₹)",
        paymentStatusLabel: "पेमेंट स्थिती",
        choosePaymentStatus: "पेमेंट स्थिती निवडा",
        confirmCompleteBtn: "पुष्टी करा आणि पिकअप जतन करा",
        earningsLegacyCountNote: "+{count} जुना अंदाज कमाईत मोजलेला नाही",
        noCollectionHistory: "या फिल्टरशी जुळणारे कोणतेही पूर्ण पिकअप अद्याप नाहीत.",
        historicalEstimateBadge: "जुना अंदाज (अपडताळलेला)",
        historicalEstimateNote: "वजन/रक्कम पडताळणीपूर्वीचा अंदाज — कमाईत मोजला जात नाही.",
        actualWeightLabel: "प्रत्यक्ष वजन",
        estimatedWeightShortLabel: "अंदाजे वजन",
        finalAmountBadgeLabel: "अंतिम",
        completedAtLabel: "पूर्ण झाले",
        markPaidBtn: "दिलेले म्हणून चिन्हांकित करा",
        completeModalEstPrefix: "अंदाजे",
        customerEstLabel: "ग्राहक अंदाज",
        completeWeightInvalidError: "कृपया प्रत्येक साहित्यासाठी वैध सकारात्मक प्रत्यक्ष वजन प्रविष्ट करा.",
        completeFinalAmountInvalidError: "कृपया वैध अंतिम रक्कम (0 किंवा अधिक) प्रविष्ट करा.",
        completePaymentStatusError: "पूर्ण करण्याची पुष्टी करण्यापूर्वी कृपया 'दिलेले' किंवा 'प्रलंबित' निवडा.",
        feedbackPaymentMarkedPaid: "पेमेंट स्थिती 'दिलेले' अशी अद्यतनित केली.",
        collectorProfileTitle: "संग्राहक प्रोफाइल",
        collectorProfileDesc: "या ब्राउझरमध्ये सिम्युलेटेड संग्राहक खात्यांमध्ये स्विच करा किंवा नवीन प्रोफाइल तयार करा.",
        collectorProfileLabel: "सक्रिय संग्राहक",
        addCollectorBtn: "+ संग्राहक जोडा",
        newCollectorPlaceholder: "संग्राहकाचे नाव प्रविष्ट करा (उदा. रमेश)",
        saveCollectorBtn: "प्रोफाइल जतन करा",
        cancelAddCollectorBtn: "रद्द करा",
        collectorProfileAdded: "नवीन संग्राहक प्रोफाइल तयार करून निवडले.",
        collectorProfileNameRequired: "कृपया संग्राहकाचे नाव प्रविष्ट करा.",
        collectorProfileDuplicate: "या नावाचे संग्राहक प्रोफाइल आधीपासून अस्तित्वात आहे.",
        collectorOnlineShort: "ऑनलाइन",
        collectorOfflineShort: "ऑफलाइन",
        assignedToOtherError: "ही पिकअप विनंती आधीच दुसऱ्या संग्राहकाने स्वीकारली आहे.",
        feedbackAssignedOther: "हा पिकअप दुसऱ्या संग्राहक प्रोफाइलचा आहे.",
        feedbackAlreadyRejected: "स्वीकारता येत नाही: तुम्ही ही पिकअप विनंती आधीच नाकारली आहे.",
        statusUnmatched: "जुळणी प्रलंबित",
        unmatchedSavedNoBase: "विनंती या डिव्हाइसवर जतन केली आहे, परंतु अद्याप कोणत्याही संग्राहकाचे सेवा ठिकाण जतन केलेले नाही ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). जवळचा संग्राहक तयार झाल्यावर जुळणी होईल.",
        unmatchedSavedNoOnline: "विनंती या डिव्हाइसवर जतन केली आहे, परंतु सध्या कोणताही संग्राहक ऑनलाइन नाही ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). जवळ कोणी ऑनलाइन आल्यावर ही विनंती दिसेल.",
        unmatchedSavedNoEligible: "विनंती या डिव्हाइसवर जतन केली आहे, परंतु सध्या {maxRadius} {kmUnit} च्या आत पुरेशी क्षमता असलेला जवळचा संग्राहक उपलब्ध नाही ({totalWeight} {kgUnit} • {estPrefix} ₹{est}).",
        statusHintUnmatchedNoBase: "या डिव्हाइसवर जतन केले आहे. जवळच्या संग्राहकाने सेवा ठिकाण सेट करण्याची प्रतीक्षा आहे.",
        statusHintUnmatchedNoOnline: "या डिव्हाइसवर जतन केले आहे. संग्राहक आहेत, पण सध्या कोणीही ऑनलाइन नाही.",
        statusHintUnmatchedNoEligible: "या डिव्हाइसवर जतन केले आहे. 1 किमी मधील कोणत्याही ऑनलाइन संग्राहकाकडे सध्या पुरेशी जागा (40 किग्रॅ मर्यादा) नाही.",
        addressConfirmLabel: "मी पुष्टी करतो/करते की प्रविष्ट केलेला परिसर आणि जवळची खूण कॅप्चर केलेल्या GPS स्थानाशी जुळते.",
        addressConfirmNote: "फक्त ग्राहकाची पुष्टी — प्रविष्ट केलेल्या पत्त्याची नकाशावरील पत्त्याशी स्वयंचलित तपासणी होत नाही.",
        addressConfirmRequiredError: "सबमिट करण्यापूर्वी कृपया पुष्टी करा की प्रविष्ट केलेला परिसर आणि खूण तुमच्या कॅप्चर केलेल्या GPS स्थानाशी जुळते.",
        addressHiddenPlaceholder: "तुम्ही हा पिकअप स्वीकारेपर्यंत पूर्ण पत्ता आणि खूण लपवलेली राहील",
        statusHintPendingAllDeclined: "जवळच्या उपलब्ध संग्राहकांनी सध्या ही विनंती नाकारली आहे. भविष्यात दुसरा जवळचा संग्राहक उपलब्ध झाल्यास ही विनंती जतन केलेली आणि खुली राहील, किंवा तुम्ही ती रद्द करू शकता.",
        assignedCollectorLabel: "नेमलेला संग्राहक",
        loginCardTag: "डेमो लॉगिन",
        loginCardTitle: "फोन नंबरने साइन इन करा",
        loginDemoNotice: "फक्त फ्रंटएंड डेमो — OTP या स्क्रीनवर सिम्युलेट केला जातो. कोणताही प्रत्यक्ष SMS किंवा सर्व्हर पडताळणी नाही.",
        loginRoleLabel: "भूमिका निवडा",
        loginPhoneLabel: "मोबाइल नंबर (10 अंक)",
        loginPhonePlaceholder: "10 अंकी मोबाइल नंबर टाका",
        sendOtpBtn: "डेमो OTP पाठवा →",
        demoOtpBannerLabel: "डेमो OTP (सिम्युलेटेड — SMS पाठवला नाही):",
        otpInputLabel: "6 अंकी डेमो OTP टाका",
        otpInputPlaceholder: "6 अंकी OTP टाका",
        verifyOtpBtn: "पडताळा आणि पुढे जा →",
        resendOtpBtn: "डेमो OTP पुन्हा पाठवा",
        changePhoneRoleBtn: "नंबर / भूमिका बदला",
        logoutBtn: "लॉगआउट",
        signedInCustomerLabel: "ग्राहक",
        signedInCollectorLabel: "संग्राहक",
        authInvalidPhoneError: "कृपया वैध 10 अंकी मोबाइल नंबर टाका.",
        authOtpSentInfo: "खाली डेमो OTP तयार झाला आहे. डॅशबोर्ड उघडण्यासाठी तो टाका.",
        authOtpRequiredError: "कृपया वर दाखवलेला 6 अंकी डेमो OTP टाका.",
        authOtpInvalidError: "चुकीचा डेमो OTP. कृपया वरचा कोड तपासा किंवा पुन्हा पाठवा.",
        authOtpExpiredError: "OTP कालबाह्य झाला आहे. कृपया नवीन OTP ची विनंती करा.",
        authRoleGuardError: "ही कृती करण्यासाठी कृपया योग्य भूमिकेतून लॉगिन करा.",
        authOwnershipError: "तुम्ही फक्त तुमच्या साइन-इन केलेल्या खात्याच्या विनंत्या बदलू शकता.",
        otpCountdownLabel: "OTP शिल्लक वेळ",
        otpExpiredTimerLabel: "कालबाह्य",
        collectorTabHome: "होम",
        collectorTabLive: "ऑनलाइन व्हा",
        collectorTabHistory: "इतिहास",
        collectorHomeCtaTitle: "भंगार पिकअपसाठी तयार आहात?",
        collectorHomeCtaDesc: "खाली तुमचे सर्व्हिस-बेस GPS ठिकाण जतन केले असल्याची खात्री करा, त्यानंतर जवळच्या विनंत्या पाहण्यासाठी 'ऑनलाइन व्हा' उघडा.",
        collectorOpenLiveBtn: "ऑनलाइन व्हा आणि पिकअप पहा →",
        optionalTag: "(ऐच्छिक)",
        requiredGpsNote: "1 किमी जुळणीसाठी आवश्यक",
        defaultServiceBaseLabel: "GPS सर्व्हिस बेस",
        baseGpsRequiredMessage: "तुमचे सर्व्हिस-बेस ठिकाण सेट करण्यासाठी कृपया आधी 'सध्याचे ठिकाण (GPS) वापरा' वर टॅप करा.",
        collectorStatusOnlineBadge: "ऑनलाइन • जवळच्या विनंत्या येत आहेत",
        collectorStatusOfflineBadge: "ऑफलाइन • ग्राहकांना दिसत नाही",
        liveSubFilterAll: "सर्व सक्रिय",
        liveSubFilterNearby: "जवळच्या विनंत्या",
        liveSubFilterTrips: "नियोजित ट्रिप्स",
        incomingPopupTag: "नवीन जवळची विनंती",
        incomingPopupViewBtn: "ऑनलाइन टॅबमध्ये पहा",
        incomingPopupDismissBtn: "बंद करा",
        weightPendingPickupLabel: "वजन बाकी – पिकअपवेळी मोजले जाईल",
        selectMaterialsOnlyLabel: "भंगाराचे साहित्य निवडा",
        weighingNoticeTitle: "दर आणि वजन माहिती",
        weighedAtPickupBadge: "पिकअपवेळी वजन",
        weighingNoticePrompt: "वर एक किंवा अधिक भंगाराचे प्रकार निवडा. अंतिम रक्कम मोजण्यासाठी कलेक्टर पिकअपच्या ठिकाणी वजन करतील.",
        weighingNoticeDisclaimer: "आधीच अंदाजे एकूण रक्कम दाखवली जात नाही. अंतिम मोबदला प्रत्यक्ष मोजलेले वजन, आजचे प्रति-किलो दर आणि गुणवत्तेवर अवलंबून असेल.",
        addressLockedHint: "पत्ता आणि खूण फील्ड अनलॉक करण्यासाठी आधी वर तुमचे सध्याचे GPS स्थान कॅप्चर करा.",
        addressUnlockedHint: "GPS स्थान कॅप्चर झाले — आता तुम्ही तुमचा पिकअप पत्ता आणि खूण प्रविष्ट करू शकता.",
        retryGpsBtn: "🔄 GPS स्थान पुन्हा प्रयत्न करा",
        successUnweighed: "तुमची पिकअप विनंती सबमिट झाली आहे! कलेक्टर पिकअपच्या ठिकाणी भंगाराचे वजन करतील.",
        unmatchedSavedNoBaseUnweighed: "विनंती या डिव्हाइसवर जतन केली आहे, परंतु अद्याप कोणत्याही कलेक्टरचे सेवा ठिकाण जतन केलेले नाही. जवळ जुळणी झाल्यावर कलेक्टर पिकअपवेळी वजन करतील.",
        unmatchedSavedNoOnlineUnweighed: "विनंती या डिव्हाइसवर जतन केली आहे, परंतु सध्या कोणताही कलेक्टर ऑनलाइन नाही. जवळ कोणी ऑनलाइन आल्यावर ही विनंती दिसेल.",
        unmatchedSavedNoEligibleUnweighed: "विनंती या डिव्हाइसवर जतन केली आहे, परंतु सध्या {maxRadius} {kmUnit} च्या आत वजन न केलेले पिकअप घेण्यासाठी जवळचा कलेक्टर उपलब्ध नाही.",
        feedbackActiveUnweighedLimit: "स्वीकारता येत नाही: तुमच्याकडे आधीच एक सक्रिय वजन न केलेले पिकअप आहे. दुसरी वजन न केलेली विनंती स्वीकारण्यापूर्वी कृपया ते वजन करून पूर्ण करा.",
        feedbackCapacityFullUnweighed: "स्वीकारता येत नाही: वाहन आधीच {currentLoad} {kgUnit} / {max} {kgUnit} क्षमतेवर आहे.",
        feedbackAcceptedUnweighed: "पिकअप स्वीकारले! वजन पिकअपवेळी मोजले जाईल (दुसरी वजन न केलेली विनंती घेण्यापूर्वी हे पूर्ण करा).",
        pooledUnweighedLimitError: "एका वेळी फक्त एकाच वजन न केलेल्या पिकअपला परवानगी आहे (सक्रिय पिकअप आणि निवडलेल्या ट्रिप स्टॉपसह).",
        unweighedActiveLoadNote: "+ वजन बाकी पिकअप",
        completeCapacityExceededError: "पूर्ण करता येत नाही: प्रत्यक्ष वजनामुळे सक्रिय ट्रिप भार {projected} {kgUnit} होतो, जो {max} {kgUnit} वाहन क्षमतेपेक्षा जास्त आहे.",
        demoEntryTag: "स्पर्धा सँडबॉक्स",
        demoEntryBtn: "🏆 स्पर्धा डेमो मोड सुरू करा",
        demoPreviewTitle: "स्पर्धा डेमो मोड तयार",
        demoPreviewDesc: "तात्पुरत्या सेशन स्टोरेजमध्ये 3 नमुना विनंत्यांसह ग्राहक आणि कलेक्टर प्रवाह अनुभवा. सामान्य OTP आणि जतन केलेले रेकॉर्ड अबाधित राहतील.",
        demoOtpSkipBtn: "OTP वगळून डेमो डॅशबोर्ड उघडा →",
        demoExitPreviewBtn: "सामान्य OTP लॉगिनवर परत जा",
        demoBannerTag: "स्पर्धा डेमो मोड",
        demoBannerNotice: "नमुना डेटासह स्वतंत्र सेशन सँडबॉक्स. जतन केलेल्या मूळ नोंदी बदलल्या नाहीत.",
        demoSwitchToCollectorBtn: "डेमो कलेक्टरवर जा",
        demoSwitchToCustomerBtn: "डेमो ग्राहकावर जा",
        demoResetBtn: "डेमो डेटा रीसेट करा",
        demoExitBtn: "डेमो मोड मधून बाहेर पडा",
        demoSampleBadge: "नमुना",
        demoGoOnlinePrompt: "डेमो तयार आहे — 3 जवळच्या नमुना पिकअप विनंत्या पाहण्यासाठी वर 'ऑनलाइन व्हा' वर क्लिक करा.",
        demoSampleBaseLabel: "डेमो सर्व्हिस बेस",
        demoSampleLoc1: "नमुना पिकअप ठिकाण 1",
        demoSampleLandmark1: "नमुना खूण A",
        demoSampleLoc2: "नमुना पिकअप ठिकाण 2",
        demoSampleLandmark2: "नमुना खूण B",
        demoSampleLoc3: "नमुना पिकअप ठिकाण 3",
        demoSampleLandmark3: "नमुना खूण C",
        demoResetSuccessFeedback: "डेमो नमुना डेटा स्वच्छ रीसेट झाला (ऑनलाइन होताच 3 नमुना विनंत्या तयार आहेत).",
        demoStorageErrorFeedback: "या ब्राउझरमध्ये तात्पुरते डेमो सेशन स्टोरेज सुरू करता आले नाही."
    },

    pa: {
        getStarted: "ਸ਼ੁਰੂ ਕਰੋ →",
        heroTitle: "ਆਪਣੇ ਕਬਾੜ ਨੂੰ ਨਵੀਂ ਜ਼ਿੰਦਗੀ ਦਿਓ।",
        heroDescription: "ਨੇੜਲੇ ਕਬਾੜ ਇਕੱਠਾ ਕਰਨ ਵਾਲਿਆਂ ਨਾਲ ਜੁੜੋ ਅਤੇ ਪਿਕਅੱਪ ਬੁੱਕ ਕਰੋ।",
        journeyTitle: "ਕਬਾੜ ਤੋਂ ਬਿਹਤਰ ਕੱਲ੍ਹ ਵੱਲ।",
        customerRole: "ਮੈਂ ਗਾਹਕ ਹਾਂ",
        collectorRole: "ਮੈਂ ਕਲੈਕਟਰ ਹਾਂ",
        customerTitle: "ScrapConnect ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ!",
        collectorTitle: "ਕਲੈਕਟਰ ਦਾ ਸੁਆਗਤ ਹੈ!",
        schedulePickup: "ਕਬਾੜ ਪਿਕਅੱਪ ਬੁੱਕ ਕਰੋ",
        selectMaterial: "ਕਬਾੜ ਦੀ ਕਿਸਮ ਚੁਣੋ",
        weightLabel: "ਅੰਦਾਜ਼ਨ ਭਾਰ (ਕਿਲੋ)",
        locationLabel: "ਪਿਕਅੱਪ ਦੀ ਜਗ੍ਹਾ",
        landmarkLabel: "ਨੇੜਲੀ ਨਿਸ਼ਾਨੀ",
        submitRequest: "ਪਿਕਅੱਪ ਬੇਨਤੀ ਭੇਜੋ →",
        scrapPrices: "ਅੱਜ ਦੇ ਅੰਦਾਜ਼ਨ ਕਬਾੜ ਦੇ ਭਾਅ",
        availability: "ਮੇਰੀ ਉਪਲਬਧਤਾ",
        goOnline: "ਔਨਲਾਈਨ ਹੋਵੋ",
        goOffline: "ਔਫਲਾਈਨ ਹੋਵੋ",
        nearbyRequests: "ਨੇੜਲੀਆਂ ਬੇਨਤੀਆਂ",
        noRequests: "ਹਾਲੇ ਕੋਈ ਪਿਕਅੱਪ ਬੇਨਤੀ ਨਹੀਂ",
        backHome: "← ਘਰ ਵਾਪਸ ਜਾਓ",
        success: "ਤੁਹਾਡੀ ਪਿਕਅੱਪ ਬੇਨਤੀ ਸਫਲਤਾਪੂਰਵਕ ਭੇਜੀ ਗਈ!",
        error: "ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੀ ਜਾਣਕਾਰੀ ਸਹੀ ਭਰੋ।",
        payoutPreviewLabel: "ਅੰਦਾਜ਼ਨ ਰਕਮ",
        payoutPrompt: "ਅੰਦਾਜ਼ਾ ਦੇਖਣ ਲਈ ਕਿਸਮ ਚੁਣੋ ਅਤੇ ਭਾਰ ਦਰਜ ਕਰੋ।",
        payoutDisclaimer: "ਇਹ ਸਿਰਫ਼ ਅੰਦਾਜ਼ਾ ਹੈ। ਅੰਤਿਮ ਰਕਮ ਅਸਲ ਤੋਲ ਅਤੇ ਗੁਣਵੱਤਾ ਉੱਤੇ ਨਿਰਭਰ ਕਰੇਗੀ।",
        payoutCapacityNote: "ਨੋਟ: ਇਹ ਇੱਕ ਟਰਿੱਪ ਦੀ 40 ਕਿਲੋ ਸਮਰੱਥਾ ਤੋਂ ਵੱਧ ਹੈ।",
        duplicateError: "ਇਹ ਪਿਕਅੱਪ ਬੇਨਤੀ ਪਹਿਲਾਂ ਹੀ ਲੰਬਿਤ ਹੈ।",
        cancelSuccess: "ਪਿਕਅੱਪ ਬੇਨਤੀ ਰੱਦ ਕੀਤੀ ਗਈ।",
        yourRequests: "ਮੇਰੀਆਂ ਪਿਕਅੱਪ ਬੇਨਤੀਆਂ",
        customerNoRequests: "ਤੁਹਾਡੀਆਂ ਭੇਜੀਆਂ ਪਿਕਅੱਪ ਬੇਨਤੀਆਂ ਅਤੇ ਸਥਿਤੀ ਇੱਥੇ ਦਿਖਾਈ ਦੇਵੇਗੀ।",
        estimateSubjectNote: "ਤੋਲ ਅਤੇ ਗੁਣਵੱਤਾ ਉੱਤੇ ਨਿਰਭਰ",
        statusHintPending: "ਨੇੜਲੇ ਕਲੈਕਟਰ ਵੱਲੋਂ ਮਨਜ਼ੂਰੀ ਦੀ ਉਡੀਕ ਹੈ।",
        statusHintAccepted: "ਕਲੈਕਟਰ ਨੇ ਮਨਜ਼ੂਰ ਕੀਤਾ — ਪਿਕਅੱਪ ਤੈਅ ਹੈ।",
        statusHintCompleted: "ਪਿਕਅੱਪ ਪੂਰਾ ਹੋ ਗਿਆ।",
        statusHintRejected: "ਕਲੈਕਟਰ ਨੇ ਅਸਵੀਕਾਰ ਕੀਤਾ। ਤੁਸੀਂ ਨਵੀਂ ਬੇਨਤੀ ਭੇਜ ਸਕਦੇ ਹੋ।",
        statusHintCancelled: "ਤੁਹਾਡੇ ਵੱਲੋਂ ਰੱਦ ਕੀਤੀ ਗਈ।",
        selectMaterialsLabel: "ਕਬਾੜ ਦੀਆਂ ਕਿਸਮਾਂ ਅਤੇ ਅੰਦਾਜ਼ਨ ਭਾਰ",
        chooseMaterial: "ਸਮੱਗਰੀ ਚੁਣੋ",
        addMaterialBtn: "+ ਇੱਕ ਹੋਰ ਸਮੱਗਰੀ ਸ਼ਾਮਲ ਕਰੋ",
        totalWeightLabel: "ਕੁੱਲ ਭਾਰ",
        mixedScrapLabel: "ਮਿਸ਼ਰਤ ਕਬਾੜ",
        selectForPool: "ਟਰਿੱਪ ਲਈ ਚੁਣੋ",
        acceptPooledBtn: "ਯੋਜਨਾਬੱਧ ਟਰਿੱਪ ਬਣਾਓ",
        clearSelectionBtn: "ਸਾਫ਼ ਕਰੋ",
        pooledBatchNote: "ਯੋਜਨਾਬੱਧ ਟਰਿੱਪ ਬਣਾਉਣ ਨਾਲ ਚੁਣੀਆਂ ਬੇਨਤੀਆਂ ਸਟਾਪ ਕ੍ਰਮ ਵਿੱਚ ਇਕੱਠੀਆਂ ਮਨਜ਼ੂਰ ਹੋਣਗੀਆਂ (ਰੂਟ ਮੈਪਿੰਗ/ETA ਬਾਕੀ)।",
        plannedTripsTag: "ਯੋਜਨਾਬੱਧ ਟਰਿੱਪ",
        plannedTripsTitle: "ਮੇਰੀਆਂ ਯੋਜਨਾਬੱਧ ਪਿਕਅੱਪ ਟਰਿੱਪਾਂ",
        noPlannedTrips: "ਹਾਲੇ ਕੋਈ ਯੋਜਨਾਬੱਧ ਟਰਿੱਪ ਨਹੀਂ ਹੈ। ਟਰਿੱਪ ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਲੰਬਿਤ ਬੇਨਤੀਆਂ ਚੁਣੋ।",
        startPickupBtn: "ਇਹ ਪਿਕਅੱਪ ਸ਼ੁਰੂ ਕਰੋ",
        releaseBtn: "ਲੰਬਿਤ ਵਿੱਚ ਵਾਪਸ ਭੇਜੋ",
        etaPendingNote: "ETA: ਰੂਟ ਮੈਪਿੰਗ ਬਾਕੀ",
        pickupStartedLabel: "ਪਿਕਅੱਪ ਸ਼ੁਰੂ ਹੋ ਚੁੱਕਾ ਹੈ",
        cutoffBlockedMsg: "ਇਹ ਪਿਕਅੱਪ ਪਹਿਲਾਂ ਹੀ ਸ਼ੁਰੂ ਹੋ ਚੁੱਕਾ ਹੈ ਅਤੇ ਹੁਣ ਰੱਦ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ।",
        cancelAcceptedHint: "ਪਿਕਅੱਪ ਸ਼ੁਰੂ ਹੋਣ ਤੱਕ ਤੁਸੀਂ ਰੱਦ ਕਰ ਸਕਦੇ ਹੋ।",
        moveUpLabel: "ਉੱਪਰ ਕਰੋ",
        moveDownLabel: "ਹੇਠਾਂ ਕਰੋ",
        pickupCoordsLabel: "ਪਿਕਅੱਪ GPS ਟਿਕਾਣਾ (1 ਕਿਲੋਮੀਟਰ ਘੇਰੇ ਵਿੱਚ ਮਿਲਾਣ ਲਈ)",
        useGpsBtn: "📍 ਮੌਜੂਦਾ ਟਿਕਾਣਾ ਵਰਤੋ (GPS)",
        invalidCoordsError: "ਕਿਰਪਾ ਕਰਕੇ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ 'ਮੌਜੂਦਾ ਟਿਕਾਣਾ ਵਰਤੋ (GPS)' ਉੱਤੇ ਟੈਪ ਕਰੋ ਤਾਂ ਜੋ 1 ਕਿਲੋਮੀਟਰ ਦੇ ਅੰਦਰ ਨੇੜਲੇ ਕਲੈਕਟਰ ਤੁਹਾਡੀ ਬੇਨਤੀ ਦੇਖ ਸਕਣ।",
        gpsLocating: "ਤੁਹਾਡਾ ਮੌਜੂਦਾ GPS ਟਿਕਾਣਾ ਪ੍ਰਾਪਤ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...",
        gpsSuccess: "ਮੌਜੂਦਾ GPS ਟਿਕਾਣਾ ਪ੍ਰਾਪਤ ਹੋ ਗਿਆ ਹੈ।",
        gpsDenied: "ਟਿਕਾਣੇ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। ਕਿਰਪਾ ਕਰਕੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਲੋਕੇਸ਼ਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ ਅਤੇ 'ਮੌਜੂਦਾ ਟਿਕਾਣਾ ਵਰਤੋ (GPS)' ਉੱਤੇ ਟੈਪ ਕਰੋ।",
        gpsUnavailable: "ਤੁਹਾਡਾ ਮੌਜੂਦਾ GPS ਟਿਕਾਣਾ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਡਿਵਾਈਸ ਦੀਆਂ ਲੋਕੇਸ਼ਨ ਸੈਟਿੰਗਾਂ ਚੈੱਕ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
        gpsUnsupported: "ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ GPS ਟਿਕਾਣਾ ਸਮਰਥਿਤ ਨਹੀਂ ਹੈ। 1 ਕਿਲੋਮੀਟਰ ਮਿਲਾਣ ਲਈ ਬ੍ਰਾਊਜ਼ਰ ਲੋਕੇਸ਼ਨ ਪਹੁੰਚ ਜ਼ਰੂਰੀ ਹੈ।",
        serviceBaseTitle: "ਸਰਵਿਸ-ਬੇਸ ਟਿਕਾਣਾ",
        serviceBaseSubtitle: "1 ਕਿਲੋਮੀਟਰ ਘੇਰੇ ਵਿੱਚ ਗਾਹਕ ਬੇਨਤੀਆਂ ਦੇਖਣ ਲਈ ਇੱਕ ਪੱਕਾ ਬੇਸ ਟਿਕਾਣਾ ਸੈੱਟ ਕਰੋ।",
        baseLabelInput: "ਬੇਸ ਖੇਤਰ / ਟਿਕਾਣੇ ਦਾ ਨਾਮ",
        saveBaseBtn: "ਬੇਸ ਟਿਕਾਣਾ ਸੇਵ ਕਰੋ",
        editBaseBtn: "ਬੇਸ ਟਿਕਾਣਾ ਬਦਲੋ",
        cancelBaseEditBtn: "ਰੱਦ ਕਰੋ",
        baseNotSetShort: "ਸੈੱਟ ਨਹੀਂ",
        radiusMatchingNote: "1 ਕਿਲੋਮੀਟਰ ਹੈਵਰਸਾਈਨ ਘੇਰਾ ਮਿਲਾਣ",
        baseRequiredMessage: "ਮੇਰਾ ਸਰਵਿਸ-ਬੇਸ ਟਿਕਾਣਾ ਚੁਣੋ",
        baseSavedMessage: "ਸਰਵਿਸ-ਬੇਸ ਟਿਕਾਣਾ ਸੇਵ ਹੋ ਗਿਆ। 1 ਕਿਲੋਮੀਟਰ ਦੇ ਅੰਦਰ ਨੇੜਲੀਆਂ ਬੇਨਤੀਆਂ ਦਿਖਾਈਆਂ ਜਾ ਰਹੀਆਂ ਹਨ।",
        baseInvalidMessage: "ਕਿਰਪਾ ਕਰਕੇ ਬੇਸ ਟਿਕਾਣੇ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ ਅਤੇ ਪਹਿਲਾਂ 'ਮੌਜੂਦਾ ਟਿਕਾਣਾ ਵਰਤੋ (GPS)' ਉੱਤੇ ਟੈਪ ਕਰੋ।",
        kmAwayLabel: "ਕਿਲੋਮੀਟਰ ਦੂਰ",
        noNearbyWithinRadius: "ਤੁਹਾਡੇ ਸੇਵ ਕੀਤੇ ਸਰਵਿਸ-ਬੇਸ ਟਿਕਾਣੇ ਦੇ 1 ਕਿਲੋਮੀਟਰ ਅੰਦਰ ਕੋਈ ਪਿਕਅੱਪ ਬੇਨਤੀ ਨਹੀਂ ਮਿਲੀ।",
        heroTitleLead: "ਆਪਣੇ ਕਬਾੜ ਨੂੰ",
        heroTitleAccent: "ਨਵੀਂ ਜ਼ਿੰਦਗੀ ਦਿਓ।",
        tag: "♻ ਸਮਾਰਟ ਰੀਸਾਈਕਲਿੰਗ ਪਲੇਟਫਾਰਮ",
        heroNote: "🌱 ਸਰਲ. ਸਮਾਰਟ. ਟਿਕਾਊ.",
        pageTitle: "ScrapConnect | ਸਮਾਰਟ ਕਬਾੜ ਸੰਗ੍ਰਹਿ",
        footerText: "© 2026 ScrapConnect | ਰੀਸਾਈਕਲਿੰਗ ਨੂੰ ਆਸਾਨ ਬਣਾਉਂਦੇ ਹੋਏ 🌱",
        heroCardTag: "ਸਮਾਰਟ ਪਿਕਅੱਪ",
        heroCardTitle: "ਪਿਕਅੱਪ ਹੋਇਆ ਆਸਾਨ",
        heroCardLive: "● ਲਾਈਵ",
        heroCardPickupTag: "ਤੁਹਾਡਾ ਪਿਕਅੱਪ",
        heroCardScrapDesc: "ਮਿਸ਼ਰਤ ਰੀਸਾਈਕਲ ਕਬਾੜ",
        heroCardWeight: "15 ਕਿਲੋ",
        heroCardCollector: "ਨੇੜਲਾ ਕਲੈਕਟਰ",
        heroCardReady: "ਪਿਕਅੱਪ ਲਈ ਤਿਆਰ",
        heroCardFooter: "ਇੱਕ ਸਾਫ਼-ਸੁਥਰਾ ਮੁਹੱਲਾ ਇੱਥੋਂ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।",
        ourProcess: "ਸਾਡੀ ਪ੍ਰਕਿਰਿਆ",
        journeyDescription: "ਜ਼ਿੰਮੇਵਾਰ ਰੀਸਾਈਕਲਿੰਗ ਵੱਲ ਇੱਕ ਸਰਲ ਸਫ਼ਰ।",
        doorstep: "ਤੁਹਾਡਾ ਦਰਵਾਜ਼ਾ",
        doorstepText: "ਆਪਣੀ ਕਬਾੜ ਪਿਕਅੱਪ ਬੇਨਤੀ ਦਰਜ ਕਰੋ।",
        nearbyCollector: "ਨੇੜਲਾ ਕਲੈਕਟਰ",
        collectorText: "ਸਥਾਨਕ ਕਲੈਕਟਰ ਨਾਲ ਜੁੜੋ।",
        recycling: "ਰੀਸਾਈਕਲਿੰਗ",
        recyclingText: "ਰੀਸਾਈਕਲ ਹੋਣ ਵਾਲੀ ਸਮੱਗਰੀ ਨੂੰ ਨਵੀਂ ਜ਼ਿੰਦਗੀ ਦਿਓ।",
        whatWeCollect: "ਅਸੀਂ ਕੀ ਇਕੱਠਾ ਕਰਦੇ ਹਾਂ",
        materialsTitle: "ਹਰ ਸਮੱਗਰੀ ਨੂੰ ਦੂਜਾ ਮੌਕਾ ਮਿਲਦਾ ਹੈ।",
        materialsDescription: "ਆਮ ਰੀਸਾਈਕਲ ਹੋਣ ਵਾਲੀਆਂ ਸਮੱਗਰੀਆਂ ਦੇਖੋ।",
        paper: "ਕਾਗਜ਼",
        cardboard: "ਗੱਤਾ",
        plastic: "ਪਲਾਸਟਿਕ",
        metal: "ਧਾਤ",
        iron: "ਲੋਹਾ",
        otherMetal: "ਹੋਰ ਧਾਤ",
        whyUs: "ScrapConnect ਕਿਉਂ?",
        whyTitle: "ਲੋਕਾਂ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ। ਕੁਦਰਤ ਤੋਂ ਪ੍ਰੇਰਿਤ।",
        nearbyMatching: "ਨੇੜਲਾ ਮਿਲਾਣ",
        nearbyMatchingText: "ਗਾਹਕਾਂ ਨੂੰ ਉਪਲਬਧ ਸਥਾਨਕ ਕਲੈਕਟਰਾਂ ਨਾਲ ਜੋੜਦਾ ਹੈ।",
        flexiblePickups: "ਲਚਕਦਾਰ ਪਿਕਅੱਪ",
        flexiblePickupsText: "ਵਿਅਕਤੀਗਤ ਪਿਕਅੱਪ ਜਾਂ ਢੁੱਕਵੀਆਂ ਪੂਲਡ ਟਰਿੱਪਾਂ ਚੁਣੋ।",
        multipleLanguages: "ਕਈ ਭਾਸ਼ਾਵਾਂ",
        multipleLanguagesText: "ਪਲੇਟਫਾਰਮ ਨੂੰ ਹੋਰ ਭਾਰਤੀ ਉਪਭੋਗਤਾਵਾਂ ਲਈ ਸੁਲਭ ਬਣਾਉਂਦਾ ਹੈ।",
        lowData: "ਘੱਟ ਡਾਟਾ ਵਰਤੋਂ",
        lowDataText: "ਬੇਲੋੜੀ ਇੰਟਰਨੈੱਟ ਖਪਤ ਨੂੰ ਘਟਾਉਣ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ।",
        customerPanel: "ਗਾਹਕ ਪੈਨਲ",
        customerWelcome: "ਆਪਣੇ ਰੀਸਾਈਕਲ ਹੋਣ ਵਾਲੇ ਕਬਾੜ ਨੂੰ ਕੀਮਤੀ ਬਣਾਓ।",
        requestDescription: "ਸਾਨੂੰ ਦੱਸੋ ਕਿ ਤੁਸੀਂ ਕੀ ਰੀਸਾਈਕਲ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ।",
        samplePrices: "ਪ੍ਰਤੀ ਕਿਲੋ ਨਮੂਨਾ ਡੈਮੋ ਭਾਅ।",
        priceNote: "ਇਹ ਸਿਰਫ਼ ਦਿਖਾਉਣ ਲਈ ਨਮੂਨਾ ਭਾਅ ਹਨ। ਅੰਤਿਮ ਭਾਅ ਸਮੱਗਰੀ ਦੀ ਗੁਣਵੱਤਾ ਅਤੇ ਭਾਰ ਉੱਤੇ ਨਿਰਭਰ ਕਰਦੇ ਹਨ।",
        requestTrackerTag: "ਬੇਨਤੀ ਟਰੈਕਰ",
        collectorPanel: "ਕਲੈਕਟਰ ਪੈਨਲ",
        collectorWelcome: "ਨੇੜਲੇ ਕਬਾੜ ਪਿਕਅੱਪ ਦੇ ਮੌਕੇ ਲੱਭੋ।",
        availabilityDescription: "ਨੇੜਲੇ ਗਾਹਕਾਂ ਨੂੰ ਦੱਸੋ ਕਿ ਤੁਸੀਂ ਕਦੋਂ ਉਪਲਬਧ ਹੋ।",
        vehicleCapacity: "ਵਾਹਨ ਸਮਰੱਥਾ",
        pickupRequests: "ਪਿਕਅੱਪ ਬੇਨਤੀਆਂ",
        pickupOpportunities: "ਪਿਕਅੱਪ ਦੇ ਮੌਕੇ",
        newRequests: "ਨਵੀਆਂ ਨੇੜਲੀਆਂ ਬੇਨਤੀਆਂ ਇੱਥੇ ਦਿਖਾਈ ਦੇਣਗੀਆਂ।",
        materialSelectAria: "ਕਬਾੜ ਦੀ ਸਮੱਗਰੀ",
        weightPlaceholder: "ਭਾਰ (ਕਿਲੋ)",
        weightAria: "ਅੰਦਾਜ਼ਨ ਭਾਰ (ਕਿਲੋ)",
        removeMaterialTitle: "ਸਮੱਗਰੀ ਹਟਾਓ",
        locationPlaceholder: "ਆਪਣਾ ਖੇਤਰ ਜਾਂ ਇਲਾਕਾ ਦਰਜ ਕਰੋ",
        landmarkPlaceholder: "ਨੇੜਲੀ ਕੋਈ ਨਿਸ਼ਾਨੀ ਦਰਜ ਕਰੋ",
        baseLabelPlaceholder: "ਜਿਵੇਂ: ਅਡਾਜਨ ਡਿਪੋ",
        kgUnit: "ਕਿਲੋ",
        estPrefix: "ਅੰਦਾਜ਼ਨ",
        statusPending: "ਲੰਬਿਤ",
        statusAccepted: "ਮਨਜ਼ੂਰ",
        statusRejected: "ਅਸਵੀਕਾਰ",
        statusCompleted: "ਪੂਰਾ",
        statusCancelled: "ਰੱਦ",
        tripStatusPlanned: "ਯੋਜਨਾਬੱਧ",
        tripStatusInProgress: "ਜਾਰੀ ਹੈ",
        tripStatusCompleted: "ਪੂਰਾ",
        acceptBtn: "ਮਨਜ਼ੂਰ ਕਰੋ",
        rejectBtn: "ਅਸਵੀਕਾਰ ਕਰੋ",
        completeBtn: "ਪੂਰਾ ਹੋਇਆ ਮਾਰਕ ਕਰੋ",
        cancelBtn: "ਰੱਦ ਕਰੋ",
        nearLabel: "ਨੇੜੇ",
        requestedAtLabel: "ਬੇਨਤੀ ਸਮਾਂ",
        justNowLabel: "ਹੁਣੇ ਹੀ",
        tripPrefix: "ਟਰਿੱਪ",
        stopLabel: "ਸਟਾਪ",
        ofLabel: "ਵਿੱਚੋਂ",
        stopsUnit: "ਸਟਾਪ",
        activeLoadLabel: "ਸਰਗਰਮ ਭਾਰ",
        totalLabel: "ਕੁੱਲ",
        availableCountLabel: "ਉਪਲਬਧ",
        loadedCountLabel: "ਲੋਡ ਹੈ",
        selectedCountLabel: "ਚੁਣੀਆਂ ਗਈਆਂ",
        projectedLoadLabel: "ਅੰਦਾਜ਼ਨ ਭਾਰ",
        projectedCapacityError: "ਅੰਦਾਜ਼ਨ ਭਾਰ ({projected} {kgUnit}) {max} {kgUnit} ਵਾਹਨ ਸਮਰੱਥਾ ਤੋਂ ਵੱਧ ਹੈ।",
        feedbackOnlineFirstAccept: "ਪਿਕਅੱਪ ਬੇਨਤੀਆਂ ਮਨਜ਼ੂਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ ਔਨਲਾਈਨ ਹੋਵੋ।",
        feedbackOutsideRadius: "ਮਨਜ਼ੂਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ: ਬੇਨਤੀ ਤੁਹਾਡੇ 1 ਕਿਲੋਮੀਟਰ ਸੇਵਾ ਘੇਰੇ ਤੋਂ ਬਾਹਰ ਹੈ।",
        feedbackCapacityExceededSingle: "ਮਨਜ਼ੂਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ: {reqWeight} {kgUnit} ਭਾਰ {max} {kgUnit} ਵਾਹਨ ਸਮਰੱਥਾ ਤੋਂ ਵੱਧ ਹੈ (ਇਸ ਵੇਲੇ {currentLoad} {kgUnit} ਲੋਡ ਹੈ)।",
        feedbackAcceptedSingle: "ਪਿਕਅੱਪ ਮਨਜ਼ੂਰ ਹੋਇਆ ({nextLoad} {kgUnit} / {max} {kgUnit} ਲੋਡ ਹੈ)।",
        feedbackOnlineFirstTrip: "ਯੋਜਨਾਬੱਧ ਟਰਿੱਪ ਬਣਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ ਔਨਲਾਈਨ ਹੋਵੋ।",
        feedbackTripCancelledUnavailable: "ਟਰਿੱਪ ਬਣਾਉਣਾ ਰੱਦ ਹੋਇਆ: ਚੁਣੀਆਂ ਗਈਆਂ ਇੱਕ ਜਾਂ ਵੱਧ ਬੇਨਤੀਆਂ ਹੁਣ 1 ਕਿਲੋਮੀਟਰ ਦੇ ਅੰਦਰ ਲੰਬਿਤ ਨਹੀਂ ਹਨ। ਕੋਈ ਬੇਨਤੀ ਮਨਜ਼ੂਰ ਨਹੀਂ ਕੀਤੀ ਗਈ।",
        feedbackTripCancelledCapacity: "ਟਰਿੱਪ ਬਣਾਉਣਾ ਰੱਦ ਹੋਇਆ: {batchWeight} {kgUnit} ਭਾਰ {max} {kgUnit} ਵਾਹਨ ਸਮਰੱਥਾ ਤੋਂ ਵੱਧ ਹੈ (ਇਸ ਵੇਲੇ {currentLoad} {kgUnit} ਲੋਡ ਹੈ)। ਕੋਈ ਬੇਨਤੀ ਮਨਜ਼ੂਰ ਨਹੀਂ ਕੀਤੀ ਗਈ।",
        feedbackTripCreated: "{tripLabel} ਬਣਾਈ ਗਈ — {count} {stopsUnit}, {batchWeight} {kgUnit} ({nextLoad} {kgUnit} / {max} {kgUnit} ਲੋਡ ਹੈ)।",
        feedbackPickupStarted: "ਇਸ ਗਾਹਕ ਲਈ ਪਿਕਅੱਪ ਸ਼ੁਰੂ ਹੋ ਗਿਆ ਹੈ। ਇਸ ਸਟਾਪ ਲਈ ਰੱਦ ਕਰਨਾ ਹੁਣ ਲਾਕ ਹੈ।",
        feedbackReleasedToPending: "ਅਧੂਰੀ ਬੇਨਤੀ ਵਾਪਸ ਲੰਬਿਤ ਵਿੱਚ ਭੇਜੀ ਗਈ।",
        feedbackTripOrderUpdated: "ਟਰਿੱਪ ਸਟਾਪ ਕ੍ਰਮ ਅੱਪਡੇਟ ਕੀਤਾ ਗਿਆ।",
        feedbackRequestRejected: "ਪਿਕਅੱਪ ਬੇਨਤੀ ਅਸਵੀਕਾਰ ਕੀਤੀ ਗਈ।",
        feedbackRequestCompleted: "ਪਿਕਅੱਪ ਪੂਰਾ ਮਾਰਕ ਕੀਤਾ ਗਿਆ। ਵਾਹਨ ਸਮਰੱਥਾ ਅੱਪਡੇਟ ਹੋ ਗਈ।",
        feedbackCollectorOnline: "ਤੁਸੀਂ ਹੁਣ ਔਨਲਾਈਨ ਹੋ ਅਤੇ ਪਿਕਅੱਪ ਮਨਜ਼ੂਰ ਕਰਨ ਲਈ ਤਿਆਰ ਹੋ।",
        feedbackCollectorOffline: "ਤੁਸੀਂ ਹੁਣ ਔਫਲਾਈਨ ਹੋ।",
        kmUnit: "ਕਿਲੋਮੀਟਰ",
        serviceBaseUnavailableError: "ਟਿਕਾਣੇ ਦੀ ਪੁਸ਼ਟੀ ਲੋੜੀਂਦੀ ਹੈ: ਅਜੇ ਤੱਕ ਕਲੈਕਟਰ ਦਾ ਸਰਵਿਸ-ਬੇਸ GPS ਟਿਕਾਣਾ ਸੇਵ ਨਹੀਂ ਹੋਇਆ, ਇਸ ਲਈ ਤੁਹਾਡੀ 1 ਕਿਲੋਮੀਟਰ ਯੋਗਤਾ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋ ਸਕੀ।",
        outOfRadiusError: "ਪਿਕਅੱਪ ਬੇਨਤੀ ਰੋਕੀ ਗਈ: ਤੁਹਾਡਾ GPS ਟਿਕਾਣਾ {distance} {kmUnit} ਦੂਰ ਹੈ, ਜੋ ਸਾਡੇ {maxRadius} {kmUnit} ਸੇਵਾ ਘੇਰੇ ਤੋਂ ਬਾਹਰ ਹੈ।",
        feedbackLocationVerificationRequired: "ਟਿਕਾਣੇ ਦੀ ਪੁਸ਼ਟੀ ਲੋੜੀਂਦੀ ਹੈ: ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਆਪਣਾ ਸਰਵਿਸ-ਬੇਸ GPS ਟਿਕਾਣਾ ਸੇਵ ਕਰੋ।",
        feedbackRequestCoordsMissing: "ਮਨਜ਼ੂਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ: ਇਸ ਬੇਨਤੀ ਵਿੱਚ 1 ਕਿਲੋਮੀਟਰ ਪੁਸ਼ਟੀ ਲਈ ਵੈਧ ਗਾਹਕ GPS ਨਿਰਦੇਸ਼ਾਂਕ ਨਹੀਂ ਹਨ।",
        earningsTag: "ਕਮਾਈ ਦਾ ਸਾਰ",
        earningsSummaryTitle: "ਪ੍ਰਮਾਣਿਤ ਕਮਾਈ ਅਤੇ ਸੰਗ੍ਰਹਿ",
        totalEarningsLabel: "ਕੁੱਲ ਕਮਾਈ",
        totalEarningsHint: "ਪ੍ਰਮਾਣਿਤ ਭੁਗਤਾਨ + ਬਕਾਇਆ",
        paidAmountLabel: "ਭੁਗਤਾਨ ਕੀਤੀ ਰਕਮ",
        pendingAmountLabel: "ਬਕਾਇਆ ਰਕਮ",
        todaysEarningsLabel: "ਅੱਜ ਦੀ ਕਮਾਈ",
        totalScrapCollectedLabel: "ਕੁੱਲ ਇਕੱਠਾ ਕੀਤਾ ਕਬਾੜ",
        completedPickupsCountLabel: "ਪੂਰੇ ਹੋਏ ਪਿਕਅੱਪ",
        collectionHistoryTag: "ਸੰਗ੍ਰਹਿ ਇਤਿਹਾਸ",
        collectionHistoryTitle: "ਪੂਰੇ ਹੋਏ ਪਿਕਅੱਪ ਅਤੇ ਭੁਗਤਾਨ",
        historyFilterLabel: "ਫਿਲਟਰ",
        historyFilterAll: "ਸਾਰੇ ਪੂਰੇ ਹੋਏ",
        paymentPaid: "ਭੁਗਤਾਨ ਹੋਇਆ",
        paymentPending: "ਬਕਾਇਆ",
        historyFilterLegacy: "ਪੁਰਾਣੇ ਅੰਦਾਜ਼ੇ",
        completeModalTag: "ਪ੍ਰਮਾਣਿਤ ਸੰਗ੍ਰਹਿ",
        completeModalTitle: "ਪਿਕਅੱਪ ਪੂਰਾ ਕਰੋ ਅਤੇ ਅਸਲ ਭਾਰ ਦਰਜ ਕਰੋ",
        closeBtnTitle: "ਬੰਦ ਕਰੋ",
        actualTotalWeightLabel: "ਅਸਲ ਕੁੱਲ ਭਾਰ",
        calculatedFinalLabel: "ਗਣਨਾ ਕੀਤੀ ਰਕਮ",
        finalAmountInputLabel: "ਅੰਤਿਮ ਰਕਮ (₹) — ਗੁਣਵੱਤਾ ਅਨੁਸਾਰ ਬਦਲ ਸਕਦੇ ਹੋ",
        finalAmountPlaceholder: "ਅੰਤਿਮ ਰਕਮ (₹)",
        paymentStatusLabel: "ਭੁਗਤਾਨ ਸਥਿਤੀ",
        choosePaymentStatus: "ਭੁਗਤਾਨ ਸਥਿਤੀ ਚੁਣੋ",
        confirmCompleteBtn: "ਪੁਸ਼ਟੀ ਕਰੋ ਅਤੇ ਪਿਕਅੱਪ ਸੇਵ ਕਰੋ",
        earningsLegacyCountNote: "+{count} ਪੁਰਾਣੇ ਅੰਦਾਜ਼ੇ ਕਮਾਈ ਵਿੱਚ ਸ਼ਾਮਲ ਨਹੀਂ ਹਨ",
        noCollectionHistory: "ਇਸ ਫਿਲਟਰ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਕੋਈ ਪੂਰਾ ਪਿਕਅੱਪ ਅਜੇ ਨਹੀਂ ਹੈ।",
        historicalEstimateBadge: "ਪੁਰਾਣਾ ਅੰਦਾਜ਼ਾ (ਗੈਰ-ਪ੍ਰਮਾਣਿਤ)",
        historicalEstimateNote: "ਭਾਰ/ਰਕਮ ਦੀ ਪੁਸ਼ਟੀ ਤੋਂ ਪਹਿਲਾਂ ਦਾ ਅੰਦਾਜ਼ਾ — ਕਮਾਈ ਵਿੱਚ ਨਹੀਂ ਗਿਣਿਆ ਗਿਆ।",
        actualWeightLabel: "ਅਸਲ ਭਾਰ",
        estimatedWeightShortLabel: "ਅੰਦਾਜ਼ਨ ਭਾਰ",
        finalAmountBadgeLabel: "ਅੰਤਿਮ",
        completedAtLabel: "ਪੂਰਾ ਹੋਇਆ",
        markPaidBtn: "ਭੁਗਤਾਨ ਹੋਇਆ ਮਾਰਕ ਕਰੋ",
        completeModalEstPrefix: "ਅੰਦਾਜ਼ਾ",
        customerEstLabel: "ਗਾਹਕ ਦਾ ਅੰਦਾਜ਼ਾ",
        completeWeightInvalidError: "ਕਿਰਪਾ ਕਰਕੇ ਹਰ ਸਮੱਗਰੀ ਲਈ ਸਹੀ ਸਕਾਰਾਤਮਕ ਅਸਲ ਭਾਰ ਦਰਜ ਕਰੋ।",
        completeFinalAmountInvalidError: "ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਅੰਤਿਮ ਰਕਮ (0 ਜਾਂ ਵੱਧ) ਦਰਜ ਕਰੋ।",
        completePaymentStatusError: "ਪੂਰਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ 'ਭੁਗਤਾਨ ਹੋਇਆ' ਜਾਂ 'ਬਕਾਇਆ' ਚੁਣੋ।",
        feedbackPaymentMarkedPaid: "ਭੁਗਤਾਨ ਸਥਿਤੀ 'ਭੁਗਤਾਨ ਹੋਇਆ' ਵਿੱਚ ਅੱਪਡੇਟ ਹੋ ਗਈ।",
        collectorProfileTitle: "ਕਲੈਕਟਰ ਪ੍ਰੋਫ਼ਾਈਲ",
        collectorProfileDesc: "ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸਿਮੂਲੇਟ ਕੀਤੇ ਕਲੈਕਟਰ ਖਾਤਿਆਂ ਵਿਚਕਾਰ ਬਦਲੋ ਜਾਂ ਨਵੀਂ ਪ੍ਰੋਫ਼ਾਈਲ ਬਣਾਓ।",
        collectorProfileLabel: "ਸਰਗਰਮ ਕਲੈਕਟਰ",
        addCollectorBtn: "+ ਕਲੈਕਟਰ ਸ਼ਾਮਲ ਕਰੋ",
        newCollectorPlaceholder: "ਕਲੈਕਟਰ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ (ਜਿਵੇਂ, ਰਮੇਸ਼)",
        saveCollectorBtn: "ਪ੍ਰੋਫ਼ਾਈਲ ਸੁਰੱਖਿਅਤ ਕਰੋ",
        cancelAddCollectorBtn: "ਰੱਦ ਕਰੋ",
        collectorProfileAdded: "ਨਵੀਂ ਕਲੈਕਟਰ ਪ੍ਰੋਫ਼ਾਈਲ ਬਣਾਈ ਅਤੇ ਚੁਣੀ ਗਈ।",
        collectorProfileNameRequired: "ਕਿਰਪਾ ਕਰਕੇ ਕਲੈਕਟਰ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ।",
        collectorProfileDuplicate: "ਇਸ ਨਾਮ ਵਾਲੀ ਕਲੈਕਟਰ ਪ੍ਰੋਫ਼ਾਈਲ ਪਹਿਲਾਂ ਹੀ ਮੌਜੂਦ ਹੈ।",
        collectorOnlineShort: "ਆਨਲਾਈਨ",
        collectorOfflineShort: "ਆਫ਼ਲਾਈਨ",
        assignedToOtherError: "ਇਹ ਪਿਕਅੱਪ ਬੇਨਤੀ ਪਹਿਲਾਂ ਹੀ ਕਿਸੇ ਹੋਰ ਕਲੈਕਟਰ ਵੱਲੋਂ ਸਵੀਕਾਰ ਕਰ ਲਈ ਗਈ ਹੈ।",
        feedbackAssignedOther: "ਇਹ ਪਿਕਅੱਪ ਕਿਸੇ ਹੋਰ ਕਲੈਕਟਰ ਪ੍ਰੋਫ਼ਾਈਲ ਨਾਲ ਸੰਬੰਧਿਤ ਹੈ।",
        feedbackAlreadyRejected: "ਸਵੀਕਾਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ: ਤੁਸੀਂ ਇਸ ਪਿਕਅੱਪ ਬੇਨਤੀ ਨੂੰ ਪਹਿਲਾਂ ਹੀ ਰੱਦ ਕਰ ਚੁੱਕੇ ਹੋ।",
        statusUnmatched: "ਮਿਲਾਪ ਬਾਕੀ",
        unmatchedSavedNoBase: "ਬੇਨਤੀ ਇਸ ਡਿਵਾਈਸ ਤੇ ਸੁਰੱਖਿਅਤ ਕਰ ਲਈ ਗਈ ਹੈ, ਪਰ ਅਜੇ ਤੱਕ ਕਿਸੇ ਕਲੈਕਟਰ ਦਾ ਸੇਵਾ ਟਿਕਾਣਾ ਸੁਰੱਖਿਅਤ ਨਹੀਂ ਹੈ ({totalWeight} {kgUnit} • {estPrefix} ₹{est})। ਨੇੜਲਾ ਕਲੈਕਟਰ ਤਿਆਰ ਹੋਣ ਤੇ ਇਸਦਾ ਮਿਲਾਪ ਹੋਵੇਗਾ।",
        unmatchedSavedNoOnline: "ਬੇਨਤੀ ਇਸ ਡਿਵਾਈਸ ਤੇ ਸੁਰੱਖਿਅਤ ਕਰ ਲਈ ਗਈ ਹੈ, ਪਰ ਇਸ ਸਮੇਂ ਕੋਈ ਕਲੈਕਟਰ ਆਨਲਾਈਨ ਨਹੀਂ ਹੈ ({totalWeight} {kgUnit} • {estPrefix} ₹{est})। ਨੇੜੇ ਕੋਈ ਆਨਲਾਈਨ ਆਉਣ ਤੇ ਇਹ ਦਿਖੇਗੀ।",
        unmatchedSavedNoEligible: "ਬੇਨਤੀ ਇਸ ਡਿਵਾਈਸ ਤੇ ਸੁਰੱਖਿਅਤ ਕਰ ਲਈ ਗਈ ਹੈ, ਪਰ ਇਸ ਵੇਲੇ {maxRadius} {kmUnit} ਦੇ ਅੰਦਰ ਲੋੜੀਂਦੀ ਸਮਰੱਥਾ ਵਾਲਾ ਕੋਈ ਨੇੜਲਾ ਕਲੈਕਟਰ ਉਪਲਬਧ ਨਹੀਂ ਹੈ ({totalWeight} {kgUnit} • {estPrefix} ₹{est})।",
        statusHintUnmatchedNoBase: "ਇਸ ਡਿਵਾਈਸ ਤੇ ਸੁਰੱਖਿਅਤ। ਨੇੜਲੇ ਕਲੈਕਟਰ ਵੱਲੋਂ ਸੇਵਾ ਟਿਕਾਣਾ ਸੈੱਟ ਕਰਨ ਦੀ ਉਡੀਕ ਹੈ।",
        statusHintUnmatchedNoOnline: "ਇਸ ਡਿਵਾਈਸ ਤੇ ਸੁਰੱਖਿਅਤ। ਕਲੈਕਟਰ ਮੌਜੂਦ ਹਨ, ਪਰ ਇਸ ਸਮੇਂ ਕੋਈ ਆਨਲਾਈਨ ਨਹੀਂ ਹੈ।",
        statusHintUnmatchedNoEligible: "ਇਸ ਡਿਵਾਈਸ ਤੇ ਸੁਰੱਖਿਅਤ। 1 ਕਿਲੋਮੀਟਰ ਦੇ ਅੰਦਰ ਕਿਸੇ ਵੀ ਆਨਲਾਈਨ ਕਲੈਕਟਰ ਕੋਲ ਇਸ ਸਮੇਂ ਕਾਫ਼ੀ ਥਾਂ (40 ਕਿਲੋ ਸੀਮਾ) ਨਹੀਂ ਹੈ।",
        addressConfirmLabel: "ਮੈਂ ਪੁਸ਼ਟੀ ਕਰਦਾ/ਕਰਦੀ ਹਾਂ ਕਿ ਦਰਜ ਕੀਤਾ ਖੇਤਰ ਅਤੇ ਨੇੜਲੀ ਨਿਸ਼ਾਨੀ ਕੈਪਚਰ ਕੀਤੇ GPS ਟਿਕਾਣੇ ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਹੈ।",
        addressConfirmNote: "ਸਿਰਫ਼ ਗਾਹਕ ਦੀ ਪੁਸ਼ਟੀ — ਦਰਜ ਕੀਤੇ ਪਤੇ ਦੀ ਆਪਣੇ-ਆਪ ਨਕਸ਼ੇ ਨਾਲ ਜਾਂਚ ਨਹੀਂ ਕੀਤੀ ਜਾਂਦੀ।",
        addressConfirmRequiredError: "ਸਬਮਿਟ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਦਰਜ ਕੀਤਾ ਖੇਤਰ ਅਤੇ ਨਿਸ਼ਾਨੀ ਤੁਹਾਡੇ ਕੈਪਚਰ ਕੀਤੇ GPS ਟਿਕਾਣੇ ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਹੈ।",
        addressHiddenPlaceholder: "ਤੁਹਾਡੇ ਵੱਲੋਂ ਇਹ ਪਿਕਅੱਪ ਸਵੀਕਾਰ ਕਰਨ ਤੱਕ ਪੂਰਾ ਪਤਾ ਅਤੇ ਨਿਸ਼ਾਨੀ ਲੁਕੀ ਰਹੇਗੀ",
        statusHintPendingAllDeclined: "ਨੇੜਲੇ ਉਪਲਬਧ ਕਲੈਕਟਰਾਂ ਨੇ ਫਿਲਹਾਲ ਇਹ ਬੇਨਤੀ ਰੱਦ ਕਰ ਦਿੱਤੀ ਹੈ। ਜੇ ਕੋਈ ਹੋਰ ਨੇੜਲਾ ਕਲੈਕਟਰ ਉਪਲਬਧ ਹੁੰਦਾ ਹੈ ਤਾਂ ਇਹ ਸੁਰੱਖਿਅਤ ਅਤੇ ਖੁੱਲ੍ਹੀ ਰਹੇਗੀ, ਜਾਂ ਤੁਸੀਂ ਇਸਨੂੰ ਰੱਦ ਕਰ ਸਕਦੇ ਹੋ।",
        assignedCollectorLabel: "ਨਿਯੁਕਤ ਕਲੈਕਟਰ",
        loginCardTag: "ਡੈਮੋ ਲੌਗਿਨ",
        loginCardTitle: "ਫ਼ੋਨ ਨੰਬਰ ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ",
        loginDemoNotice: "ਸਿਰਫ਼ ਫਰੰਟਐਂਡ ਡੈਮੋ — OTP ਇਸੇ ਸਕ੍ਰੀਨ 'ਤੇ ਸਿਮੂਲੇਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਕੋਈ ਅਸਲੀ SMS ਜਾਂ ਸਰਵਰ ਤਸਦੀਕ ਨਹੀਂ ਹੈ।",
        loginRoleLabel: "ਭੂਮਿਕਾ ਚੁਣੋ",
        loginPhoneLabel: "ਮੋਬਾਈਲ ਨੰਬਰ (10 ਅੰਕ)",
        loginPhonePlaceholder: "10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ",
        sendOtpBtn: "ਡੈਮੋ OTP ਭੇਜੋ →",
        demoOtpBannerLabel: "ਡੈਮੋ OTP (ਸਿਮੂਲੇਟਡ — ਕੋਈ SMS ਨਹੀਂ ਭੇਜਿਆ ਗਿਆ):",
        otpInputLabel: "6 ਅੰਕਾਂ ਦਾ ਡੈਮੋ OTP ਦਰਜ ਕਰੋ",
        otpInputPlaceholder: "6 ਅੰਕਾਂ ਦਾ OTP ਦਰਜ ਕਰੋ",
        verifyOtpBtn: "ਤਸਦੀਕ ਕਰੋ ਅਤੇ ਜਾਰੀ ਰੱਖੋ →",
        resendOtpBtn: "ਡੈਮੋ OTP ਦੁਬਾਰਾ ਭੇਜੋ",
        changePhoneRoleBtn: "ਨੰਬਰ / ਭੂਮਿਕਾ ਬਦਲੋ",
        logoutBtn: "ਲੌਗਆਉਟ",
        signedInCustomerLabel: "ਗਾਹਕ",
        signedInCollectorLabel: "ਕਲੈਕਟਰ",
        authInvalidPhoneError: "ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ 10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ।",
        authOtpSentInfo: "ਹੇਠਾਂ ਡੈਮੋ OTP ਦਿਖਾਇਆ ਗਿਆ ਹੈ। ਡੈਸ਼ਬੋਰਡ ਖੋਲ੍ਹਣ ਲਈ ਇਸਨੂੰ ਦਰਜ ਕਰੋ।",
        authOtpRequiredError: "ਕਿਰਪਾ ਕਰਕੇ ਉੱਪਰ ਦਿਖਾਇਆ 6 ਅੰਕਾਂ ਦਾ ਡੈਮੋ OTP ਦਰਜ ਕਰੋ।",
        authOtpInvalidError: "ਗਲਤ ਡੈਮੋ OTP। ਕਿਰਪਾ ਕਰਕੇ ਉੱਪਰ ਵਾਲਾ ਕੋਡ ਜਾਂਚੋ ਜਾਂ ਦੁਬਾਰਾ ਭੇਜੋ।",
        authOtpExpiredError: "OTP ਦੀ ਮਿਆਦ ਮੁੱਕ ਗਈ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਨਵਾਂ OTP ਮੰਗੋ।",
        authRoleGuardError: "ਇਹ ਕਾਰਵਾਈ ਕਰਨ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਭੂਮਿਕਾ ਨਾਲ ਲੌਗਿਨ ਕਰੋ।",
        authOwnershipError: "ਤੁਸੀਂ ਸਿਰਫ਼ ਆਪਣੇ ਸਾਈਨ-ਇਨ ਖਾਤੇ ਦੀਆਂ ਬੇਨਤੀਆਂ ਹੀ ਬਦਲ ਸਕਦੇ ਹੋ।",
        otpCountdownLabel: "OTP ਬਾਕੀ ਸਮਾਂ",
        otpExpiredTimerLabel: "ਮਿਆਦ ਪੁੱਗੀ",
        collectorTabHome: "ਹੋਮ",
        collectorTabLive: "ਔਨਲਾਈਨ ਜਾਓ",
        collectorTabHistory: "ਇਤਿਹਾਸ",
        collectorHomeCtaTitle: "ਕਬਾੜ ਪਿਕਅੱਪ ਲਈ ਤਿਆਰ ਹੋ?",
        collectorHomeCtaDesc: "ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਹੇਠਾਂ ਤੁਹਾਡਾ ਸਰਵਿਸ-ਬੇਸ GPS ਟਿਕਾਣਾ ਸੇਵ ਹੈ, ਫਿਰ ਨੇੜਲੀਆਂ ਬੇਨਤੀਆਂ ਲੈਣ ਲਈ 'ਔਨਲਾਈਨ ਜਾਓ' ਖੋਲ੍ਹੋ।",
        collectorOpenLiveBtn: "ਔਨਲਾਈਨ ਜਾਓ ਅਤੇ ਪਿਕਅੱਪ ਦੇਖੋ →",
        optionalTag: "(ਵਿਕਲਪਿਕ)",
        requiredGpsNote: "1 ਕਿਮੀ ਮਿਲਾਨ ਲਈ ਲਾਜ਼ਮੀ",
        defaultServiceBaseLabel: "GPS ਸਰਵਿਸ ਬੇਸ",
        baseGpsRequiredMessage: "ਆਪਣਾ ਸਰਵਿਸ-ਬੇਸ ਟਿਕਾਣਾ ਸੈੱਟ ਕਰਨ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ 'ਮੌਜੂਦਾ ਟਿਕਾਣਾ (GPS) ਵਰਤੋ' 'ਤੇ ਟੈਪ ਕਰੋ।",
        collectorStatusOnlineBadge: "ਔਨਲਾਈਨ • ਨੇੜਲੀਆਂ ਬੇਨਤੀਆਂ ਮਿਲ ਰਹੀਆਂ ਹਨ",
        collectorStatusOfflineBadge: "ਔਫਲਾਈਨ • ਗਾਹਕਾਂ ਨੂੰ ਦਿਖਾਈ ਨਹੀਂ ਦੇ ਰਹੇ",
        liveSubFilterAll: "ਸਾਰੇ ਸਰਗਰਮ",
        liveSubFilterNearby: "ਨੇੜਲੀਆਂ ਬੇਨਤੀਆਂ",
        liveSubFilterTrips: "ਯੋਜਨਾਬੱਧ ਟ੍ਰਿਪਸ",
        incomingPopupTag: "ਨਵੀਂ ਨੇੜਲੀ ਬੇਨਤੀ",
        incomingPopupViewBtn: "ਔਨਲਾਈਨ ਟੈਬ ਵਿੱਚ ਦੇਖੋ",
        incomingPopupDismissBtn: "ਬੰਦ ਕਰੋ",
        weightPendingPickupLabel: "ਵਜ਼ਨ ਬਾਕੀ – ਪਿਕਅੱਪ ਸਮੇਂ ਮਾਪਿਆ ਜਾਵੇਗਾ",
        selectMaterialsOnlyLabel: "ਕਬਾੜ ਦੀ ਸਮੱਗਰੀ ਚੁਣੋ",
        weighingNoticeTitle: "ਕੀਮਤ ਅਤੇ ਤੋਲ ਜਾਣਕਾਰੀ",
        weighedAtPickupBadge: "ਪਿਕਅੱਪ 'ਤੇ ਤੋਲ",
        weighingNoticePrompt: "ਉੱਪਰ ਇੱਕ ਜਾਂ ਵੱਧ ਕਬਾੜ ਸਮੱਗਰੀਆਂ ਚੁਣੋ। ਅੰਤਿਮ ਰਕਮ ਦਾ ਹਿਸਾਬ ਲਾਉਣ ਲਈ ਕਲੈਕਟਰ ਪਿਕਅੱਪ ਵਾਲੀ ਥਾਂ 'ਤੇ ਕਬਾੜ ਤੋਲੇਗਾ।",
        weighingNoticeDisclaimer: "ਪਹਿਲਾਂ ਤੋਂ ਕੋਈ ਅੰਦਾਜ਼ਨ ਕੁੱਲ ਰਕਮ ਨਹੀਂ ਦਿਖਾਈ ਜਾਂਦੀ। ਅੰਤਿਮ ਭੁਗਤਾਨ ਅਸਲ ਮਾਪੇ ਭਾਰ, ਅੱਜ ਦੇ ਪ੍ਰਤੀ-ਕਿਲੋ ਭਾਅ ਅਤੇ ਗੁਣਵੱਤਾ 'ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ।",
        addressLockedHint: "ਪਤਾ ਅਤੇ ਨਿਸ਼ਾਨੀ ਫੀਲਡ ਅਨਲੌਕ ਕਰਨ ਲਈ ਪਹਿਲਾਂ ਉੱਪਰ ਆਪਣਾ ਮੌਜੂਦਾ GPS ਟਿਕਾਣਾ ਕੈਪਚਰ ਕਰੋ।",
        addressUnlockedHint: "GPS ਟਿਕਾਣਾ ਕੈਪਚਰ ਹੋ ਗਿਆ — ਹੁਣ ਤੁਸੀਂ ਆਪਣਾ ਪਿਕਅੱਪ ਪਤਾ ਅਤੇ ਨਿਸ਼ਾਨੀ ਦਰਜ ਕਰ ਸਕਦੇ ਹੋ।",
        retryGpsBtn: "🔄 GPS ਟਿਕਾਣਾ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
        successUnweighed: "ਤੁਹਾਡੀ ਪਿਕਅੱਪ ਬੇਨਤੀ ਜਮ੍ਹਾਂ ਹੋ ਗਈ ਹੈ! ਕਲੈਕਟਰ ਪਿਕਅੱਪ ਵਾਲੀ ਥਾਂ 'ਤੇ ਕਬਾੜ ਤੋਲੇਗਾ।",
        unmatchedSavedNoBaseUnweighed: "ਬੇਨਤੀ ਇਸ ਡਿਵਾਈਸ 'ਤੇ ਸੇਵ ਹੋ ਗਈ ਹੈ, ਪਰ ਅਜੇ ਤੱਕ ਕਿਸੇ ਕਲੈਕਟਰ ਦਾ ਸੇਵਾ ਟਿਕਾਣਾ ਸੇਵ ਨਹੀਂ ਹੈ। ਨੇੜੇ ਮਿਲਾਪ ਹੋਣ 'ਤੇ ਕਲੈਕਟਰ ਪਿਕਅੱਪ 'ਤੇ ਤੋਲੇਗਾ।",
        unmatchedSavedNoOnlineUnweighed: "ਬੇਨਤੀ ਇਸ ਡਿਵਾਈਸ 'ਤੇ ਸੇਵ ਹੋ ਗਈ ਹੈ, ਪਰ ਇਸ ਸਮੇਂ ਕੋਈ ਕਲੈਕਟਰ ਔਨਲਾਈਨ ਨਹੀਂ ਹੈ। ਨੇੜੇ ਕੋਈ ਔਨਲਾਈਨ ਆਉਣ 'ਤੇ ਇਹ ਦਿਖੇਗੀ।",
        unmatchedSavedNoEligibleUnweighed: "ਬੇਨਤੀ ਇਸ ਡਿਵਾਈਸ 'ਤੇ ਸੇਵ ਹੋ ਗਈ ਹੈ, ਪਰ ਇਸ ਵੇਲੇ {maxRadius} {kmUnit} ਅੰਦਰ ਬਿਨਾਂ ਤੋਲਿਆ ਪਿਕਅੱਪ ਲੈਣ ਲਈ ਕੋਈ ਨੇੜਲਾ ਕਲੈਕਟਰ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।",
        feedbackActiveUnweighedLimit: "ਮਨਜ਼ੂਰ ਨਹੀਂ ਕਰ ਸਕਦੇ: ਤੁਹਾਡੇ ਕੋਲ ਪਹਿਲਾਂ ਹੀ ਇੱਕ ਸਰਗਰਮ ਬਿਨਾਂ ਤੋਲਿਆ ਪਿਕਅੱਪ ਹੈ। ਦੂਜੀ ਬਿਨਾਂ ਤੋਲੀ ਬੇਨਤੀ ਮਨਜ਼ੂਰ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ ਇਸਨੂੰ ਤੋਲ ਕੇ ਪੂਰਾ ਕਰੋ।",
        feedbackCapacityFullUnweighed: "ਮਨਜ਼ੂਰ ਨਹੀਂ ਕਰ ਸਕਦੇ: ਵਾਹਨ ਪਹਿਲਾਂ ਹੀ {currentLoad} {kgUnit} / {max} {kgUnit} ਸਮਰੱਥਾ 'ਤੇ ਹੈ।",
        feedbackAcceptedUnweighed: "ਪਿਕਅੱਪ ਮਨਜ਼ੂਰ ਹੋਇਆ! ਭਾਰ ਪਿਕਅੱਪ ਸਮੇਂ ਮਾਪਿਆ ਜਾਵੇਗਾ (ਦੂਜੀ ਬਿਨਾਂ ਤੋਲੀ ਬੇਨਤੀ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਇਸਨੂੰ ਪੂਰਾ ਕਰੋ)।",
        pooledUnweighedLimitError: "ਇੱਕ ਸਮੇਂ ਸਿਰਫ਼ ਇੱਕ ਬਿਨਾਂ ਤੋਲੇ ਪਿਕਅੱਪ ਦੀ ਇਜਾਜ਼ਤ ਹੈ (ਸਰਗਰਮ ਪਿਕਅੱਪ ਅਤੇ ਚੁਣੇ ਟਰਿੱਪ ਸਟਾਪਾਂ ਸਮੇਤ)।",
        unweighedActiveLoadNote: "+ ਬਿਨਾਂ ਤੋਲਿਆ ਪਿਕਅੱਪ",
        completeCapacityExceededError: "ਪੂਰਾ ਨਹੀਂ ਕਰ ਸਕਦੇ: ਅਸਲ ਭਾਰ ਨਾਲ ਸਰਗਰਮ ਟਰਿੱਪ ਭਾਰ {projected} {kgUnit} ਬਣਦਾ ਹੈ, ਜੋ {max} {kgUnit} ਵਾਹਨ ਸਮਰੱਥਾ ਤੋਂ ਵੱਧ ਹੈ।",
        demoEntryTag: "ਮੁਕਾਬਲਾ ਸੈਂਡਬੌਕਸ",
        demoEntryBtn: "🏆 ਮੁਕਾਬਲਾ ਡੈਮੋ ਮੋਡ ਖੋਲ੍ਹੋ",
        demoPreviewTitle: "ਮੁਕਾਬਲਾ ਡੈਮੋ ਮੋਡ ਤਿਆਰ",
        demoPreviewDesc: "ਅਸਥਾਈ ਸੈਸ਼ਨ ਸਟੋਰੇਜ ਵਿੱਚ 3 ਨਮੂਨਾ ਬੇਨਤੀਆਂ ਨਾਲ ਗਾਹਕ ਅਤੇ ਕਲੈਕਟਰ ਪ੍ਰਵਾਹ ਅਜ਼ਮਾਓ। ਆਮ OTP ਅਤੇ ਸੁਰੱਖਿਅਤ ਰਿਕਾਰਡ ਅਣਛੂਹੇ ਰਹਿਣਗੇ।",
        demoOtpSkipBtn: "OTP ਛੱਡ ਕੇ ਡੈਮੋ ਡੈਸ਼ਬੋਰਡ ਖੋਲ੍ਹੋ →",
        demoExitPreviewBtn: "ਆਮ OTP ਲੌਗਿਨ 'ਤੇ ਵਾਪਸ ਜਾਓ",
        demoBannerTag: "ਮੁਕਾਬਲਾ ਡੈਮੋ ਮੋਡ",
        demoBannerNotice: "ਨਮੂਨਾ ਡਾਟਾ ਵਾਲਾ ਵੱਖਰਾ ਸੈਸ਼ਨ-ਸਿਰਫ਼ ਸੈਂਡਬੌਕਸ। ਸੇਵ ਕੀਤੇ ਰਿਕਾਰਡ ਸੁਰੱਖਿਅਤ ਹਨ।",
        demoSwitchToCollectorBtn: "ਡੈਮੋ ਕਲੈਕਟਰ 'ਤੇ ਜਾਓ",
        demoSwitchToCustomerBtn: "ਡੈਮੋ ਗਾਹਕ 'ਤੇ ਜਾਓ",
        demoResetBtn: "ਡੈਮੋ ਡਾਟਾ ਰੀਸੈਟ ਕਰੋ",
        demoExitBtn: "ਡੈਮੋ ਮੋਡ ਤੋਂ ਬਾਹਰ ਜਾਓ",
        demoSampleBadge: "ਨਮੂਨਾ",
        demoGoOnlinePrompt: "ਡੈਮੋ ਤਿਆਰ ਹੈ — 3 ਨੇੜਲੀਆਂ ਨਮੂਨਾ ਪਿਕਅੱਪ ਬੇਨਤੀਆਂ ਦੇਖਣ ਲਈ ਉੱਪਰ 'ਔਨਲਾਈਨ ਹੋਵੋ' 'ਤੇ ਕਲਿੱਕ ਕਰੋ।",
        demoSampleBaseLabel: "ਡੈਮੋ ਸਰਵਿਸ ਬੇਸ",
        demoSampleLoc1: "ਨਮੂਨਾ ਪਿਕਅੱਪ ਟਿਕਾਣਾ 1",
        demoSampleLandmark1: "ਨਮੂਨਾ ਨਿਸ਼ਾਨੀ A",
        demoSampleLoc2: "ਨਮੂਨਾ ਪਿਕਅੱਪ ਟਿਕਾਣਾ 2",
        demoSampleLandmark2: "ਨਮੂਨਾ ਨਿਸ਼ਾਨੀ B",
        demoSampleLoc3: "ਨਮੂਨਾ ਪਿਕਅੱਪ ਟਿਕਾਣਾ 3",
        demoSampleLandmark3: "ਨਮੂਨਾ ਨਿਸ਼ਾਨੀ C",
        demoResetSuccessFeedback: "ਡੈਮੋ ਨਮੂਨਾ ਡਾਟਾ ਸਾਫ਼ ਰੀਸੈਟ ਹੋ ਗਿਆ (ਔਨਲਾਈਨ ਹੋਣ 'ਤੇ 3 ਨਮੂਨਾ ਬੇਨਤੀਆਂ ਤਿਆਰ ਹਨ)।",
        demoStorageErrorFeedback: "ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਅਸਥਾਈ ਡੈਮੋ ਸੈਸ਼ਨ ਸਟੋਰੇਜ ਸ਼ੁਰੂ ਕਰਨ ਵਿੱਚ ਅਸਮਰੱਥ।"
    },

    bn: {
        getStarted: "শুরু করুন →",
        heroTitle: "আপনার পুরোনো জিনিসকে দিন নতুন জীবন।",
        heroDescription: "কাছাকাছি সংগ্রাহকদের সঙ্গে যোগাযোগ করুন এবং সহজে পিকআপ বুক করুন।",
        journeyTitle: "পুরোনো জিনিস থেকে সুন্দর আগামীর পথে।",
        customerRole: "আমি একজন গ্রাহক",
        collectorRole: "আমি একজন সংগ্রাহক",
        customerTitle: "ScrapConnect-এ আপনাকে স্বাগতম!",
        collectorTitle: "সংগ্রাহককে স্বাগতম!",
        schedulePickup: "স্ক্র্যাপ পিকআপ বুক করুন",
        selectMaterial: "স্ক্র্যাপের ধরন নির্বাচন করুন",
        weightLabel: "আনুমানিক ওজন (কেজি)",
        locationLabel: "পিকআপের স্থান",
        landmarkLabel: "কাছাকাছি পরিচিত স্থান",
        submitRequest: "পিকআপের অনুরোধ পাঠান →",
        scrapPrices: "আজকের আনুমানিক স্ক্র্যাপের দাম",
        availability: "আমার উপলব্ধতা",
        goOnline: "অনলাইন হন",
        goOffline: "অফলাইন হন",
        nearbyRequests: "কাছাকাছি অনুরোধ",
        noRequests: "এখনও কোনো পিকআপের অনুরোধ নেই",
        backHome: "← হোমে ফিরে যান",
        success: "আপনার পিকআপের অনুরোধ সফলভাবে পাঠানো হয়েছে!",
        error: "অনুগ্রহ করে সব তথ্য সঠিকভাবে পূরণ করুন।",
        payoutPreviewLabel: "আনুমানিক মূল্য",
        payoutPrompt: "আনুমানিক হিসাব দেখতে ধরন নির্বাচন করুন এবং ওজন লিখুন।",
        payoutDisclaimer: "এটি কেবল আনুমানিক হিসাব। চূড়ান্ত মূল্য প্রকৃত ওজন ও মানের ওপর নির্ভর করবে।",
        payoutCapacityNote: "দ্রষ্টব্য: এটি একটি ট্রিপের 40 কেজি ধারণক্ষমতার বেশি।",
        duplicateError: "এই পিকআপের অনুরোধটি ইতিমধ্যেই অপেক্ষমাণ আছে।",
        cancelSuccess: "পিকআপের অনুরোধ বাতিল করা হয়েছে।",
        yourRequests: "আমার পিকআপের অনুরোধ",
        customerNoRequests: "আপনার পাঠানো পিকআপের অনুরোধ এবং অবস্থা এখানে দেখা যাবে।",
        estimateSubjectNote: "ওজন ও মানের ওপর নির্ভরশীল",
        statusHintPending: "কাছাকাছি সংগ্রাহকের গ্রহণের অপেক্ষায়।",
        statusHintAccepted: "সংগ্রাহক গ্রহণ করেছেন — পিকআপ নির্ধারিত হয়েছে।",
        statusHintCompleted: "পিকআপ সম্পন্ন হয়েছে।",
        statusHintRejected: "সংগ্রাহক প্রত্যাখ্যান করেছেন। আপনি নতুন অনুরোধ পাঠাতে পারেন।",
        statusHintCancelled: "আপনি বাতিল করেছেন।",
        selectMaterialsLabel: "স্ক্র্যাপের ধরন ও আনুমানিক ওজন",
        chooseMaterial: "ধরন নির্বাচন করুন",
        addMaterialBtn: "+ আরও একটি ধরন যোগ করুন",
        totalWeightLabel: "মোট ওজন",
        mixedScrapLabel: "মিশ্র স্ক্র্যাপ",
        selectForPool: "ট্রিপের জন্য বাছুন",
        acceptPooledBtn: "পরিকল্পিত ট্রিপ তৈরি করুন",
        clearSelectionBtn: "মুছুন",
        pooledBatchNote: "পরিকল্পিত ট্রিপ তৈরি করলে নির্বাচিত অনুরোধগুলো স্টপ ক্রমে একসঙ্গে গৃহীত হবে (রুট ম্যাপিং/ETA বাকি)।",
        plannedTripsTag: "পরিকল্পিত ট্রিপ",
        plannedTripsTitle: "আমার পরিকল্পিত পিকআপ ট্রিপ",
        noPlannedTrips: "এখনও কোনো পরিকল্পিত ট্রিপ নেই। ট্রিপ তৈরি করতে নিচের অপেক্ষমাণ অনুরোধ বাছুন।",
        startPickupBtn: "এই পিকআপ শুরু করুন",
        releaseBtn: "অপেক্ষমাণে ফেরত দিন",
        etaPendingNote: "ETA: রুট ম্যাপিং বাকি",
        pickupStartedLabel: "পিকআপ শুরু হয়েছে",
        cutoffBlockedMsg: "এই পিকআপ ইতিমধ্যেই শুরু হয়ে গেছে এবং আর বাতিল করা যাবে না।",
        cancelAcceptedHint: "পিকআপ শুরু না হওয়া পর্যন্ত আপনি বাতিল করতে পারবেন।",
        moveUpLabel: "ওপরে তুলুন",
        moveDownLabel: "নিচে নামান",
        pickupCoordsLabel: "পিকআপ GPS অবস্থান (১ কিমি ব্যাসার্ধে মিলের জন্য)",
        useGpsBtn: "📍 বর্তমান অবস্থান ব্যবহার করুন (GPS)",
        invalidCoordsError: "অনুগ্রহ করে পাঠানোর আগে 'বর্তমান অবস্থান ব্যবহার করুন (GPS)'-এ ট্যাপ করুন যাতে ১ কিমির মধ্যে কাছাকাছি সংগ্রাহকরা আপনার অনুরোধ দেখতে পারেন।",
        gpsLocating: "আপনার বর্তমান GPS অবস্থান নেওয়া হচ্ছে...",
        gpsSuccess: "বর্তমান GPS অবস্থান গৃহীত হয়েছে।",
        gpsDenied: "অবস্থানের অনুমতি প্রত্যাখ্যান করা হয়েছে। অনুগ্রহ করে ব্রাউজারে অবস্থানের অনুমতি দিন এবং 'বর্তমান অবস্থান ব্যবহার করুন (GPS)'-এ ট্যাপ করুন।",
        gpsUnavailable: "আপনার বর্তমান GPS অবস্থান পাওয়া যায়নি। অনুগ্রহ করে ডিভাইসের লোকেশন সেটিংস পরীক্ষা করে আবার চেষ্টা করুন।",
        gpsUnsupported: "এই ব্রাউজারে GPS অবস্থান সমর্থিত নয়। ১ কিমি মিলের জন্য ব্রাউজারের লোকেশন অ্যাক্সেস প্রয়োজন।",
        serviceBaseTitle: "সার্ভিস-বেস অবস্থান",
        serviceBaseSubtitle: "১ কিমি ব্যাসার্ধের মধ্যে গ্রাহকের অনুরোধ দেখতে একটি নির্দিষ্ট বেস অবস্থান সেট করুন।",
        baseLabelInput: "বেস এলাকা / স্থানের নাম",
        saveBaseBtn: "বেস অবস্থান সংরক্ষণ করুন",
        editBaseBtn: "বেস অবস্থান পরিবর্তন করুন",
        cancelBaseEditBtn: "বাতিল",
        baseNotSetShort: "সেট করা হয়নি",
        radiusMatchingNote: "১ কিমি হ্যাভারসাইন ব্যাসার্ধ মিল",
        baseRequiredMessage: "আমার সার্ভিস-বেস অবস্থান নির্বাচন করুন",
        baseSavedMessage: "সার্ভিস-বেস অবস্থান সংরক্ষিত হয়েছে। ১ কিমির মধ্যে কাছাকাছি অনুরোধ দেখানো হচ্ছে।",
        baseInvalidMessage: "অনুগ্রহ করে বেস স্থানের নাম লিখুন এবং প্রথমে 'বর্তমান অবস্থান ব্যবহার করুন (GPS)'-এ ট্যাপ করুন।",
        kmAwayLabel: "কিমি দূরে",
        noNearbyWithinRadius: "আপনার সংরক্ষিত সার্ভিস-বেস অবস্থানের ১ কিমির মধ্যে কোনো পিকআপ অনুরোধ নেই।",
        heroTitleLead: "আপনার পুরোনো জিনিসকে",
        heroTitleAccent: "দিন নতুন জীবন।",
        tag: "♻ স্মার্ট রিসাইক্লিং প্ল্যাটফর্ম",
        heroNote: "🌱 সহজ। স্মার্ট। টেকসই।",
        pageTitle: "ScrapConnect | স্মার্ট স্ক্র্যাপ সংগ্রহ",
        footerText: "© 2026 ScrapConnect | রিসাইক্লিং সহজ করা হচ্ছে 🌱",
        heroCardTag: "স্মার্ট পিকআপ",
        heroCardTitle: "সহজ পিকআপ ব্যবস্থা",
        heroCardLive: "● লাইভ",
        heroCardPickupTag: "আপনার পিকআপ",
        heroCardScrapDesc: "মিশ্র পুনর্ব্যবহারযোগ্য স্ক্র্যাপ",
        heroCardWeight: "15 কেজি",
        heroCardCollector: "কাছাকাছি সংগ্রাহক",
        heroCardReady: "পিকআপের জন্য প্রস্তুত",
        heroCardFooter: "পরিচ্ছন্ন পাড়া এখান থেকেই শুরু হয়।",
        ourProcess: "আমাদের প্রক্রিয়া",
        journeyDescription: "দায়িত্বশীল রিসাইক্লিংয়ের পথে একটি সহজ যাত্রা।",
        doorstep: "আপনার দোরগোড়ায়",
        doorstepText: "আপনার স্ক্র্যাপ পিকআপের অনুরোধ জমা দিন।",
        nearbyCollector: "কাছাকাছি সংগ্রাহক",
        collectorText: "স্থানীয় সংগ্রাহকের সঙ্গে যুক্ত হন।",
        recycling: "রিসাইক্লিং",
        recyclingText: "পুনর্ব্যবহারযোগ্য সামগ্রীকে আরেকটি জীবন দিন।",
        whatWeCollect: "আমরা যা সংগ্রহ করি",
        materialsTitle: "প্রতিটি সামগ্রীরই দ্বিতীয় সুযোগ আছে।",
        materialsDescription: "সাধারণ পুনর্ব্যবহারযোগ্য সামগ্রী দেখুন।",
        paper: "কাগজ",
        cardboard: "কার্ডবোর্ড",
        plastic: "প্লাস্টিক",
        metal: "ধাতু",
        iron: "লোহা",
        otherMetal: "অন্যান্য ধাতু",
        whyUs: "কেন ScrapConnect?",
        whyTitle: "মানুষের জন্য তৈরি। প্রকৃতি থেকে অনুপ্রাণিত।",
        nearbyMatching: "কাছাকাছি ম্যাচিং",
        nearbyMatchingText: "উপলব্ধ স্থানীয় সংগ্রাহকদের সাথে গ্রাহকদের যুক্ত করে।",
        flexiblePickups: "নমনীয় পিকআপ",
        flexiblePickupsText: "একক পিকআপ বা উপযুক্ত পুল্ড ট্রিপ বেছে নিন।",
        multipleLanguages: "একাধিক ভাষা",
        multipleLanguagesText: "আরও বেশি ভারতীয় ব্যবহারকারীর জন্য প্ল্যাটফর্মটি সহজলভ্য করে।",
        lowData: "কম ডেটা ব্যবহার",
        lowDataText: "অপ্রয়োজনীয় ইন্টারনেট ব্যবহার কমাতে তৈরি।",
        customerPanel: "গ্রাহক প্যানেল",
        customerWelcome: "আপনার পুনর্ব্যবহারযোগ্য বর্জ্যকে মূল্যবান কিছুতে পরিণত করুন।",
        requestDescription: "আপনি কী রিসাইকেল করতে চান তা আমাদের জানান।",
        samplePrices: "প্রতি কেজিতে নমুনা ডেমো দাম।",
        priceNote: "এগুলো প্রদর্শনের জন্য নমুনা দাম। চূড়ান্ত দাম সামগ্রীর মান ও ওজনের ওপর নির্ভর করবে।",
        requestTrackerTag: "অনুরোধ ট্র্যাকার",
        collectorPanel: "সংগ্রাহক প্যানেল",
        collectorWelcome: "কাছাকাছি স্ক্র্যাপ পিকআপের সুযোগ খুঁজুন।",
        availabilityDescription: "আপনি কখন উপলব্ধ আছেন তা কাছাকাছি গ্রাহকদের জানান।",
        vehicleCapacity: "গাড়ির ধারণক্ষমতা",
        pickupRequests: "পিকআপের অনুরোধ",
        pickupOpportunities: "পিকআপের সুযোগ",
        newRequests: "কাছাকাছি নতুন অনুরোধ এখানে দেখা যাবে।",
        materialSelectAria: "স্ক্র্যাপের ধরন",
        weightPlaceholder: "ওজন (কেজি)",
        weightAria: "আনুমানিক ওজন (কেজি)",
        removeMaterialTitle: "সামগ্রী সরান",
        locationPlaceholder: "আপনার এলাকা বা মহল্লা লিখুন",
        landmarkPlaceholder: "কাছাকাছি একটি পরিচিত স্থান লিখুন",
        baseLabelPlaceholder: "যেমন: আদাজান ডিপো",
        kgUnit: "কেজি",
        estPrefix: "আনুমানিক",
        statusPending: "অপেক্ষমাণ",
        statusAccepted: "গৃহীত",
        statusRejected: "প্রত্যাখ্যাত",
        statusCompleted: "সম্পন্ন",
        statusCancelled: "বাতিল",
        tripStatusPlanned: "পরিকল্পিত",
        tripStatusInProgress: "চলমান",
        tripStatusCompleted: "সম্পন্ন",
        acceptBtn: "গ্রহণ করুন",
        rejectBtn: "প্রত্যাখ্যান করুন",
        completeBtn: "সম্পন্ন হিসেবে চিহ্নিত করুন",
        cancelBtn: "বাতিল করুন",
        nearLabel: "কাছে",
        requestedAtLabel: "অনুরোধের সময়",
        justNowLabel: "এইমাত্র",
        tripPrefix: "ট্রিপ",
        stopLabel: "স্টপ",
        ofLabel: "এর",
        stopsUnit: "স্টপ",
        activeLoadLabel: "সক্রিয় ওজন",
        totalLabel: "মোট",
        availableCountLabel: "উপলব্ধ",
        loadedCountLabel: "বোঝাই",
        selectedCountLabel: "নির্বাচিত",
        projectedLoadLabel: "সম্ভাব্য ওজন",
        projectedCapacityError: "সম্ভাব্য ওজন ({projected} {kgUnit}) {max} {kgUnit} গাড়ির ধারণক্ষমতার চেয়ে বেশি।",
        feedbackOnlineFirstAccept: "পিকআপ অনুরোধ গ্রহণ করার আগে অনুগ্রহ করে অনলাইন হন।",
        feedbackOutsideRadius: "গ্রহণ করা যাবে না: অনুরোধটি আপনার ১ কিমি পরিষেবা সীমার বাইরে।",
        feedbackCapacityExceededSingle: "গ্রহণ করা যাবে না: {reqWeight} {kgUnit} ওজন {max} {kgUnit} গাড়ির ধারণক্ষমতার চেয়ে বেশি (বর্তমানে {currentLoad} {kgUnit} বোঝাই আছে)।",
        feedbackAcceptedSingle: "পিকআপ গৃহীত হয়েছে ({nextLoad} {kgUnit} / {max} {kgUnit} বোঝাই)।",
        feedbackOnlineFirstTrip: "পরিকল্পিত ট্রিপ তৈরি করার আগে অনুগ্রহ করে অনলাইন হন।",
        feedbackTripCancelledUnavailable: "ট্রিপ তৈরি বাতিল হয়েছে: নির্বাচিত এক বা একাধিক অনুরোধ আর ১ কিমির মধ্যে অপেক্ষমাণ নেই। কোনো অনুরোধ গৃহীত হয়নি।",
        feedbackTripCancelledCapacity: "ট্রিপ তৈরি বাতিল হয়েছে: {batchWeight} {kgUnit} ওজন {max} {kgUnit} গাড়ির ধারণক্ষমতার চেয়ে বেশি (বর্তমানে {currentLoad} {kgUnit} বোঝাই আছে)। কোনো অনুরোধ গৃহীত হয়নি।",
        feedbackTripCreated: "{tripLabel} তৈরি হয়েছে — {count} {stopsUnit}, {batchWeight} {kgUnit} ({nextLoad} {kgUnit} / {max} {kgUnit} বোঝাই)।",
        feedbackPickupStarted: "এই গ্রাহকের জন্য পিকআপ শুরু হয়েছে। এই স্টপের বাতিলকরণ এখন লক করা হয়েছে।",
        feedbackReleasedToPending: "অসম্পূর্ণ অনুরোধটি আবার অপেক্ষমাণ তালিকায় পাঠানো হয়েছে।",
        feedbackTripOrderUpdated: "ট্রিপের স্টপ ক্রম আপডেট করা হয়েছে।",
        feedbackRequestRejected: "পিকআপ অনুরোধ প্রত্যাখ্যান করা হয়েছে।",
        feedbackRequestCompleted: "পিকআপ সম্পন্ন হিসেবে চিহ্নিত করা হয়েছে। গাড়ির ধারণক্ষমতা আপডেট হয়েছে।",
        feedbackCollectorOnline: "আপনি এখন অনলাইনে আছেন এবং পিকআপ গ্রহণ করতে প্রস্তুত।",
        feedbackCollectorOffline: "আপনি এখন অফলাইনে আছেন।",
        kmUnit: "কিমি",
        serviceBaseUnavailableError: "অবস্থান যাচাইকরণ প্রয়োজন: এখনো সংগ্রাহকের সার্ভিস-বেস GPS অবস্থান সংরক্ষিত না থাকায় আপনার ১ কিমি যোগ্যতা যাচাই করা যায়নি।",
        outOfRadiusError: "পিকআপের অনুরোধ আটকে দেওয়া হয়েছে: আপনার GPS অবস্থান {distance} {kmUnit} দূরে, যা আমাদের {maxRadius} {kmUnit} পরিষেবা সীমার বাইরে।",
        feedbackLocationVerificationRequired: "অবস্থান যাচাইকরণ প্রয়োজন: অনুগ্রহ করে প্রথমে আপনার সার্ভিস-বেস GPS অবস্থান সংরক্ষণ করুন।",
        feedbackRequestCoordsMissing: "গ্রহণ করা যাবে না: ১ কিমি যাচাইয়ের জন্য এই অনুরোধে বৈধ গ্রাহক GPS স্থানাঙ্ক নেই।",
        earningsTag: "আয়ের সারাংশ",
        earningsSummaryTitle: "যাচাইকৃত আয় ও সংগ্রহ",
        totalEarningsLabel: "মোট আয়",
        totalEarningsHint: "যাচাইকৃত পরিশোধিত + বকেয়া",
        paidAmountLabel: "পরিশোধিত অর্থ",
        pendingAmountLabel: "বকেয়া অর্থ",
        todaysEarningsLabel: "আজকের আয়",
        totalScrapCollectedLabel: "মোট সংগৃহীত স্ক্র্যাপ",
        completedPickupsCountLabel: "সম্পন্ন পিকআপ",
        collectionHistoryTag: "সংগ্রহের ইতিহাস",
        collectionHistoryTitle: "সম্পন্ন পিকআপ ও পেমেন্ট",
        historyFilterLabel: "ফিল্টার",
        historyFilterAll: "সব সম্পন্ন",
        paymentPaid: "পরিশোধিত",
        paymentPending: "বকেয়া",
        historyFilterLegacy: "পুরোনো আনুমানিক হিসাব",
        completeModalTag: "যাচাইকৃত সংগ্রহ",
        completeModalTitle: "পিকআপ সম্পন্ন করুন ও প্রকৃত ওজন লিখুন",
        closeBtnTitle: "বন্ধ করুন",
        actualTotalWeightLabel: "প্রকৃত মোট ওজন",
        calculatedFinalLabel: "হিসাবকৃত পরিমাণ",
        finalAmountInputLabel: "চূড়ান্ত পরিমাণ (₹) — মান অনুযায়ী পরিবর্তনযোগ্য",
        finalAmountPlaceholder: "চূড়ান্ত পরিমাণ (₹)",
        paymentStatusLabel: "পেমেন্টের অবস্থা",
        choosePaymentStatus: "পেমেন্টের অবস্থা নির্বাচন করুন",
        confirmCompleteBtn: "নিশ্চিত করে পিকআপ সংরক্ষণ করুন",
        earningsLegacyCountNote: "+{count}টি পুরোনো আনুমানিক হিসাব আয়ে গণনা করা হয়নি",
        noCollectionHistory: "এই ফিল্টারের সাথে মেলে এমন কোনো সম্পন্ন পিকআপ এখনো নেই।",
        historicalEstimateBadge: "পুরোনো আনুমানিক (অযাচাইকৃত)",
        historicalEstimateNote: "ওজন/পরিমাণ যাচাইয়ের আগের আনুমানিক হিসাব — আয়ে ধরা হয়নি।",
        actualWeightLabel: "প্রকৃত ওজন",
        estimatedWeightShortLabel: "আনুমানিক ওজন",
        finalAmountBadgeLabel: "চূড়ান্ত",
        completedAtLabel: "সম্পন্ন হয়েছে",
        markPaidBtn: "পরিশোধিত হিসেবে চিহ্নিত করুন",
        completeModalEstPrefix: "আনুমানিক",
        customerEstLabel: "গ্রাহকের অনুমান",
        completeWeightInvalidError: "অনুগ্রহ করে প্রতিটি সামগ্রীর জন্য বৈধ ধনাত্মক প্রকৃত ওজন লিখুন।",
        completeFinalAmountInvalidError: "অনুগ্রহ করে বৈধ চূড়ান্ত পরিমাণ (০ বা তার বেশি) লিখুন।",
        completePaymentStatusError: "সম্পন্ন নিশ্চিত করার আগে অনুগ্রহ করে 'পরিশোধিত' বা 'বকেয়া' নির্বাচন করুন।",
        feedbackPaymentMarkedPaid: "পেমেন্টের অবস্থা 'পরিশোধিত' হিসেবে আপডেট হয়েছে।",
        collectorProfileTitle: "সংগ্রাহক প্রোফাইল",
        collectorProfileDesc: "এই ব্রাউজারে সিমুলেটেড সংগ্রাহক অ্যাকাউন্টগুলির মধ্যে পরিবর্তন করুন বা নতুন প্রোফাইল তৈরি করুন।",
        collectorProfileLabel: "সক্রিয় সংগ্রাহক",
        addCollectorBtn: "+ সংগ্রাহক যোগ করুন",
        newCollectorPlaceholder: "সংগ্রাহকের নাম লিখুন (যেমন, রমেশ)",
        saveCollectorBtn: "প্রোফাইল সংরক্ষণ করুন",
        cancelAddCollectorBtn: "বাতিল করুন",
        collectorProfileAdded: "নতুন সংগ্রাহক প্রোফাইল তৈরি এবং নির্বাচিত হয়েছে।",
        collectorProfileNameRequired: "অনুগ্রহ করে সংগ্রাহকের নাম লিখুন।",
        collectorProfileDuplicate: "এই নামের একটি সংগ্রাহক প্রোফাইল ইতিমধ্যেই রয়েছে।",
        collectorOnlineShort: "অনলাইন",
        collectorOfflineShort: "অফলাইন",
        assignedToOtherError: "এই পিকআপ অনুরোধটি ইতিমধ্যেই অন্য সংগ্রাহক গ্রহণ করেছেন।",
        feedbackAssignedOther: "এই পিকআপটি অন্য সংগ্রাহক প্রোফাইলের অধীনে রয়েছে।",
        feedbackAlreadyRejected: "গ্রহণ করা যাবে না: আপনি ইতিমধ্যেই এই পিকআপ অনুরোধটি প্রত্যাখ্যান করেছেন।",
        statusUnmatched: "অমিলিত",
        unmatchedSavedNoBase: "অনুরোধটি এই ডিভাইসে সংরক্ষিত হয়েছে, তবে এখনো কোনো সংগ্রাহকের পরিষেবা অবস্থান সংরক্ষিত হয়নি ({totalWeight} {kgUnit} • {estPrefix} ₹{est})। কাছাকাছি কোনো সংগ্রাহক প্রস্তুত হলে মিলানো হবে।",
        unmatchedSavedNoOnline: "অনুরোধটি এই ডিভাইসে সংরক্ষিত হয়েছে, তবে এই মুহূর্তে কোনো সংগ্রাহক অনলাইনে নেই ({totalWeight} {kgUnit} • {estPrefix} ₹{est})। আশেপাশে কেউ অনলাইন হলে এটি দেখা যাবে।",
        unmatchedSavedNoEligible: "অনুরোধটি এই ডিভাইসে সংরক্ষিত হয়েছে, তবে এই মুহূর্তে {maxRadius} {kmUnit}-এর মধ্যে পর্যাপ্ত ধারণক্ষমতাসহ কোনো কাছাকাছি সংগ্রাহক পাওয়া যায়নি ({totalWeight} {kgUnit} • {estPrefix} ₹{est})।",
        statusHintUnmatchedNoBase: "এই ডিভাইসে সংরক্ষিত। কাছাকাছি সংগ্রাহকের পরিষেবা অবস্থান সেট করার অপেক্ষায়।",
        statusHintUnmatchedNoOnline: "এই ডিভাইসে সংরক্ষিত। সংগ্রাহক রয়েছে, কিন্তু এই মুহূর্তে কেউ অনলাইনে নেই।",
        statusHintUnmatchedNoEligible: "এই ডিভাইসে সংরক্ষিত। ১ কিমির মধ্যে কোনো অনলাইন সংগ্রাহকের কাছে বর্তমানে পর্যাপ্ত জায়গা (৪০ কেজি সীমা) নেই।",
        addressConfirmLabel: "আমি নিশ্চিত করছি যে প্রদত্ত এলাকা ও ল্যান্ডমার্কটি ধারণকৃত GPS অবস্থানের সাথে সামঞ্জস্যপূর্ণ।",
        addressConfirmNote: "শুধুমাত্র গ্রাহকের নিশ্চিতকরণ — প্রদত্ত ঠিকানা স্বয়ংক্রিয়ভাবে মানচিত্রের সাথে যাচাই করা হয় না।",
        addressConfirmRequiredError: "জমা দেওয়ার আগে অনুগ্রহ করে নিশ্চিত করুন যে আপনার প্রদত্ত এলাকা ও ল্যান্ডমার্ক ধারণকৃত GPS অবস্থানের সাথে মিলে যায়।",
        addressHiddenPlaceholder: "আপনি এই পিকআপটি গ্রহণ না করা পর্যন্ত সম্পূর্ণ ঠিকানা এবং ল্যান্ডমার্ক লুকানো থাকবে",
        statusHintPendingAllDeclined: "কাছাকাছি থাকা সংগ্রাহকরা আপাতত এই অনুরোধটি প্রত্যাখ্যান করেছেন। পরে অন্য কোনো কাছাকাছি সংগ্রাহক উপলব্ধ হলে এটি সংরক্ষিত ও খোলা থাকবে, অথবা আপনি এটি বাতিল করতে পারেন।",
        assignedCollectorLabel: "নির্ধারিত সংগ্রাহক",
        loginCardTag: "ডেমো লগইন",
        loginCardTitle: "ফোন নম্বর দিয়ে সাইন ইন করুন",
        loginDemoNotice: "শুধুমাত্র ফ্রন্টএন্ড ডেমো — OTP এই স্ক্রিনেই সিমুলেট করা হয়। কোনো আসল SMS বা সার্ভার যাচাইকরণ নেই।",
        loginRoleLabel: "ভূমিকা বেছে নিন",
        loginPhoneLabel: "মোবাইল নম্বর (১০ সংখ্যা)",
        loginPhonePlaceholder: "১০ সংখ্যার মোবাইল নম্বর লিখুন",
        sendOtpBtn: "ডেমো OTP পাঠান →",
        demoOtpBannerLabel: "ডেমো OTP (সিমুলেটেড — কোনো SMS পাঠানো হয়নি):",
        otpInputLabel: "৬ সংখ্যার ডেমো OTP লিখুন",
        otpInputPlaceholder: "৬ সংখ্যার OTP লিখুন",
        verifyOtpBtn: "যাচাই করে এগিয়ে যান →",
        resendOtpBtn: "ডেমো OTP আবার পাঠান",
        changePhoneRoleBtn: "নম্বর / ভূমিকা বদলান",
        logoutBtn: "লগআউট",
        signedInCustomerLabel: "গ্রাহক",
        signedInCollectorLabel: "সংগ্রাহক",
        authInvalidPhoneError: "অনুগ্রহ করে একটি বৈধ ১০ সংখ্যার মোবাইল নম্বর লিখুন।",
        authOtpSentInfo: "নিচে ডেমো OTP তৈরি হয়েছে। ড্যাশবোর্ড খুলতে এটি লিখুন।",
        authOtpRequiredError: "অনুগ্রহ করে উপরে দেখানো ৬ সংখ্যার ডেমো OTP লিখুন।",
        authOtpInvalidError: "ভুল ডেমো OTP। উপরের কোডটি মিলিয়ে দেখুন বা আবার পাঠান।",
        authOtpExpiredError: "OTP মেয়াদ শেষ হয়েছে। অনুগ্রহ করে নতুন OTP অনুরোধ করুন।",
        authRoleGuardError: "এই কাজটি করতে অনুগ্রহ করে সঠিক ভূমিকায় লগইন করুন।",
        authOwnershipError: "আপনি কেবল আপনার সাইন-ইন করা অ্যাকাউন্টের অনুরোধ পরিবর্তন করতে পারবেন।",
        otpCountdownLabel: "OTP বাকি সময়",
        otpExpiredTimerLabel: "মেয়াদোত্তীর্ণ",
        collectorTabHome: "হোম",
        collectorTabLive: "অনলাইনে যান",
        collectorTabHistory: "ইতিহাস",
        collectorHomeCtaTitle: "স্ক্র্যাপ পিকআপের জন্য প্রস্তুত?",
        collectorHomeCtaDesc: "নিচে আপনার সার্ভিস-বেস GPS অবস্থান সংরক্ষিত আছে কিনা নিশ্চিত করুন, তারপর কাছাকাছি অনুরোধ পেতে 'অনলাইনে যান' খুলুন।",
        collectorOpenLiveBtn: "অনলাইনে যান ও পিকআপ দেখুন →",
        optionalTag: "(ঐচ্ছিক)",
        requiredGpsNote: "১ কিমি ম্যাচিংয়ের জন্য আবশ্যক",
        defaultServiceBaseLabel: "GPS সার্ভিস বেস",
        baseGpsRequiredMessage: "আপনার সার্ভিস-বেস অবস্থান সেট করতে অনুগ্রহ করে প্রথমে 'বর্তমান অবস্থান (GPS) ব্যবহার করুন'-এ ট্যাপ করুন।",
        collectorStatusOnlineBadge: "অনলাইন • কাছাকাছি অনুরোধ পাচ্ছেন",
        collectorStatusOfflineBadge: "অফলাইন • গ্রাহকদের কাছে দৃশ্যমান নয়",
        liveSubFilterAll: "সব সক্রিয়",
        liveSubFilterNearby: "কাছাকাছি অনুরোধ",
        liveSubFilterTrips: "পরিকল্পিত ট্রিপ",
        incomingPopupTag: "নতুন কাছাকাছি অনুরোধ",
        incomingPopupViewBtn: "অনলাইন ট্যাবে দেখুন",
        incomingPopupDismissBtn: "বন্ধ করুন",
        weightPendingPickupLabel: "ওজন বাকি – পিকআপের সময় মাপা হবে",
        selectMaterialsOnlyLabel: "স্ক্র্যাপের ধরন নির্বাচন করুন",
        weighingNoticeTitle: "মূল্য ও ওজন তথ্য",
        weighedAtPickupBadge: "পিকআপে ওজন",
        weighingNoticePrompt: "ওপরে এক বা একাধিক স্ক্র্যাপ সামগ্রী নির্বাচন করুন। চূড়ান্ত অর্থ হিসাব করতে সংগ্রাহক পিকআপের স্থানে স্ক্র্যাপের ওজন নেবেন।",
        weighingNoticeDisclaimer: "আগে থেকে কোনো মোট আনুমানিক মূল্য দেখানো হয় না। চূড়ান্ত অর্থ প্রকৃত মাপা ওজন, আজকের প্রতি-কেজি দর ও মানের ওপর নির্ভর করবে।",
        addressLockedHint: "ঠিকানা এবং ল্যান্ডমার্ক ঘর আনলক করতে প্রথমে ওপরে আপনার বর্তমান GPS অবস্থান সংগ্রহ করুন।",
        addressUnlockedHint: "GPS অবস্থান সংগ্রহ হয়েছে — এখন আপনি পিকআপের ঠিকানা এবং ল্যান্ডমার্ক লিখতে পারেন।",
        retryGpsBtn: "🔄 আবার GPS অবস্থান চেষ্টা করুন",
        successUnweighed: "আপনার পিকআপের অনুরোধ জমা হয়েছে! সংগ্রাহক পিকআপের স্থানে স্ক্র্যাপের ওজন নেবেন।",
        unmatchedSavedNoBaseUnweighed: "অনুরোধটি এই ডিভাইসে সংরক্ষিত হয়েছে, তবে এখনো কোনো সংগ্রাহকের পরিষেবা অবস্থান সংরক্ষিত হয়নি। কাছাকাছি মিললে সংগ্রাহক পিকআপে ওজন নেবেন।",
        unmatchedSavedNoOnlineUnweighed: "অনুরোধটি এই ডিভাইসে সংরক্ষিত হয়েছে, তবে এখন কোনো সংগ্রাহক অনলাইনে নেই। আশেপাশে কেউ অনলাইন হলে এটি দেখা যাবে।",
        unmatchedSavedNoEligibleUnweighed: "অনুরোধটি এই ডিভাইসে সংরক্ষিত হয়েছে, তবে এই মুহূর্তে {maxRadius} {kmUnit}-এর মধ্যে ওজনবিহীন পিকআপ নেওয়ার মতো কোনো কাছাকাছি সংগ্রাহক উপলব্ধ নেই।",
        feedbackActiveUnweighedLimit: "গ্রহণ করা যাবে না: আপনার কাছে ইতিমধ্যেই একটি সক্রিয় ওজনবিহীন পিকআপ রয়েছে। আরেকটি ওজনবিহীন অনুরোধ গ্রহণের আগে অনুগ্রহ করে এটি ওজন করে সম্পন্ন করুন।",
        feedbackCapacityFullUnweighed: "গ্রহণ করা যাবে না: গাড়ি ইতিমধ্যেই {currentLoad} {kgUnit} / {max} {kgUnit} ধারণক্ষমতায় রয়েছে।",
        feedbackAcceptedUnweighed: "পিকআপ গৃহীত হয়েছে! পিকআপের সময় ওজন মাপা হবে (আরেকটি ওজনবিহীন অনুরোধ নেওয়ার আগে এটি সম্পন্ন করুন)।",
        pooledUnweighedLimitError: "একবারে কেবল একটি ওজনবিহীন পিকআপের অনুমতি রয়েছে (সক্রিয় পিকআপ এবং নির্বাচিত ট্রিপ স্টপসহ)।",
        unweighedActiveLoadNote: "+ ওজন বাকি পিকআপ",
        completeCapacityExceededError: "সম্পন্ন করা যাবে না: প্রকৃত ওজন যোগ করলে সক্রিয় ট্রিপের ভার {projected} {kgUnit} হয়, যা {max} {kgUnit} গাড়ির ধারণক্ষমতার চেয়ে বেশি।",
        demoEntryTag: "প্রতিযোগিতা স্যান্ডবক্স",
        demoEntryBtn: "🏆 প্রতিযোগিতা ডেমো মোড খুলুন",
        demoPreviewTitle: "প্রতিযোগিতা ডেমো মোড প্রস্তুত",
        demoPreviewDesc: "অস্থায়ী সেশন স্টোরেজে ৩টি নমুনা অনুরোধসহ গ্রাহক ও সংগ্রাহক প্রবাহ দেখুন। সাধারণ OTP ও সংরক্ষিত তথ্য অপরিবর্তিত থাকবে।",
        demoOtpSkipBtn: "OTP ছাড়া ডেমো ড্যাশবোর্ড খুলুন →",
        demoExitPreviewBtn: "সাধারণ OTP লগইনে ফিরুন",
        demoBannerTag: "প্রতিযোগিতা ডেমো মোড",
        demoBannerNotice: "নমুনা ডেটাসহ আলাদা সেশন-ভিত্তিক স্যান্ডবক্স। আপনার সংরক্ষিত আসল তথ্য অপরিবর্তিত রয়েছে।",
        demoSwitchToCollectorBtn: "ডেমো সংগ্রাহকে যান",
        demoSwitchToCustomerBtn: "ডেমো গ্রাহকে যান",
        demoResetBtn: "ডেমো ডেটা রিসেট করুন",
        demoExitBtn: "ডেমো মোড থেকে বের হন",
        demoSampleBadge: "নমুনা",
        demoGoOnlinePrompt: "ডেমো প্রস্তুত — ৩টি কাছাকাছি নমুনা পিকআপ অনুরোধ দেখতে ওপরে 'অনলাইন হন'-এ ক্লিক করুন।",
        demoSampleBaseLabel: "ডেমো সার্ভিস বেস",
        demoSampleLoc1: "নমুনা পিকআপ স্থান ১",
        demoSampleLandmark1: "নমুনা ল্যান্ডমার্ক A",
        demoSampleLoc2: "নমুনা পিকআপ স্থান ২",
        demoSampleLandmark2: "নমুনা ল্যান্ডমার্ক B",
        demoSampleLoc3: "নমুনা পিকআপ স্থান ৩",
        demoSampleLandmark3: "নমুনা ল্যান্ডমার্ক C",
        demoResetSuccessFeedback: "ডেমো নমুনা ডেটা রিসেট হয়েছে (অনলাইনে গেলেই ৩টি নমুনা অনুরোধ প্রস্তুত থাকবে)।",
        demoStorageErrorFeedback: "এই ব্রাউজারে অস্থায়ী ডেমো সেশন স্টোরেজ শুরু করা যায়নি।"
    },

    ta: {
        getStarted: "தொடங்குங்கள் →",
        heroTitle: "உங்கள் பழைய பொருட்களுக்கு புதிய வாழ்க்கை கொடுங்கள்.",
        heroDescription: "அருகிலுள்ள சேகரிப்பாளர்களுடன் இணைந்து எளிதாக பிக்கப் பதிவு செய்யுங்கள்.",
        journeyTitle: "பழைய பொருட்களிலிருந்து சிறந்த நாளை நோக்கி.",
        customerRole: "நான் வாடிக்கையாளர்",
        collectorRole: "நான் சேகரிப்பாளர்",
        customerTitle: "ScrapConnect-க்கு வரவேற்கிறோம்!",
        collectorTitle: "சேகரிப்பாளருக்கு வரவேற்கிறோம்!",
        schedulePickup: "பிக்கப்பை பதிவு செய்யுங்கள்",
        selectMaterial: "பொருளின் வகையைத் தேர்ந்தெடுக்கவும்",
        weightLabel: "தோராயமான எடை (கிலோ)",
        locationLabel: "பிக்கப் இடம்",
        landmarkLabel: "அருகிலுள்ள அடையாளம்",
        submitRequest: "பிக்கப் கோரிக்கையை அனுப்பவும் →",
        scrapPrices: "இன்றைய மதிப்பிடப்பட்ட விலைகள்",
        availability: "எனது இருப்பு நிலை",
        goOnline: "ஆன்லைனில் செல்லவும்",
        goOffline: "ஆஃப்லைனில் செல்லவும்",
        nearbyRequests: "அருகிலுள்ள கோரிக்கைகள்",
        noRequests: "பிக்கப் கோரிக்கைகள் எதுவும் இல்லை",
        backHome: "← முகப்புக்குத் திரும்பு",
        success: "உங்கள் பிக்கப் கோரிக்கை வெற்றிகரமாக அனுப்பப்பட்டது!",
        error: "அனைத்து விவரங்களையும் சரியாக நிரப்பவும்.",
        payoutPreviewLabel: "மதிப்பிடப்பட்ட தொகை",
        payoutPrompt: "மதிப்பீட்டைப் பார்க்க பொருள் வகையையும் எடையையும் உள்ளிடவும்.",
        payoutDisclaimer: "இது ஒரு தோராய மதிப்பீடு மட்டுமே. இறுதித் தொகை உண்மையான எடை மற்றும் தரத்தைப் பொறுத்தது.",
        payoutCapacityNote: "குறிப்பு: இது ஒரு பயணத்தின் 40 கிலோ வரம்பை விட அதிகம்.",
        duplicateError: "இந்த பிக்கப் கோரிக்கை ஏற்கனவே நிலுவையில் உள்ளது.",
        cancelSuccess: "பிக்கப் கோரிக்கை ரத்து செய்யப்பட்டது.",
        yourRequests: "எனது பிக்கப் கோரிக்கைகள்",
        customerNoRequests: "நீங்கள் அனுப்பிய பிக்கப் கோரிக்கைகளும் அவற்றின் நிலையும் இங்கே தெரியும்.",
        estimateSubjectNote: "எடை மற்றும் தரத்திற்கு உட்பட்டது",
        statusHintPending: "அருகிலுள்ள சேகரிப்பாளர் ஏற்கக் காத்திருக்கிறது.",
        statusHintAccepted: "சேகரிப்பாளர் ஏற்றுக்கொண்டார் — பிக்கப் திட்டமிடப்பட்டது.",
        statusHintCompleted: "பிக்கப் முடிந்தது.",
        statusHintRejected: "சேகரிப்பாளர் நிராகரித்தார். புதிய கோரிக்கையை அனுப்பலாம்.",
        statusHintCancelled: "நீங்கள் ரத்து செய்தது.",
        selectMaterialsLabel: "பொருட்களின் வகைகள் மற்றும் தோராய எடை",
        chooseMaterial: "பொருளைத் தேர்ந்தெடுக்கவும்",
        addMaterialBtn: "+ மற்றொரு பொருளைச் சேர்க்கவும்",
        totalWeightLabel: "மொத்த எடை",
        mixedScrapLabel: "கலப்பு பழைய பொருட்கள்",
        selectForPool: "பயணத்திற்குத் தேர்ந்தெடு",
        acceptPooledBtn: "திட்டமிட்ட பயணத்தை உருவாக்கு",
        clearSelectionBtn: "அழி",
        pooledBatchNote: "திட்டமிட்ட பயணத்தை உருவாக்கினால் தேர்ந்தெடுக்கப்பட்ட கோரிக்கைகள் நிறுத்த வரிசையில் ஒன்றாக ஏற்கப்படும் (வழித்தட மேப்பிங்/ETA நிலுவையில்).",
        plannedTripsTag: "திட்டமிட்ட பயணங்கள்",
        plannedTripsTitle: "எனது திட்டமிட்ட பிக்கப் பயணங்கள்",
        noPlannedTrips: "இன்னும் திட்டமிட்ட பயணம் இல்லை. பயணத்தை உருவாக்க கீழே உள்ள நிலுவை கோரிக்கைகளைத் தேர்ந்தெடுக்கவும்.",
        startPickupBtn: "இந்த பிக்கப்பைத் தொடங்கு",
        releaseBtn: "நிலுவைக்குத் திருப்பி அனுப்பு",
        etaPendingNote: "ETA: வழித்தட மேப்பிங் நிலுவையில்",
        pickupStartedLabel: "பிக்கப் தொடங்கியது",
        cutoffBlockedMsg: "இந்த பிக்கப் ஏற்கனவே தொடங்கிவிட்டதால் இனி ரத்து செய்ய முடியாது.",
        cancelAcceptedHint: "பிக்கப் தொடங்கும் வரை ரத்து செய்யலாம்.",
        moveUpLabel: "மேலே நகர்த்து",
        moveDownLabel: "கீழே நகர்த்து",
        pickupCoordsLabel: "பிக்கப் GPS இருப்பிடம் (1 கி.மீ சுற்றளவு பொருத்தத்திற்கு)",
        useGpsBtn: "📍 தற்போதைய இடத்தைப் பயன்படுத்து (GPS)",
        invalidCoordsError: "சமர்ப்பிப்பதற்கு முன் 'தற்போதைய இடத்தைப் பயன்படுத்து (GPS)' என்பதைத் தட்டவும், அப்போதுதான் 1 கி.மீக்குள் உள்ள சேகரிப்பாளர்கள் உங்கள் கோரிக்கையைப் பார்க்க முடியும்.",
        gpsLocating: "உங்கள் தற்போதைய GPS இருப்பிடம் பெறப்படுகிறது...",
        gpsSuccess: "தற்போதைய GPS இருப்பிடம் பெறப்பட்டது.",
        gpsDenied: "இருப்பிட அனுமதி மறுக்கப்பட்டது. உங்கள் உலாவியில் இருப்பிட அனுமதியை இயக்கி, 'தற்போதைய இடத்தைப் பயன்படுத்து (GPS)' என்பதைத் தட்டவும்.",
        gpsUnavailable: "உங்கள் தற்போதைய GPS இருப்பிடத்தைப் பெற முடியவில்லை. சாதன இருப்பிட அமைப்புகளைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
        gpsUnsupported: "இந்த உலாவியில் GPS இருப்பிடம் ஆதரிக்கப்படவில்லை. 1 கி.மீ பொருத்தத்திற்கு உலாவி இருப்பிட அணுகல் தேவை.",
        serviceBaseTitle: "சேவை-அடிப்படை இருப்பிடம்",
        serviceBaseSubtitle: "1 கி.மீ சுற்றளவில் உள்ள வாடிக்கையாளர் கோரிக்கைகளைப் பார்க்க நிலையான அடிப்படை இடத்தை அமைக்கவும்.",
        baseLabelInput: "அடிப்படை பகுதி / இடத்தின் பெயர்",
        saveBaseBtn: "அடிப்படை இடத்தைச் சேமி",
        editBaseBtn: "அடிப்படை இடத்தை மாற்று",
        cancelBaseEditBtn: "ரத்து",
        baseNotSetShort: "அமைக்கப்படவில்லை",
        radiusMatchingNote: "1 கி.மீ ஹேவர்சைன் சுற்றளவு பொருத்தம்",
        baseRequiredMessage: "எனது சேவை-அடிப்படை இடத்தைத் தேர்ந்தெடுக்கவும்",
        baseSavedMessage: "சேவை-அடிப்படை இடம் சேமிக்கப்பட்டது. 1 கி.மீக்குள் உள்ள அருகிலுள்ள கோரிக்கைகள் காட்டப்படுகின்றன.",
        baseInvalidMessage: "அடிப்படை இடத்தின் பெயரை உள்ளிட்டு, முதலில் 'தற்போதைய இடத்தைப் பயன்படுத்து (GPS)' என்பதைத் தட்டவும்.",
        kmAwayLabel: "கி.மீ தொலைவில்",
        noNearbyWithinRadius: "உங்கள் சேமித்த சேவை-அடிப்படை இடத்தின் 1 கி.மீக்குள் எந்த பிக்கப் கோரிக்கையும் இல்லை.",
        heroTitleLead: "உங்கள் பழைய பொருட்களுக்கு",
        heroTitleAccent: "புதிய வாழ்க்கை கொடுங்கள்.",
        tag: "♻ ஸ்மார்ட் மறுசுழற்சி தளம்",
        heroNote: "🌱 எளிமை. புத்திசாலித்தனம். நிலையானது.",
        pageTitle: "ScrapConnect | ஸ்மார்ட் பழைய பொருள் சேகரிப்பு",
        footerText: "© 2026 ScrapConnect | மறுசுழற்சியை எளிதாக்குகிறது 🌱",
        heroCardTag: "ஸ்மார்ட் பிக்கப்",
        heroCardTitle: "பிக்கப் எளிதானது",
        heroCardLive: "● நேரலை",
        heroCardPickupTag: "உங்கள் பிக்கப்",
        heroCardScrapDesc: "கலப்பு மறுசுழற்சி பொருட்கள்",
        heroCardWeight: "15 கிலோ",
        heroCardCollector: "அருகிலுள்ள சேகரிப்பாளர்",
        heroCardReady: "பிக்கப்பிற்கு தயார்",
        heroCardFooter: "தூய்மையான சுற்றுப்புறம் இங்கிருந்து தொடங்குகிறது.",
        ourProcess: "எங்கள் செயல்முறை",
        journeyDescription: "பொறுப்பான மறுசுழற்சியை நோக்கிய எளிய பயணம்.",
        doorstep: "உங்கள் வீட்டு வாசல்",
        doorstepText: "உங்கள் பிக்கப் கோரிக்கையைச் சமர்ப்பிக்கவும்.",
        nearbyCollector: "அருகிலுள்ள சேகரிப்பாளர்",
        collectorText: "உள்ளூர் சேகரிப்பாளருடன் இணையுங்கள்.",
        recycling: "மறுசுழற்சி",
        recyclingText: "மறுசுழற்சி பொருட்களுக்கு மற்றொரு வாழ்க்கை கொடுங்கள்.",
        whatWeCollect: "நாங்கள் சேகரிப்பவை",
        materialsTitle: "ஒவ்வொரு பொருளுக்கும் இரண்டாவது வாய்ப்பு உண்டு.",
        materialsDescription: "பொதுவான மறுசுழற்சி பொருட்களைப் பாருங்கள்.",
        paper: "காகிதம்",
        cardboard: "அட்டைப்பெட்டி",
        plastic: "பிளாஸ்டிக்",
        metal: "உலோகம்",
        iron: "இரும்பு",
        otherMetal: "பிற உலோகம்",
        whyUs: "ஏன் ScrapConnect?",
        whyTitle: "மக்களுக்காக வடிவமைக்கப்பட்டது. இயற்கையால் ஈர்க்கப்பட்டது.",
        nearbyMatching: "அருகிலுள்ள பொருத்தம்",
        nearbyMatchingText: "கிடைக்கக்கூடிய உள்ளூர் சேகரிப்பாளர்களுடன் வாடிக்கையாளர்களை இணைக்கிறது.",
        flexiblePickups: "நெகிழ்வான பிக்கப்புகள்",
        flexiblePickupsText: "தனிப்பட்ட பிக்கப்புகள் அல்லது பொருத்தமான கூட்டுப் பயணங்களைத் தேர்ந்தெடுக்கவும்.",
        multipleLanguages: "பல மொழிகள்",
        multipleLanguagesText: "மேலும் பல இந்திய பயனர்களுக்கு தளத்தை அணுகக்கூடியதாக்குகிறது.",
        lowData: "குறைந்த டேட்டா பயன்பாடு",
        lowDataText: "தேவையற்ற இணைய பயன்பாட்டைக் குறைக்க வடிவமைக்கப்பட்டது.",
        customerPanel: "வாடிக்கையாளர் பலகை",
        customerWelcome: "உங்கள் மறுசுழற்சி கழிவுகளை மதிப்புமிக்கதாக மாற்றுங்கள்.",
        requestDescription: "நீங்கள் எதை மறுசுழற்சி செய்ய விரும்புகிறீர்கள் என்பதைச் சொல்லுங்கள்.",
        samplePrices: "ஒரு கிலோவுக்கான மாதிரி டெமோ விலைகள்.",
        priceNote: "இவை விளக்கத்திற்கான மாதிரி விலைகள் மட்டுமே. இறுதி விலை பொருளின் தரம் மற்றும் எடையைப் பொறுத்தது.",
        requestTrackerTag: "கோரிக்கை கண்காணிப்பு",
        collectorPanel: "சேகரிப்பாளர் பலகை",
        collectorWelcome: "அருகிலுள்ள பிக்கப் வாய்ப்புகளைக் கண்டறியுங்கள்.",
        availabilityDescription: "நீங்கள் எப்போது கிடைக்கிறீர்கள் என்பதை அருகிலுள்ள வாடிக்கையாளர்களுக்குத் தெரியப்படுத்துங்கள்.",
        vehicleCapacity: "வாகனத் திறன்",
        pickupRequests: "பிக்கப் கோரிக்கைகள்",
        pickupOpportunities: "பிக்கப் வாய்ப்புகள்",
        newRequests: "புதிய அருகிலுள்ள கோரிக்கைகள் இங்கே தோன்றும்.",
        materialSelectAria: "பொருளின் வகை",
        weightPlaceholder: "எடை (கிலோ)",
        weightAria: "தோராய எடை (கிலோ)",
        removeMaterialTitle: "பொருளை நீக்கு",
        locationPlaceholder: "உங்கள் பகுதி அல்லது இடத்தை உள்ளிடவும்",
        landmarkPlaceholder: "அருகிலுள்ள அடையாளத்தை உள்ளிடவும்",
        baseLabelPlaceholder: "எ.கா. அடஜன் டிப்போ",
        kgUnit: "கிலோ",
        estPrefix: "மதிப்பீடு",
        statusPending: "நிலுவையில்",
        statusAccepted: "ஏற்கப்பட்டது",
        statusRejected: "நிராகரிக்கப்பட்டது",
        statusCompleted: "முடிந்தது",
        statusCancelled: "ரத்து செய்யப்பட்டது",
        tripStatusPlanned: "திட்டமிடப்பட்டது",
        tripStatusInProgress: "நடைபெறுகிறது",
        tripStatusCompleted: "முடிந்தது",
        acceptBtn: "ஏற்றுக்கொள்",
        rejectBtn: "நிராகரி",
        completeBtn: "முடிந்ததாகக் குறி",
        cancelBtn: "ரத்து செய்",
        nearLabel: "அருகில்",
        requestedAtLabel: "கோரிய நேரம்",
        justNowLabel: "இப்போது தான்",
        tripPrefix: "பயணம்",
        stopLabel: "நிறுத்தம்",
        ofLabel: "இல்",
        stopsUnit: "நிறுத்தம்(கள்)",
        activeLoadLabel: "செயலில் உள்ள எடை",
        totalLabel: "மொத்தம்",
        availableCountLabel: "கிடைக்கிறது",
        loadedCountLabel: "ஏற்றப்பட்டது",
        selectedCountLabel: "தேர்ந்தெடுக்கப்பட்டது",
        projectedLoadLabel: "மதிப்பிடப்பட்ட எடை",
        projectedCapacityError: "மதிப்பிடப்பட்ட எடை ({projected} {kgUnit}) {max} {kgUnit} வாகனத் திறனை விட அதிகமாக உள்ளது.",
        feedbackOnlineFirstAccept: "பிக்கப் கோரிக்கைகளை ஏற்கும் முன் ஆன்லைனில் செல்லவும்.",
        feedbackOutsideRadius: "ஏற்க முடியாது: கோரிக்கை உங்கள் 1 கி.மீ சேவை வரம்பிற்கு வெளியே உள்ளது.",
        feedbackCapacityExceededSingle: "ஏற்க முடியாது: {reqWeight} {kgUnit} எடை {max} {kgUnit} வாகனத் திறனை விட அதிகம் (தற்போது {currentLoad} {kgUnit} ஏற்றப்பட்டுள்ளது).",
        feedbackAcceptedSingle: "பிக்கப் ஏற்கப்பட்டது ({nextLoad} {kgUnit} / {max} {kgUnit} ஏற்றப்பட்டது).",
        feedbackOnlineFirstTrip: "திட்டமிட்ட பயணத்தை உருவாக்கும் முன் ஆன்லைனில் செல்லவும்.",
        feedbackTripCancelledUnavailable: "பயண உருவாக்கம் ரத்து செய்யப்பட்டது: தேர்ந்தெடுத்த ஒன்று அல்லது அதற்கு மேற்பட்ட கோரிக்கைகள் 1 கி.மீக்குள் நிலுவையில் இல்லை. எந்தக் கோரிக்கையும் ஏற்கப்படவில்லை.",
        feedbackTripCancelledCapacity: "பயண உருவாக்கம் ரத்து செய்யப்பட்டது: {batchWeight} {kgUnit} எடை {max} {kgUnit} வாகனத் திறனை விட அதிகம் (தற்போது {currentLoad} {kgUnit} ஏற்றப்பட்டுள்ளது). எந்தக் கோரிக்கையும் ஏற்கப்படவில்லை.",
        feedbackTripCreated: "{tripLabel} உருவாக்கப்பட்டது — {count} {stopsUnit}, {batchWeight} {kgUnit} ({nextLoad} {kgUnit} / {max} {kgUnit} ஏற்றப்பட்டது).",
        feedbackPickupStarted: "இந்த வாடிக்கையாளருக்கான பிக்கப் தொடங்கியது. இந்த நிறுத்தத்திற்கான ரத்து இப்போது பூட்டப்பட்டுள்ளது.",
        feedbackReleasedToPending: "முடியாத கோரிக்கை மீண்டும் நிலுவைக்குத் திருப்பி அனுப்பப்பட்டது.",
        feedbackTripOrderUpdated: "பயண நிறுத்த வரிசை புதுப்பிக்கப்பட்டது.",
        feedbackRequestRejected: "பிக்கப் கோரிக்கை நிராகரிக்கப்பட்டது.",
        feedbackRequestCompleted: "பிக்கப் முடிந்ததாகக் குறிக்கப்பட்டது. வாகனத் திறன் புதுப்பிக்கப்பட்டது.",
        feedbackCollectorOnline: "நீங்கள் இப்போது ஆன்லைனில் உள்ளீர்கள், பிக்கப்புகளை ஏற்கத் தயாராக உள்ளீர்கள்.",
        feedbackCollectorOffline: "நீங்கள் இப்போது ஆஃப்லைனில் உள்ளீர்கள்.",
        kmUnit: "கி.மீ",
        serviceBaseUnavailableError: "இருப்பிடச் சரிபார்ப்பு தேவை: சேகரிப்பாளரின் சேவை-அடிப்படை GPS இடம் இன்னும் சேமிக்கப்படாததால், உங்கள் 1 கி.மீ தகுதியைச் சரிபார்க்க முடியவில்லை.",
        outOfRadiusError: "பிக்கப் கோரிக்கை தடுக்கப்பட்டது: உங்கள் GPS இடம் {distance} {kmUnit} தொலைவில் உள்ளது, இது எங்கள் {maxRadius} {kmUnit} சேவை எல்லைக்கு வெளியே உள்ளது.",
        feedbackLocationVerificationRequired: "இருப்பிடச் சரிபார்ப்பு தேவை: முதலில் உங்கள் சேவை-அடிப்படை GPS இடத்தைச் சேமிக்கவும்.",
        feedbackRequestCoordsMissing: "ஏற்க முடியாது: 1 கி.மீ சரிபார்ப்புக்கு தேவையான சரியான வாடிக்கையாளர் GPS ஆயத்தொலைவுகள் இந்தக் கோரிக்கையில் இல்லை.",
        earningsTag: "வருமான சுருக்கம்",
        earningsSummaryTitle: "சரிபார்க்கப்பட்ட வருமானம் & சேகரிப்புகள்",
        totalEarningsLabel: "மொத்த வருமானம்",
        totalEarningsHint: "சரிபார்க்கப்பட்ட செலுத்தப்பட்டது + நிலுவை",
        paidAmountLabel: "செலுத்தப்பட்ட தொகை",
        pendingAmountLabel: "நிலுவைத் தொகை",
        todaysEarningsLabel: "இன்றைய வருமானம்",
        totalScrapCollectedLabel: "சேகரிக்கப்பட்ட மொத்த பழைய பொருள்",
        completedPickupsCountLabel: "முடிந்த பிக்கப்புகள்",
        collectionHistoryTag: "சேகரிப்பு வரலாறு",
        collectionHistoryTitle: "முடிந்த பிக்கப்புகள் & கட்டணங்கள்",
        historyFilterLabel: "வடிகட்டி",
        historyFilterAll: "முடிந்தவை அனைத்தும்",
        paymentPaid: "செலுத்தப்பட்டது",
        paymentPending: "நிலுவையில்",
        historyFilterLegacy: "பழைய மதிப்பீடுகள்",
        completeModalTag: "சரிபார்க்கப்பட்ட சேகரிப்பு",
        completeModalTitle: "பிக்கப்பை முடித்து உண்மையான எடையை உள்ளிடவும்",
        closeBtnTitle: "மூடு",
        actualTotalWeightLabel: "உண்மையான மொத்த எடை",
        calculatedFinalLabel: "கணக்கிடப்பட்ட தொகை",
        finalAmountInputLabel: "இறுதித் தொகை (₹) — தரத்திற்கேற்ப மாற்றலாம்",
        finalAmountPlaceholder: "இறுதித் தொகை (₹)",
        paymentStatusLabel: "கட்டண நிலை",
        choosePaymentStatus: "கட்டண நிலையைத் தேர்ந்தெடுக்கவும்",
        confirmCompleteBtn: "உறுதிசெய்து பிக்கப்பைச் சேமிக்கவும்",
        earningsLegacyCountNote: "+{count} பழைய மதிப்பீடு(கள்) வருமானத்தில் சேர்க்கப்படவில்லை",
        noCollectionHistory: "இந்த வடிகட்டிக்குப் பொருந்தும் முடிந்த பிக்கப்புகள் எதுவும் இல்லை.",
        historicalEstimateBadge: "பழைய மதிப்பீடு (சரிபார்க்கப்படாதது)",
        historicalEstimateNote: "எடை/தொகை சரிபார்ப்புக்கு முந்தைய மதிப்பீடு — வருமானத்தில் சேர்க்கப்படாது.",
        actualWeightLabel: "உண்மையான எடை",
        estimatedWeightShortLabel: "மதிப்பீட்டு எடை",
        finalAmountBadgeLabel: "இறுதி",
        completedAtLabel: "முடிந்தது",
        markPaidBtn: "செலுத்தப்பட்டதாகக் குறி",
        completeModalEstPrefix: "மதிப்பீடு",
        customerEstLabel: "வாடிக்கையாளர் மதிப்பீடு",
        completeWeightInvalidError: "தயவுசெய்து ஒவ்வொரு பொருளுக்கும் சரியான நேர்மறை உண்மையான எடையை உள்ளிடவும்.",
        completeFinalAmountInvalidError: "தயவுசெய்து சரியான இறுதித் தொகையை (0 அல்லது அதற்கு மேல்) உள்ளிடவும்.",
        completePaymentStatusError: "முடிப்பதற்கு முன் 'செலுத்தப்பட்டது' அல்லது 'நிலுவையில்' என்பதைத் தேர்ந்தெடுக்கவும்.",
        feedbackPaymentMarkedPaid: "கட்டண நிலை 'செலுத்தப்பட்டது' எனப் புதுப்பிக்கப்பட்டது.",
        collectorProfileTitle: "சேகரிப்பாளர் சுயவிவரம்",
        collectorProfileDesc: "இந்த உலாவியில் உள்ள உருவகப்படுத்தப்பட்ட சேகரிப்பாளர் கணக்குகளுக்கு இடையே மாறவும் அல்லது புதிய சுயவிவரத்தை உருவாக்கவும்.",
        collectorProfileLabel: "செயலில் உள்ள சேகரிப்பாளர்",
        addCollectorBtn: "+ சேகரிப்பாளரைச் சேர்க்கவும்",
        newCollectorPlaceholder: "சேகரிப்பாளர் பெயரை உள்ளிடவும் (எ.கா., ரமேஷ்)",
        saveCollectorBtn: "சுயவிவரத்தைச் சேமி",
        cancelAddCollectorBtn: "ரத்துசெய்",
        collectorProfileAdded: "புதிய சேகரிப்பாளர் சுயவிவரம் உருவாக்கப்பட்டுத் தேர்ந்தெடுக்கப்பட்டது.",
        collectorProfileNameRequired: "தயவுசெய்து சேகரிப்பாளர் பெயரை உள்ளிடவும்.",
        collectorProfileDuplicate: "இந்தப் பெயரில் ஏற்கனவே ஒரு சேகரிப்பாளர் சுயவிவரம் உள்ளது.",
        collectorOnlineShort: "ஆன்லைன்",
        collectorOfflineShort: "ஆஃப்லைன்",
        assignedToOtherError: "இந்த பிக்கப் கோரிக்கையை ஏற்கனவே வேறொரு சேகரிப்பாளர் ஏற்றுக்கொண்டார்.",
        feedbackAssignedOther: "இந்த பிக்கப் வேறொரு சேகரிப்பாளர் சுயவிவரத்திற்கு உரியது.",
        feedbackAlreadyRejected: "ஏற்க முடியாது: இந்த பிக்கப் கோரிக்கையை நீங்கள் ஏற்கனவே நிராகரித்துவிட்டீர்கள்.",
        statusUnmatched: "பொருத்தப்படவில்லை",
        unmatchedSavedNoBase: "கோரிக்கை இந்தச் சாதனத்தில் சேமிக்கப்பட்டது, ஆனால் இன்னும் எந்த சேகரிப்பாளரின் சேவை இடமும் சேமிக்கப்படவில்லை ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). அருகிலுள்ள சேகரிப்பாளர் தயாரானதும் பொருத்தப்படும்.",
        unmatchedSavedNoOnline: "கோரிக்கை இந்தச் சாதனத்தில் சேமிக்கப்பட்டது, ஆனால் இப்போது எந்த சேகரிப்பாளரும் ஆன்லைனில் இல்லை ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). அருகில் யாராவது ஆன்லைனில் வந்ததும் தோன்றும்.",
        unmatchedSavedNoEligible: "கோரிக்கை இந்தச் சாதனத்தில் சேமிக்கப்பட்டது, ஆனால் இப்போது {maxRadius} {kmUnit} சுற்றளவில் போதுமான இடவசதியுள்ள அருகிலுள்ள சேகரிப்பாளர் யாரும் இல்லை ({totalWeight} {kgUnit} • {estPrefix} ₹{est}).",
        statusHintUnmatchedNoBase: "இந்தச் சாதனத்தில் சேமிக்கப்பட்டது. அருகிலுள்ள சேகரிப்பாளர் சேவை இடத்தை அமைக்கக் காத்திருக்கிறது.",
        statusHintUnmatchedNoOnline: "இந்தச் சாதனத்தில் சேமிக்கப்பட்டது. சேகரிப்பாளர்கள் உள்ளனர், ஆனால் இப்போது யாரும் ஆன்லைனில் இல்லை.",
        statusHintUnmatchedNoEligible: "இந்தச் சாதனத்தில் சேமிக்கப்பட்டது. 1 கி.மீ.க்குள் உள்ள ஆன்லைன் சேகரிப்பாளர்களிடம் இப்போது போதிய இடமில்லை (40 கிலோ வரம்பு).",
        addressConfirmLabel: "உள்ளிடப்பட்ட பகுதி மற்றும் அடையாளம் பிடிக்கப்பட்ட GPS இருப்பிடத்துடன் ஒத்துப்போகிறது என்பதை உறுதிப்படுத்துகிறேன்.",
        addressConfirmNote: "வாடிக்கையாளர் உறுதிப்படுத்தல் மட்டுமே — உள்ளிடப்பட்ட உரை வரைபட முகவரிகளுடன் தானாகச் சரிபார்க்கப்படாது.",
        addressConfirmRequiredError: "சமர்ப்பிக்கும் முன் உள்ளிடப்பட்ட பகுதி மற்றும் அடையாளம் உங்கள் GPS இருப்பிடத்துடன் பொருந்துகிறது என்பதை உறுதிப்படுத்தவும்.",
        addressHiddenPlaceholder: "இந்த பிக்கப்பை நீங்கள் ஏற்கும் வரை முழு முகவரி மற்றும் அடையாளம் மறைக்கப்பட்டிருக்கும்",
        statusHintPendingAllDeclined: "அருகிலுள்ள கிடைக்கக்கூடிய சேகரிப்பாளர்கள் இப்போது இந்தக் கோரிக்கையை நிராகரித்துள்ளனர். வேறு அருகிலுள்ள சேகரிப்பாளர் கிடைத்தால் இது சேமிக்கப்பட்டு திறந்திருக்கும், அல்லது நீங்கள் இதை ரத்து செய்யலாம்.",
        assignedCollectorLabel: "ஒதுக்கப்பட்ட சேகரிப்பாளர்",
        loginCardTag: "டெமோ உள்நுழைவு",
        loginCardTitle: "தொலைபேசி எண்ணால் உள்நுழையவும்",
        loginDemoNotice: "முன்-பக்க டெமோ மட்டும் — OTP இத்திரையில் உருவகப்படுத்தப்படுகிறது. உண்மையான SMS அல்லது சர்வர் சரிபார்ப்பு இல்லை.",
        loginRoleLabel: "பங்கைத் தேர்ந்தெடுக்கவும்",
        loginPhoneLabel: "மொபைல் எண் (10 இலக்கங்கள்)",
        loginPhonePlaceholder: "10 இலக்க மொபைல் எண்ணை உள்ளிடவும்",
        sendOtpBtn: "டெமோ OTP அனுப்பு →",
        demoOtpBannerLabel: "டெமோ OTP (உருவகப்படுத்தப்பட்டது — SMS அனுப்பப்படவில்லை):",
        otpInputLabel: "6 இலக்க டெமோ OTP உள்ளிடவும்",
        otpInputPlaceholder: "6 இலக்க OTP உள்ளிடவும்",
        verifyOtpBtn: "சரிபார்த்து தொடரவும் →",
        resendOtpBtn: "டெமோ OTP மீண்டும் அனுப்பு",
        changePhoneRoleBtn: "எண் / பங்கை மாற்று",
        logoutBtn: "வெளியேறு",
        signedInCustomerLabel: "வாடிக்கையாளர்",
        signedInCollectorLabel: "சேகரிப்பாளர்",
        authInvalidPhoneError: "செல்லுபடியாகும் 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்.",
        authOtpSentInfo: "கீழே டெமோ OTP உருவாக்கப்பட்டுள்ளது. டாஷ்போர்டை திறக்க அதை உள்ளிடவும்.",
        authOtpRequiredError: "மேலே காட்டப்பட்டுள்ள 6 இலக்க டெமோ OTP-ஐ உள்ளிடவும்.",
        authOtpInvalidError: "தவறான டெமோ OTP. மேலே உள்ள குறியீட்டை சரிபார்க்கவும் அல்லது மீண்டும் அனுப்பவும்.",
        authOtpExpiredError: "OTP காலாவதியானது. புதிய OTP-ஐ கோரவும்.",
        authRoleGuardError: "இந்த செயலை செய்ய பொருத்தமான பங்கில் உள்நுழையவும்.",
        authOwnershipError: "உள்நுழைந்த உங்கள் கணக்கின் கோரிக்கைகளை மட்டுமே மாற்ற முடியும்.",
        otpCountdownLabel: "OTP காலாவதி நேரம்",
        otpExpiredTimerLabel: "காலாவதியானது",
        collectorTabHome: "முகப்பு",
        collectorTabLive: "ஆன்லைன் செல்க",
        collectorTabHistory: "வரலாறு",
        collectorHomeCtaTitle: "ஸ்கிராப் பிக்கப்பிற்கு தயாரா?",
        collectorHomeCtaDesc: "கீழே உங்கள் சேவை-அடிப்படை GPS இடம் சேமிக்கப்பட்டுள்ளதை உறுதிசெய்து, அருகிலுள்ள கோரிக்கைகளைப் பெற 'ஆன்லைன் செல்க' திறக்கவும்.",
        collectorOpenLiveBtn: "ஆன்லைன் சென்று பிக்கப்களைப் பார் →",
        optionalTag: "(விருப்பத்தேர்வு)",
        requiredGpsNote: "1 கிமீ பொருத்தத்திற்கு அவசியம்",
        defaultServiceBaseLabel: "GPS சேவை தளம்",
        baseGpsRequiredMessage: "உங்கள் சேவை-அடிப்படை இடத்தை அமைக்க முதலில் 'தற்போதைய இடத்தைப் பயன்படுத்து (GPS)' என்பதைத் தட்டவும்.",
        collectorStatusOnlineBadge: "ஆன்லைன் • அருகிலுள்ள கோரிக்கைகள் வருகின்றன",
        collectorStatusOfflineBadge: "ஆஃப்லைன் • வாடிக்கையாளர்களுக்குத் தெரியாது",
        liveSubFilterAll: "அனைத்தும் செயலில்",
        liveSubFilterNearby: "அருகிலுள்ள கோரிக்கைகள்",
        liveSubFilterTrips: "திட்டமிட்ட பயணங்கள்",
        incomingPopupTag: "புதிய அருகிலுள்ள கோரிக்கை",
        incomingPopupViewBtn: "ஆன்லைன் தாவலில் பார்",
        incomingPopupDismissBtn: "மூடு",
        weightPendingPickupLabel: "எடை நிலுவையில் – பிக்கப்பில் அளவிடப்படும்",
        selectMaterialsOnlyLabel: "பொருட்களைத் தேர்ந்தெடுக்கவும்",
        weighingNoticeTitle: "விலை மற்றும் எடை விவரம்",
        weighedAtPickupBadge: "பிக்கப்பில் எடை",
        weighingNoticePrompt: "மேலே ஒன்று அல்லது அதற்கு மேற்பட்ட பொருட்களைத் தேர்ந்தெடுக்கவும். இறுதித் தொகையைக் கணக்கிட சேகரிப்பாளர் பிக்கப் இடத்தில் எடை போடுவார்.",
        weighingNoticeDisclaimer: "முன்கூட்டியே மொத்த மதிப்பீட்டுத் தொகை காட்டப்படாது. இறுதித் தொகை உண்மையான எடை, இன்றைய கிலோ விலை மற்றும் தரத்தைப் பொறுத்தது.",
        addressLockedHint: "முகவரி மற்றும் அடையாளப் புலங்களைத் திறக்க முதலில் மேலே உங்கள் தற்போதைய GPS இடத்தைப் பதிவு செய்யவும்.",
        addressUnlockedHint: "GPS இடம் பதிவு செய்யப்பட்டது — இப்போது உங்கள் பிக்கப் முகவரி மற்றும் அடையாளத்தை உள்ளிடலாம்.",
        retryGpsBtn: "🔄 GPS இடத்தை மீண்டும் முயற்சிக்கவும்",
        successUnweighed: "உங்கள் பிக்கப் கோரிக்கை சமர்ப்பிக்கப்பட்டது! சேகரிப்பாளர் பிக்கப் இடத்தில் எடை போடுவார்.",
        unmatchedSavedNoBaseUnweighed: "கோரிக்கை இந்தச் சாதனத்தில் சேமிக்கப்பட்டது, ஆனால் இன்னும் எந்த சேகரிப்பாளரின் சேவை இடமும் சேமிக்கப்படவில்லை. அருகில் பொருந்தியதும் சேகரிப்பாளர் பிக்கப்பில் எடை போடுவார்.",
        unmatchedSavedNoOnlineUnweighed: "கோரிக்கை இந்தச் சாதனத்தில் சேமிக்கப்பட்டது, ஆனால் இப்போது எந்த சேகரிப்பாளரும் ஆன்லைனில் இல்லை. அருகில் யாராவது ஆன்லைனில் வந்ததும் தோன்றும்.",
        unmatchedSavedNoEligibleUnweighed: "கோரிக்கை இந்தச் சாதனத்தில் சேமிக்கப்பட்டது, ஆனால் இப்போது {maxRadius} {kmUnit}-க்குள் எடை இடப்படாத பிக்கப்பை ஏற்க அருகிலுள்ள சேகரிப்பாளர் யாரும் இல்லை.",
        feedbackActiveUnweighedLimit: "ஏற்க முடியாது: உங்களிடம் ஏற்கனவே செயலில் உள்ள எடை இடப்படாத பிக்கப் உள்ளது. மற்றொரு எடை இடப்படாத கோரிக்கையை ஏற்கும் முன் அதை எடைபோட்டு முடிக்கவும்.",
        feedbackCapacityFullUnweighed: "ஏற்க முடியாது: வாகனம் ஏற்கனவே {currentLoad} {kgUnit} / {max} {kgUnit} திறனில் உள்ளது.",
        feedbackAcceptedUnweighed: "பிக்கப் ஏற்கப்பட்டது! பிக்கப் இடத்தில் எடை அளவிடப்படும் (மற்றொரு எடை இடப்படாத கோரிக்கையை ஏற்கும் முன் இதை முடிக்கவும்).",
        pooledUnweighedLimitError: "ஒரே நேரத்தில் எடை இடப்படாத ஒரு பிக்கப் மட்டுமே அனுமதிக்கப்படும் (செயலில் உள்ள பிக்கப் மற்றும் தேர்ந்தெடுத்த பயண நிறுத்தங்கள் உட்பட).",
        unweighedActiveLoadNote: "+ எடை இடாத பிக்கப்",
        completeCapacityExceededError: "முடிக்க முடியாது: உண்மையான எடை சேர்த்தால் செயலில் உள்ள பயண சுமை {projected} {kgUnit} ஆகிறது, இது {max} {kgUnit} வாகனத் திறனை விட அதிகம்.",
        demoEntryTag: "போட்டி சோதனைக் களம்",
        demoEntryBtn: "🏆 போட்டி டெமோ பயன்முறையைத் திறக்கவும்",
        demoPreviewTitle: "போட்டி டெமோ பயன்முறை தயார்",
        demoPreviewDesc: "தற்காலிக அமர்வு சேமிப்பகத்தில் 3 மாதிரி கோரிக்கைகளுடன் வாடிக்கையாளர் மற்றும் சேகரிப்பாளர் செயல்பாடுகளைப் பாருங்கள். இயல்பான OTP மற்றும் சேமித்த பதிவுகள் மாறாது.",
        demoOtpSkipBtn: "OTP இன்றி டெமோ டாஷ்போர்டைத் திற →",
        demoExitPreviewBtn: "இயல்பான OTP உள்நுழைவுக்குத் திரும்பு",
        demoBannerTag: "போட்டி டெமோ பயன்முறை",
        demoBannerNotice: "மாதிரி தரவுடன் தனிப்பட்ட அமர்வு-மட்டும் சோதனைக் களம். சேமிக்கப்பட்ட பதிவுகள் மாறாது.",
        demoSwitchToCollectorBtn: "டெமோ சேகரிப்பாளருக்கு மாறு",
        demoSwitchToCustomerBtn: "டெமோ வாடிக்கையாளருக்கு மாறு",
        demoResetBtn: "டெமோ தரவை மீட்டமை",
        demoExitBtn: "டெமோ பயன்முறையிலிருந்து வெளியேறு",
        demoSampleBadge: "மாதிரி",
        demoGoOnlinePrompt: "டெமோ தயார் — 3 அருகிலுள்ள மாதிரி பிக்கப் கோரிக்கைகளைக் காண மேலே 'ஆன்லைனில் செல்லவும்' என்பதைக் கிளிக் செய்யவும்.",
        demoSampleBaseLabel: "டெமோ சேவை தளம்",
        demoSampleLoc1: "மாதிரி பிக்கப் இடம் 1",
        demoSampleLandmark1: "மாதிரி அடையாளம் A",
        demoSampleLoc2: "மாதிரி பிக்கப் இடம் 2",
        demoSampleLandmark2: "மாதிரி அடையாளம் B",
        demoSampleLoc3: "மாதிரி பிக்கப் இடம் 3",
        demoSampleLandmark3: "மாதிரி அடையாளம் C",
        demoResetSuccessFeedback: "டெமோ மாதிரி தரவு மீட்டமைக்கப்பட்டது (ஆன்லைனில் சென்றவுடன் 3 மாதிரி கோரிக்கைகள் தயார்).",
        demoStorageErrorFeedback: "இந்த உலாவியில் தற்காலிக டெமோ அமர்வு சேமிப்பகத்தைத் தொடங்க முடியவில்லை."
    },

    te: {
        getStarted: "ప్రారంభించండి →",
        heroTitle: "మీ పాత వస్తువులకు కొత్త జీవితాన్ని ఇవ్వండి.",
        heroDescription: "సమీపంలోని సేకరణదారులతో కనెక్ట్ అయి పికప్ బుక్ చేయండి.",
        journeyTitle: "పాత వస్తువుల నుండి మంచి రేపటి వైపు.",
        customerRole: "నేను కస్టమర్",
        collectorRole: "నేను కలెక్టర్",
        customerTitle: "ScrapConnect కు స్వాగతం!",
        collectorTitle: "కలెక్టర్‌కు స్వాగతం!",
        schedulePickup: "స్క్రాప్ పికప్ బుక్ చేయండి",
        selectMaterial: "స్క్రాప్ రకాన్ని ఎంచుకోండి",
        weightLabel: "సుమారు బరువు (కిలోలు)",
        locationLabel: "పికప్ స్థలం",
        landmarkLabel: "దగ్గరలోని గుర్తు",
        submitRequest: "పికప్ అభ్యర్థన పంపండి →",
        scrapPrices: "నేటి అంచనా స్క్రాప్ ధరలు",
        availability: "నా అందుబాటు",
        goOnline: "ఆన్‌లైన్‌లోకి వెళ్లండి",
        goOffline: "ఆఫ్‌లైన్‌లోకి వెళ్లండి",
        nearbyRequests: "సమీప అభ్యర్థనలు",
        noRequests: "ఇంకా పికప్ అభ్యర్థనలు లేవు",
        backHome: "← హోమ్‌కు తిరిగి వెళ్లండి",
        success: "మీ పికప్ అభ్యర్థన విజయవంతంగా పంపబడింది!",
        error: "దయచేసి అన్ని వివరాలను సరిగ్గా నమోదు చేయండి.",
        payoutPreviewLabel: "అంచనా మొత్తం",
        payoutPrompt: "అంచనా చూడటానికి రకాన్ని ఎంచుకుని బరువు నమోదు చేయండి.",
        payoutDisclaimer: "ఇది కేవలం అంచనా మాత్రమే. తుది మొత్తం అసలు తూకం మరియు నాణ్యతపై ఆధారపడి ఉంటుంది.",
        payoutCapacityNote: "గమనిక: ఇది ఒక ట్రిప్ 40 కిలోల సామర్థ్యాన్ని మించి ఉంది.",
        duplicateError: "ఈ పికప్ అభ్యర్థన ఇప్పటికే పెండింగ్‌లో ఉంది.",
        cancelSuccess: "పికప్ అభ్యర్థన రద్దు చేయబడింది.",
        yourRequests: "నా పికప్ అభ్యర్థనలు",
        customerNoRequests: "మీరు పంపిన పికప్ అభ్యర్థనలు మరియు స్థితి వివరాలు ఇక్కడ కనిపిస్తాయి.",
        estimateSubjectNote: "తూకం & నాణ్యతపై ఆధారితం",
        statusHintPending: "సమీప కలెక్టర్ అంగీకరించడానికి వేచి ఉంది.",
        statusHintAccepted: "కలెక్టర్ అంగీకరించారు — పికప్ షెడ్యూల్ అయింది.",
        statusHintCompleted: "పికప్ పూర్తయింది.",
        statusHintRejected: "కలెక్టర్ తిరస్కరించారు. మీరు కొత్త అభ్యర్థన పంపవచ్చు.",
        statusHintCancelled: "మీరు రద్దు చేశారు.",
        selectMaterialsLabel: "స్క్రాప్ రకాలు & సుమారు బరువులు",
        chooseMaterial: "రకాన్ని ఎంచుకోండి",
        addMaterialBtn: "+ మరో రకాన్ని జోడించండి",
        totalWeightLabel: "మొత్తం బరువు",
        mixedScrapLabel: "మిశ్రమ స్క్రాప్",
        selectForPool: "ట్రిప్ కోసం ఎంచుకోండి",
        acceptPooledBtn: "ప్రణాళికాబద్ధమైన ట్రిప్ సృష్టించండి",
        clearSelectionBtn: "క్లియర్",
        pooledBatchNote: "ప్రణాళికాబద్ధమైన ట్రిప్ సృష్టించడం వల్ల ఎంచుకున్న అభ్యర్థనలు స్టాప్ క్రమంలో కలిసి ఆమోదించబడతాయి (రూట్ మ్యాపింగ్/ETA పెండింగ్).",
        plannedTripsTag: "ప్రణాళికాబద్ధమైన ట్రిప్‌లు",
        plannedTripsTitle: "నా ప్రణాళికాబద్ధమైన పికప్ ట్రిప్‌లు",
        noPlannedTrips: "ఇంకా ప్రణాళికాబద్ధమైన ట్రిప్‌లు లేవు. ట్రిప్ సృష్టించడానికి క్రింది పెండింగ్ అభ్యర్థనలను ఎంచుకోండి.",
        startPickupBtn: "ఈ పికప్ ప్రారంభించండి",
        releaseBtn: "పెండింగ్‌కు తిరిగి పంపండి",
        etaPendingNote: "ETA: రూట్ మ్యాపింగ్ పెండింగ్",
        pickupStartedLabel: "పికప్ ప్రారంభమైంది",
        cutoffBlockedMsg: "ఈ పికప్ ఇప్పటికే ప్రారంభమైనందున ఇకపై రద్దు చేయలేరు.",
        cancelAcceptedHint: "పికప్ ప్రారంభమయ్యే వరకు మీరు రద్దు చేయవచ్చు.",
        moveUpLabel: "పైకి జరపండి",
        moveDownLabel: "కిందికి జరపండి",
        pickupCoordsLabel: "పికప్ GPS స్థానం (1 కి.మీ పరిధిలో మ్యాచింగ్ కోసం)",
        useGpsBtn: "📍 ప్రస్తుత స్థానాన్ని ఉపయోగించండి (GPS)",
        invalidCoordsError: "1 కి.మీ లోపు సమీప కలెక్టర్లు మీ అభ్యర్థనను చూసేలా పంపే ముందు దయచేసి 'ప్రస్తుత స్థానాన్ని ఉపయోగించండి (GPS)' నొక్కండి.",
        gpsLocating: "మీ ప్రస్తుత GPS స్థానాన్ని పొందుతోంది...",
        gpsSuccess: "ప్రస్తుత GPS స్థానం నమోదైంది.",
        gpsDenied: "స్థాన అనుమతి నిరాకరించబడింది. దయచేసి మీ బ్రౌజర్‌లో స్థాన అనుమతిని ఆన్ చేసి 'ప్రస్తుత స్థానాన్ని ఉపయోగించండి (GPS)' నొక్కండి.",
        gpsUnavailable: "మీ ప్రస్తుత GPS స్థానాన్ని పొందలేకపోయాము. దయచేసి పరికర స్థాన సెట్టింగ్‌లను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",
        gpsUnsupported: "ఈ బ్రౌజర్‌లో GPS స్థానం అందుబాటులో లేదు. 1 కి.మీ మ్యాచింగ్ కోసం బ్రౌజర్ స్థాన అనుమతి అవసరం.",
        serviceBaseTitle: "సర్వీస్-బేస్ స్థానం",
        serviceBaseSubtitle: "1 కి.మీ పరిధిలో కస్టమర్ అభ్యర్థనలను చూడటానికి స్థిరమైన బేస్ స్థానాన్ని సెట్ చేయండి.",
        baseLabelInput: "బేస్ ప్రాంతం / స్థలం పేరు",
        saveBaseBtn: "బేస్ స్థానాన్ని సేవ్ చేయండి",
        editBaseBtn: "బేస్ స్థానాన్ని మార్చండి",
        cancelBaseEditBtn: "రద్దు చేయండి",
        baseNotSetShort: "సెట్ చేయలేదు",
        radiusMatchingNote: "1 కి.మీ హావర్‌సైన్ పరిధి మ్యాచింగ్",
        baseRequiredMessage: "నా సర్వీస్-బేస్ స్థానాన్ని ఎంచుకోండి",
        baseSavedMessage: "సర్వీస్-బేస్ స్థానం సేవ్ చేయబడింది. 1 కి.మీ లోపు సమీప అభ్యర్థనలు చూపబడుతున్నాయి.",
        baseInvalidMessage: "దయచేసి బేస్ స్థలం పేరు నమోదు చేసి ముందుగా 'ప్రస్తుత స్థానాన్ని ఉపయోగించండి (GPS)' నొక్కండి.",
        kmAwayLabel: "కి.మీ దూరంలో",
        noNearbyWithinRadius: "మీ సేవ్ చేసిన సర్వీస్-బేస్ స్థానానికి 1 కి.మీ లోపు పికప్ అభ్యర్థనలు లేవు.",
        heroTitleLead: "మీ పాత వస్తువులకు",
        heroTitleAccent: "కొత్త జీవితాన్ని ఇవ్వండి.",
        tag: "♻ స్మార్ట్ రీసైక్లింగ్ ప్లాట్‌ఫారమ్",
        heroNote: "🌱 సరళం. స్మార్ట్. సుస్థిరం.",
        pageTitle: "ScrapConnect | స్మార్ట్ స్క్రాప్ సేకరణ",
        footerText: "© 2026 ScrapConnect | రీసైక్లింగ్‌ను సులభతరం చేస్తోంది 🌱",
        heroCardTag: "స్మార్ట్ పికప్",
        heroCardTitle: "పికప్ ఇప్పుడు సులభం",
        heroCardLive: "● లైవ్",
        heroCardPickupTag: "మీ పికప్",
        heroCardScrapDesc: "మిశ్రమ రీసైకిల్ స్క్రాప్",
        heroCardWeight: "15 కిలోలు",
        heroCardCollector: "సమీప కలెక్టర్",
        heroCardReady: "పికప్‌కు సిద్ధం",
        heroCardFooter: "పరిశుభ్రమైన పరిసరాలు ఇక్కడి నుంచే మొదలవుతాయి.",
        ourProcess: "మా ప్రక్రియ",
        journeyDescription: "బాధ్యతాయుత రీసైక్లింగ్ వైపు సులభమైన ప్రయాణం.",
        doorstep: "మీ ఇంటి వద్ద",
        doorstepText: "మీ స్క్రాప్ పికప్ అభ్యర్థనను పంపండి.",
        nearbyCollector: "సమీప కలెక్టర్",
        collectorText: "స్థానిక సేకరణదారులతో కనెక్ట్ అవ్వండి.",
        recycling: "రీసైక్లింగ్",
        recyclingText: "రీసైకిల్ చేయగల వస్తువులకు మరో జీవితాన్ని ఇవ్వండి.",
        whatWeCollect: "మేము సేకరించేవి",
        materialsTitle: "ప్రతి వస్తువుకూ రెండో అవకాశం ఉంది.",
        materialsDescription: "సాధారణ రీసైకిల్ చేయగల వస్తువులను చూడండి.",
        paper: "కాగితం",
        cardboard: "కార్డ్‌బోర్డ్",
        plastic: "ప్లాస్టిక్",
        metal: "లోహం",
        iron: "ఇనుము",
        otherMetal: "ఇతర లోహం",
        whyUs: "ఎందుకు ScrapConnect?",
        whyTitle: "ప్రజల కోసం రూపొందించబడింది. ప్రకృతి నుండి ప్రేరణ పొందింది.",
        nearbyMatching: "సమీప మ్యాచింగ్",
        nearbyMatchingText: "అందుబాటులో ఉన్న స్థానిక కలెక్టర్లతో కస్టమర్లను కలుపుతుంది.",
        flexiblePickups: "సౌకర్యవంతమైన పికప్‌లు",
        flexiblePickupsText: "వ్యక్తిగత పికప్‌లు లేదా అనుకూలమైన పూల్డ్ ట్రిప్‌లను ఎంచుకోండి.",
        multipleLanguages: "బహుళ భాషలు",
        multipleLanguagesText: "మరింత మంది భారతీయ వినియోగదారులకు ప్లాట్‌ఫారమ్‌ను అందుబాటులోకి తెస్తుంది.",
        lowData: "తక్కువ డేటా వినియోగం",
        lowDataText: "అనవసర ఇంటర్నెట్ ఖర్చును తగ్గించడానికి రూపొందించబడింది.",
        customerPanel: "కస్టమర్ ప్యానెల్",
        customerWelcome: "మీ రీసైకిల్ చేయగల వ్యర్థాలను విలువైనదిగా మార్చుకోండి.",
        requestDescription: "మీరు ఏమి రీసైకిల్ చేయాలనుకుంటున్నారో మాకు చెప్పండి.",
        samplePrices: "కిలోకు నమూనా డెమో ధరలు.",
        priceNote: "ఇవి ప్రదర్శన కోసం ఇచ్చిన నమూనా ధరలు మాత్రమే. తుది ధరలు వస్తువు నాణ్యత మరియు బరువుపై ఆధారపడి ఉంటాయి.",
        requestTrackerTag: "అభ్యర్థన ట్రాకర్",
        collectorPanel: "కలెక్టర్ ప్యానెల్",
        collectorWelcome: "సమీప స్క్రాప్ పికప్ అవకాశాలను కనుగొనండి.",
        availabilityDescription: "మీరు ఎప్పుడు అందుబాటులో ఉన్నారో సమీప కస్టమర్లకు తెలియజేయండి.",
        vehicleCapacity: "వాహన సామర్థ్యం",
        pickupRequests: "పికప్ అభ్యర్థనలు",
        pickupOpportunities: "పికప్ అవకాశాలు",
        newRequests: "కొత్త సమీప అభ్యర్థనలు ఇక్కడ కనిపిస్తాయి.",
        materialSelectAria: "స్క్రాప్ వస్తువు",
        weightPlaceholder: "బరువు (కిలోలు)",
        weightAria: "సుమారు బరువు (కిలోలు)",
        removeMaterialTitle: "వస్తువును తొలగించండి",
        locationPlaceholder: "మీ ప్రాంతం లేదా కాలనీ నమోదు చేయండి",
        landmarkPlaceholder: "సమీపంలోని గుర్తును నమోదు చేయండి",
        baseLabelPlaceholder: "ఉదా. అడాజన్ డిపో",
        kgUnit: "కిలోలు",
        estPrefix: "అంచనా",
        statusPending: "పెండింగ్‌లో ఉంది",
        statusAccepted: "ఆమోదించబడింది",
        statusRejected: "తిరస్కరించబడింది",
        statusCompleted: "పూర్తయింది",
        statusCancelled: "రద్దు చేయబడింది",
        tripStatusPlanned: "ప్రణాళికాబద్ధం",
        tripStatusInProgress: "కొనసాగుతోంది",
        tripStatusCompleted: "పూర్తయింది",
        acceptBtn: "ఆమోదించండి",
        rejectBtn: "తిరస్కరించండి",
        completeBtn: "పూర్తయినట్లు గుర్తించండి",
        cancelBtn: "రద్దు చేయండి",
        nearLabel: "సమీపంలో",
        requestedAtLabel: "అభ్యర్థించిన సమయం",
        justNowLabel: "ఇప్పుడే",
        tripPrefix: "ట్రిప్",
        stopLabel: "స్టాప్",
        ofLabel: "లో",
        stopsUnit: "స్టాప్(లు)",
        activeLoadLabel: "క్రియాశీల లోడ్",
        totalLabel: "మొత్తం",
        availableCountLabel: "అందుబాటులో",
        loadedCountLabel: "లోడ్ అయింది",
        selectedCountLabel: "ఎంచుకోబడింది",
        projectedLoadLabel: "అంచనా లోడ్",
        projectedCapacityError: "అంచనా లోడ్ ({projected} {kgUnit}) {max} {kgUnit} వాహన సామర్థ్యాన్ని మించి ఉంది.",
        feedbackOnlineFirstAccept: "పికప్ అభ్యర్థనలను ఆమోదించే ముందు దయచేసి ఆన్‌లైన్‌లోకి వెళ్లండి.",
        feedbackOutsideRadius: "ఆమోదించలేము: అభ్యర్థన మీ 1 కి.మీ సేవా పరిధి వెలుపల ఉంది.",
        feedbackCapacityExceededSingle: "ఆమోదించలేము: {reqWeight} {kgUnit} బరువు {max} {kgUnit} వాహన సామర్థ్యాన్ని మించి ఉంది (ప్రస్తుతం {currentLoad} {kgUnit} లోడ్ అయింది).",
        feedbackAcceptedSingle: "పికప్ ఆమోదించబడింది ({nextLoad} {kgUnit} / {max} {kgUnit} లోడ్ అయింది).",
        feedbackOnlineFirstTrip: "ప్రణాళికాబద్ధమైన ట్రిప్ సృష్టించే ముందు దయచేసి ఆన్‌లైన్‌లోకి వెళ్లండి.",
        feedbackTripCancelledUnavailable: "ట్రిప్ సృష్టి రద్దు చేయబడింది: ఎంచుకున్న ఒకటి లేదా అంతకంటే ఎక్కువ అభ్యర్థనలు 1 కి.మీ లోపు ఇకపై పెండింగ్‌లో లేవు. ఏ అభ్యర్థనా ఆమోదించబడలేదు.",
        feedbackTripCancelledCapacity: "ట్రిప్ సృష్టి రద్దు చేయబడింది: {batchWeight} {kgUnit} బరువు {max} {kgUnit} వాహన సామర్థ్యాన్ని మించి ఉంది (ప్రస్తుతం {currentLoad} {kgUnit} లోడ్ అయింది). ఏ అభ్యర్థనా ఆమోదించబడలేదు.",
        feedbackTripCreated: "{tripLabel} సృష్టించబడింది — {count} {stopsUnit}, {batchWeight} {kgUnit} ({nextLoad} {kgUnit} / {max} {kgUnit} లోడ్ అయింది).",
        feedbackPickupStarted: "ఈ కస్టమర్ కోసం పికప్ ప్రారంభమైంది. ఈ స్టాప్‌కు రద్దు చేయడం ఇప్పుడు లాక్ చేయబడింది.",
        feedbackReleasedToPending: "పూర్తి కాని అభ్యర్థన తిరిగి పెండింగ్‌కు పంపబడింది.",
        feedbackTripOrderUpdated: "ట్రిప్ స్టాప్ క్రమం నవీకరించబడింది.",
        feedbackRequestRejected: "పికప్ అభ్యర్థన తిరస్కరించబడింది.",
        feedbackRequestCompleted: "పికప్ పూర్తయినట్లు గుర్తించబడింది. వాహన సామర్థ్యం నవీకరించబడింది.",
        feedbackCollectorOnline: "మీరు ఇప్పుడు ఆన్‌లైన్‌లో ఉన్నారు మరియు పికప్‌లను ఆమోదించడానికి సిద్ధంగా ఉన్నారు.",
        feedbackCollectorOffline: "మీరు ఇప్పుడు ఆఫ్‌లైన్‌లో ఉన్నారు.",
        kmUnit: "కి.మీ",
        serviceBaseUnavailableError: "స్థాన ధృవీకరణ అవసరం: కలెక్టర్ సర్వీస్-బేస్ GPS స్థానం ఇంకా సేవ్ చేయబడనందున మీ 1 కి.మీ అర్హతను ధృవీకరించలేము.",
        outOfRadiusError: "పికప్ అభ్యర్థన నిరోధించబడింది: మీ GPS స్థానం {distance} {kmUnit} దూరంలో ఉంది, ఇది మా {maxRadius} {kmUnit} సేవా పరిధి వెలుపల ఉంది.",
        feedbackLocationVerificationRequired: "స్థాన ధృవీకరణ అవసరం: దయచేసి ముందుగా మీ సర్వీస్-బేస్ GPS స్థానాన్ని సేవ్ చేయండి.",
        feedbackRequestCoordsMissing: "ఆమోదించలేము: 1 కి.మీ ధృవీకరణ కోసం ఈ అభ్యర్థనలో చెల్లుబాటు అయ్యే కస్టమర్ GPS కోఆర్డినేట్లు లేవు.",
        earningsTag: "సంపాదన సారాంశం",
        earningsSummaryTitle: "ధృవీకరించబడిన సంపాదన & సేకరణలు",
        totalEarningsLabel: "మొత్తం సంపాదన",
        totalEarningsHint: "ధృవీకరించబడిన చెల్లించిన + పెండింగ్",
        paidAmountLabel: "చెల్లించిన మొత్తం",
        pendingAmountLabel: "పెండింగ్ మొత్తం",
        todaysEarningsLabel: "నేటి సంపాదన",
        totalScrapCollectedLabel: "సేకరించిన మొత్తం స్క్రాప్",
        completedPickupsCountLabel: "పూర్తయిన పికప్‌లు",
        collectionHistoryTag: "సేకరణ చరిత్ర",
        collectionHistoryTitle: "పూర్తయిన పికప్‌లు & చెల్లింపులు",
        historyFilterLabel: "ఫిల్టర్",
        historyFilterAll: "అన్ని పూర్తయినవి",
        paymentPaid: "చెల్లించబడింది",
        paymentPending: "పెండింగ్",
        historyFilterLegacy: "పాత అంచనాలు",
        completeModalTag: "ధృవీకరించబడిన సేకరణ",
        completeModalTitle: "పికప్ పూర్తి చేసి అసలు బరువు నమోదు చేయండి",
        closeBtnTitle: "మూసివేయండి",
        actualTotalWeightLabel: "అసలు మొత్తం బరువు",
        calculatedFinalLabel: "లెక్కించిన మొత్తం",
        finalAmountInputLabel: "తుది మొత్తం (₹) — నాణ్యతకు అనుగుణంగా మార్చవచ్చు",
        finalAmountPlaceholder: "తుది మొత్తం (₹)",
        paymentStatusLabel: "చెల్లింపు స్థితి",
        choosePaymentStatus: "చెల్లింపు స్థితిని ఎంచుకోండి",
        confirmCompleteBtn: "నిర్ధారించి పికప్ సేవ్ చేయండి",
        earningsLegacyCountNote: "+{count} పాత అంచనా(లు) సంపాదన నుండి మినహాయించబడ్డాయి",
        noCollectionHistory: "ఈ ఫిల్టర్‌కు సరిపోయే పూర్తయిన పికప్‌లు ఇంకా లేవు.",
        historicalEstimateBadge: "పాత అంచనా (ధృవీకరించనిది)",
        historicalEstimateNote: "బరువు/మొత్తం ధృవీకరణకు ముందరి అంచనా — సంపాదనలో లెక్కించబడదు.",
        actualWeightLabel: "అసలు బరువు",
        estimatedWeightShortLabel: "అంచనా బరువు",
        finalAmountBadgeLabel: "తుది",
        completedAtLabel: "పూర్తయిన సమయం",
        markPaidBtn: "చెల్లించినట్లు గుర్తించండి",
        completeModalEstPrefix: "అంచనా",
        customerEstLabel: "కస్టమర్ అంచనా",
        completeWeightInvalidError: "దయచేసి ప్రతి వస్తువుకు చెల్లుబాటు అయ్యే పాజిటివ్ అసలు బరువును నమోదు చేయండి.",
        completeFinalAmountInvalidError: "దయచేసి చెల్లుబాటు అయ్యే తుది మొత్తాన్ని (0 లేదా అంతకంటే ఎక్కువ) నమోదు చేయండి.",
        completePaymentStatusError: "పూర్తి చేసే ముందు దయచేసి 'చెల్లించబడింది' లేదా 'పెండింగ్' ఎంచుకోండి.",
        feedbackPaymentMarkedPaid: "చెల్లింపు స్థితి 'చెల్లించబడింది'గా నవీకరించబడింది.",
        collectorProfileTitle: "సేకరణదారు ప్రొఫైల్",
        collectorProfileDesc: "ఈ బ్రౌజర్‌లో సిమ్యులేట్ చేసిన సేకరణదారు ఖాతాల మధ్య మారండి లేదా కొత్త ప్రొఫైల్‌ని సృష్టించండి.",
        collectorProfileLabel: "క్రియాశీల సేకరణదారు",
        addCollectorBtn: "+ సేకరణదారుని జోడించు",
        newCollectorPlaceholder: "సేకరణదారు పేరును నమోదు చేయండి (ఉదా., రమేష్)",
        saveCollectorBtn: "ప్రొఫైల్ సేవ్ చేయి",
        cancelAddCollectorBtn: "రద్దు చేయి",
        collectorProfileAdded: "కొత్త సేకరణదారు ప్రొఫైల్ సృష్టించబడింది మరియు ఎంచుకోబడింది.",
        collectorProfileNameRequired: "దయచేసి సేకరణదారు పేరును నమోదు చేయండి.",
        collectorProfileDuplicate: "ఈ పేరుతో సేకరణదారు ప్రొఫైల్ ఇప్పటికే ఉంది.",
        collectorOnlineShort: "ఆన్‌లైన్",
        collectorOfflineShort: "ఆఫ్‌లైన్",
        assignedToOtherError: "ఈ పికప్ అభ్యర్థనను ఇప్పటికే మరొక సేకరణదారు అంగీకరించారు.",
        feedbackAssignedOther: "ఈ పికప్ మరొక సేకరణదారు ప్రొఫైల్‌కు చెందినది.",
        feedbackAlreadyRejected: "ఆమోదించలేము: మీరు ఈ పికప్ అభ్యర్థనను ఇప్పటికే తిరస్కరించారు.",
        statusUnmatched: "సరిపోలలేదు",
        unmatchedSavedNoBase: "అభ్యర్థన ఈ పరికరంలో సేవ్ చేయబడింది, కానీ ఇంకా ఏ సేకరణదారు సేవా స్థానం సేవ్ చేయబడలేదు ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). సమీప సేకరణదారు సిద్ధంగా ఉన్నప్పుడు సరిపోలుతుంది.",
        unmatchedSavedNoOnline: "అభ్యర్థన ఈ పరికరంలో సేవ్ చేయబడింది, కానీ ప్రస్తుతం ఏ సేకరణదారు ఆన్‌లైన్‌లో లేరు ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). సమీపంలో ఎవరైనా ఆన్‌లైన్‌లోకి వచ్చినప్పుడు కనిపిస్తుంది.",
        unmatchedSavedNoEligible: "అభ్యర్థన ఈ పరికరంలో సేవ్ చేయబడింది, కానీ ప్రస్తుతం {maxRadius} {kmUnit} లోపు తగినంత సామర్థ్యం ఉన్న సమీప సేకరణదారు అందుబాటులో లేరు ({totalWeight} {kgUnit} • {estPrefix} ₹{est}).",
        statusHintUnmatchedNoBase: "ఈ పరికరంలో సేవ్ చేయబడింది. సమీప సేకరణదారు తమ సేవా స్థానాన్ని సెట్ చేయడానికి వేచి ఉంది.",
        statusHintUnmatchedNoOnline: "ఈ పరికరంలో సేవ్ చేయబడింది. సేకరణదారులు ఉన్నారు, కానీ ప్రస్తుతం ఎవరూ ఆన్‌లైన్‌లో లేరు.",
        statusHintUnmatchedNoEligible: "ఈ పరికరంలో సేవ్ చేయబడింది. 1 కి.మీ లోపు ఉన్న ఆన్‌లైన్ సేకరణదారుల వద్ద ప్రస్తుతం తగినంత ఖాళీ (40 కిలోల పరిమితి) లేదు.",
        addressConfirmLabel: "నమోదు చేసిన ప్రాంతం మరియు ల్యాండ్‌మార్క్ క్యాప్చర్ చేసిన GPS స్థానానికి సరిపోలుతున్నాయని నేను నిర్ధారిస్తున్నాను.",
        addressConfirmNote: "కస్టమర్ నిర్ధారణ మాత్రమే — నమోదు చేసిన చిరునామా మ్యాప్‌తో స్వయంచాలకంగా తనిఖీ చేయబడదు.",
        addressConfirmRequiredError: "సమర్పించే ముందు దయచేసి మీరు నమోదు చేసిన ప్రాంతం మరియు ల్యాండ్‌మార్క్ మీ GPS స్థానానికి సరిపోలుతున్నాయని నిర్ధారించండి.",
        addressHiddenPlaceholder: "మీరు ఈ పికప్‌ను అంగీకరించే వరకు పూర్తి చిరునామా మరియు ల్యాండ్‌మార్క్ దాచబడతాయి",
        statusHintPendingAllDeclined: "సమీపంలోని అందుబాటులో ఉన్న సేకరణదారులు ప్రస్తుతానికి ఈ అభ్యర్థనను తిరస్కరించారు. మరొక సమీప సేకరణదారు అందుబాటులోకి వస్తే ఇది సేవ్ చేయబడి తెరిచి ఉంటుంది, లేదా మీరు దీన్ని రద్దు చేయవచ్చు.",
        assignedCollectorLabel: "నియమించబడిన సేకరణదారు",
        loginCardTag: "డెమో లాగిన్",
        loginCardTitle: "ఫోన్ నంబర్‌తో సైన్ ఇన్ చేయండి",
        loginDemoNotice: "ఫ్రంట్‌ఎండ్ డెమో మాత్రమే — OTP ఈ స్క్రీన్‌లోనే సిమ్యులేట్ అవుతుంది. నిజమైన SMS లేదా సర్వర్ ధృవీకరణ లేదు.",
        loginRoleLabel: "పాత్రను ఎంచుకోండి",
        loginPhoneLabel: "మొబైల్ నంబర్ (10 అంకెలు)",
        loginPhonePlaceholder: "10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి",
        sendOtpBtn: "డెమో OTP పంపండి →",
        demoOtpBannerLabel: "డెమో OTP (సిమ్యులేటెడ్ — SMS పంపబడలేదు):",
        otpInputLabel: "6 అంకెల డెమో OTP నమోదు చేయండి",
        otpInputPlaceholder: "6 అంకెల OTP నమోదు చేయండి",
        verifyOtpBtn: "ధృవీకరించి కొనసాగండి →",
        resendOtpBtn: "డెమో OTP మళ్లీ పంపండి",
        changePhoneRoleBtn: "నంబర్ / పాత్ర మార్చండి",
        logoutBtn: "లాగౌట్",
        signedInCustomerLabel: "కస్టమర్",
        signedInCollectorLabel: "సేకరణదారు",
        authInvalidPhoneError: "దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.",
        authOtpSentInfo: "కింద డెమో OTP చూపబడింది. డ్యాష్‌బోర్డ్ తెరవడానికి దాన్ని నమోదు చేయండి.",
        authOtpRequiredError: "దయచేసి పైన చూపిన 6 అంకెల డెమో OTP నమోదు చేయండి.",
        authOtpInvalidError: "తప్పు డెమో OTP. పైన చూపిన కోడ్‌ను తనిఖీ చేయండి లేదా మళ్లీ పంపండి.",
        authOtpExpiredError: "OTP గడువు ముగిసింది. దయచేసి కొత్త OTP కోసం అభ్యర్థించండి.",
        authRoleGuardError: "ఈ చర్య చేయడానికి దయచేసి సరైన పాత్రతో లాగిన్ అవ్వండి.",
        authOwnershipError: "మీరు సైన్ ఇన్ చేసిన ఖాతా అభ్యర్థనలను మాత్రమే మార్చగలరు.",
        otpCountdownLabel: "OTP మిగిలిన సమయం",
        otpExpiredTimerLabel: "గడువు ముగిసింది",
        collectorTabHome: "హోమ్",
        collectorTabLive: "ఆన్‌లైన్ వెళ్ళండి",
        collectorTabHistory: "చరిత్ర",
        collectorHomeCtaTitle: "స్క్రాప్ పికప్‌కు సిద్ధంగా ఉన్నారా?",
        collectorHomeCtaDesc: "కింద మీ సర్వీస్-బేస్ GPS స్థానం సేవ్ చేయబడిందని నిర్ధారించి, దగ్గరి అభ్యర్థనలు పొందడానికి 'ఆన్‌లైన్ వెళ్ళండి' తెరవండి.",
        collectorOpenLiveBtn: "ఆన్‌లైన్ వెళ్ళి పికప్‌లు చూడండి →",
        optionalTag: "(ఐచ్ఛికం)",
        requiredGpsNote: "1 కిమీ మ్యాచింగ్ కోసం అవసరం",
        defaultServiceBaseLabel: "GPS సర్వీస్ బేస్",
        baseGpsRequiredMessage: "మీ సర్వీస్-బేస్ స్థానాన్ని సెట్ చేయడానికి దయచేసి ముందు 'ప్రస్తుత స్థానం (GPS) ఉపయోగించండి' నొక్కండి.",
        collectorStatusOnlineBadge: "ఆన్‌లైన్ • దగ్గరి అభ్యర్థనలు వస్తున్నాయి",
        collectorStatusOfflineBadge: "ఆఫ్‌లైన్ • కస్టమర్లకు కనిపించడం లేదు",
        liveSubFilterAll: "అన్నీ యాక్టివ్",
        liveSubFilterNearby: "దగ్గరి అభ్యర్థనలు",
        liveSubFilterTrips: "ప్లాన్ చేసిన ట్రిప్స్",
        incomingPopupTag: "కొత్త దగ్గరి అభ్యర్థన",
        incomingPopupViewBtn: "ఆన్‌లైన్ ట్యాబ్‌లో చూడండి",
        incomingPopupDismissBtn: "మూసివేయండి",
        weightPendingPickupLabel: "బరువు పెండింగ్ – పికప్ వద్ద కొలుస్తారు",
        selectMaterialsOnlyLabel: "స్క్రాప్ రకాలను ఎంచుకోండి",
        weighingNoticeTitle: "ధర & తూకం వివరాలు",
        weighedAtPickupBadge: "పికప్ వద్ద తూకం",
        weighingNoticePrompt: "పైన ఒకటి లేదా అంతకంటే ఎక్కువ స్క్రాప్ రకాలను ఎంచుకోండి. తుది చెల్లింపును లెక్కించడానికి కలెక్టర్ పికప్ స్థలంలో తూకం వేస్తారు.",
        weighingNoticeDisclaimer: "ముందుగానే మొత్తం అంచనా చూపబడదు. తుది చెల్లింపు అసలు కొలిచిన బరువు, నేటి కిలో ధరలు మరియు నాణ్యతపై ఆధారపడి ఉంటుంది.",
        addressLockedHint: "చిరునామా మరియు గుర్తు ఫీల్డ్‌లను అన్‌లాక్ చేయడానికి ముందుగా పైన మీ ప్రస్తుత GPS స్థానాన్ని క్యాప్చర్ చేయండి.",
        addressUnlockedHint: "GPS స్థానం క్యాప్చర్ అయింది — ఇప్పుడు మీరు మీ పికప్ చిరునామా మరియు గుర్తును నమోదు చేయవచ్చు.",
        retryGpsBtn: "🔄 GPS స్థానాన్ని మళ్లీ ప్రయత్నించండి",
        successUnweighed: "మీ పికప్ అభ్యర్థన సమర్పించబడింది! కలెక్టర్ పికప్ స్థలంలో స్క్రాప్‌ను తూకం వేస్తారు.",
        unmatchedSavedNoBaseUnweighed: "అభ్యర్థన ఈ పరికరంలో సేవ్ చేయబడింది, కానీ ఇంకా ఏ కలెక్టర్ సేవా స్థానం సేవ్ చేయబడలేదు. సమీపంలో సరిపోలినప్పుడు కలెక్టర్ పికప్ వద్ద తూకం వేస్తారు.",
        unmatchedSavedNoOnlineUnweighed: "అభ్యర్థన ఈ పరికరంలో సేవ్ చేయబడింది, కానీ ప్రస్తుతం ఏ కలెక్టర్ ఆన్‌లైన్‌లో లేరు. సమీపంలో ఎవరైనా ఆన్‌లైన్‌లోకి వచ్చినప్పుడు కనిపిస్తుంది.",
        unmatchedSavedNoEligibleUnweighed: "అభ్యర్థన ఈ పరికరంలో సేవ్ చేయబడింది, కానీ ప్రస్తుతం {maxRadius} {kmUnit} లోపు తూకం వేయని పికప్ తీసుకోవడానికి సమీప కలెక్టర్ ఎవరూ అందుబాటులో లేరు.",
        feedbackActiveUnweighedLimit: "ఆమోదించలేము: మీ వద్ద ఇప్పటికే తూకం వేయని క్రియాశీల పికప్ ఉంది. మరొక తూకం వేయని అభ్యర్థనను ఆమోదించే ముందు దయచేసి దానిని తూకం వేసి పూర్తి చేయండి.",
        feedbackCapacityFullUnweighed: "ఆమోదించలేము: వాహనం ఇప్పటికే {currentLoad} {kgUnit} / {max} {kgUnit} సామర్థ్యంతో నిండి ఉంది.",
        feedbackAcceptedUnweighed: "పికప్ ఆమోదించబడింది! పికప్ వద్ద బరువు కొలుస్తారు (మరొక తూకం వేయని అభ్యర్థన తీసుకునే ముందు దీనిని పూర్తి చేయండి).",
        pooledUnweighedLimitError: "ఒకేసారి తూకం వేయని ఒక పికప్‌కు మాత్రమే అనుమతి ఉంది (క్రియాశీల పికప్‌లు మరియు ఎంచుకున్న ట్రిప్ స్టాప్‌లతో సహా).",
        unweighedActiveLoadNote: "+ తూకం వేయని పికప్",
        completeCapacityExceededError: "పూర్తి చేయలేము: అసలు బరువుతో క్రియాశీల ట్రిప్ లోడ్ {projected} {kgUnit} అవుతుంది, ఇది {max} {kgUnit} వాహన సామర్థ్యాన్ని మించి ఉంది.",
        demoEntryTag: "పోటీ శాండ్‌బాక్స్",
        demoEntryBtn: "🏆 పోటీ డెమో మోడ్‌ను తెరవండి",
        demoPreviewTitle: "పోటీ డెమో మోడ్ సిద్ధం",
        demoPreviewDesc: "తాత్కాలిక సెషన్ స్టోరేజ్‌లో 3 నమూనా అభ్యర్థనలతో కస్టమర్ మరియు కలెక్టర్ ప్రవాహాలను పరీక్షించండి. సాధారణ OTP మరియు సేవ్ చేసిన రికార్డులు మారవు.",
        demoOtpSkipBtn: "OTP లేకుండా డెమో డ్యాష్‌బోర్డ్ తెరవండి →",
        demoExitPreviewBtn: "సాధారణ OTP లాగిన్‌కు తిరిగి వెళ్ళండి",
        demoBannerTag: "పోటీ డెమో మోడ్",
        demoBannerNotice: "నమూనా డేటాతో వేరుచేసిన సెషన్-మాత్రమే శాండ్‌బాక్స్. సేవ్ చేసిన అసలు రికార్డులు సురక్షితంగా ఉన్నాయి.",
        demoSwitchToCollectorBtn: "డెమో కలెక్టర్‌కు మారండి",
        demoSwitchToCustomerBtn: "డెమో కస్టమర్‌కు మారండి",
        demoResetBtn: "డెమో డేటాను రీసెట్ చేయండి",
        demoExitBtn: "డెమో మోడ్ నుండి నిష్క్రమించండి",
        demoSampleBadge: "నమూనా",
        demoGoOnlinePrompt: "డెమో సిద్ధంగా ఉంది — 3 సమీప నమూనా పికప్ అభ్యర్థనలను చూడటానికి పైన 'ఆన్‌లైన్‌లోకి వెళ్లండి' క్లిక్ చేయండి.",
        demoSampleBaseLabel: "డెమో సర్వీస్ బేస్",
        demoSampleLoc1: "నమూనా పికప్ స్థలం 1",
        demoSampleLandmark1: "నమూనా గుర్తు A",
        demoSampleLoc2: "నమూనా పికప్ స్థలం 2",
        demoSampleLandmark2: "నమూనా గుర్తు B",
        demoSampleLoc3: "నమూనా పికప్ స్థలం 3",
        demoSampleLandmark3: "నమూనా గుర్తు C",
        demoResetSuccessFeedback: "డెమో నమూనా డేటా రీసెట్ చేయబడింది (ఆన్‌లైన్ వెళ్లగానే 3 నమూనా అభ్యర్థనలు సిద్ధం).",
        demoStorageErrorFeedback: "ఈ బ్రౌజర్‌లో తాత్కాలిక డెమో సెషన్ స్టోరేజ్‌ను ప్రారంభించలేకపోయాము."
    },

    kn: {
        getStarted: "ಪ್ರಾರಂಭಿಸಿ →",
        heroTitle: "ನಿಮ್ಮ ಹಳೆಯ ವಸ್ತುಗಳಿಗೆ ಹೊಸ ಜೀವನ ನೀಡಿ.",
        heroDescription: "ಹತ್ತಿರದ ಸಂಗ್ರಹಕಾರರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ ಪಿಕಪ್ ಬುಕ್ ಮಾಡಿ.",
        journeyTitle: "ಹಳೆಯ ವಸ್ತುಗಳಿಂದ ಉತ್ತಮ ನಾಳೆಯ ಕಡೆಗೆ.",
        customerRole: "ನಾನು ಗ್ರಾಹಕ",
        collectorRole: "ನಾನು ಸಂಗ್ರಹಕಾರ",
        customerTitle: "ScrapConnect ಗೆ ಸ್ವಾಗತ!",
        collectorTitle: "ಸಂಗ್ರಹಕಾರರಿಗೆ ಸ್ವಾಗತ!",
        schedulePickup: "ಸ್ಕ್ರ್ಯಾಪ್ ಪಿಕಪ್ ಬುಕ್ ಮಾಡಿ",
        selectMaterial: "ವಸ್ತುವಿನ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ",
        weightLabel: "ಅಂದಾಜು ತೂಕ (ಕೆಜಿ)",
        locationLabel: "ಪಿಕಪ್ ಸ್ಥಳ",
        landmarkLabel: "ಹತ್ತಿರದ ಗುರುತು",
        submitRequest: "ಪಿಕಪ್ ವಿನಂತಿ ಕಳುಹಿಸಿ →",
        scrapPrices: "ಇಂದಿನ ಅಂದಾಜು ಬೆಲೆಗಳು",
        availability: "ನನ್ನ ಲಭ್ಯತೆ",
        goOnline: "ಆನ್‌ಲೈನ್‌ಗೆ ಹೋಗಿ",
        goOffline: "ಆಫ್‌ಲೈನ್‌ಗೆ ಹೋಗಿ",
        nearbyRequests: "ಹತ್ತಿರದ ವಿನಂತಿಗಳು",
        noRequests: "ಇನ್ನೂ ಯಾವುದೇ ಪಿಕಪ್ ವಿನಂತಿಗಳಿಲ್ಲ",
        backHome: "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
        success: "ನಿಮ್ಮ ಪಿಕಪ್ ವಿನಂತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ!",
        error: "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಸರಿಯಾಗಿ ಭರ್ತಿ ಮಾಡಿ.",
        payoutPreviewLabel: "ಅಂದಾಜು ಮೊತ್ತ",
        payoutPrompt: "ಅಂದಾಜು ನೋಡಲು ವಸ್ತುವಿನ ಪ್ರಕಾರ ಮತ್ತು ತೂಕವನ್ನು ನಮೂದಿಸಿ.",
        payoutDisclaimer: "ಇದು ಕೇವಲ ಅಂದಾಜು ಮಾತ್ರ. ಅಂತಿಮ ಮೊತ್ತವು ನಿಜವಾದ ತೂಕ ಮತ್ತು ಗುಣಮಟ್ಟವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
        payoutCapacityNote: "ಸೂಚನೆ: ಇದು ಒಂದು ಟ್ರಿಪ್‌ನ 40 ಕೆಜಿ ಸಾಮರ್ಥ್ಯವನ್ನು ಮೀರಿದೆ.",
        duplicateError: "ಈ ಪಿಕಪ್ ವಿನಂತಿ ಈಗಾಗಲೇ ಬಾಕಿ ಇದೆ.",
        cancelSuccess: "ಪಿಕಪ್ ವಿನಂತಿಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ.",
        yourRequests: "ನನ್ನ ಪಿಕಪ್ ವಿನಂತಿಗಳು",
        customerNoRequests: "ನೀವು ಸಲ್ಲಿಸಿದ ಪಿಕಪ್ ವಿನಂತಿಗಳು ಮತ್ತು ಸ್ಥಿತಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
        estimateSubjectNote: "ತೂಕ ಮತ್ತು ಗುಣಮಟ್ಟಕ್ಕೆ ಒಳಪಟ್ಟಿದೆ",
        statusHintPending: "ಹತ್ತಿರದ ಸಂಗ್ರಹಕಾರರ ಒಪ್ಪಿಗೆಗಾಗಿ ಕಾಯುತ್ತಿದೆ.",
        statusHintAccepted: "ಸಂಗ್ರಹಕಾರರು ಒಪ್ಪಿದ್ದಾರೆ — ಪಿಕಪ್ ನಿಗದಿಯಾಗಿದೆ.",
        statusHintCompleted: "ಪಿಕಪ್ ಪೂರ್ಣಗೊಂಡಿದೆ.",
        statusHintRejected: "ಸಂಗ್ರಹಕಾರರು ನಿರಾಕರಿಸಿದ್ದಾರೆ. ನೀವು ಹೊಸ ವಿನಂತಿಯನ್ನು ಕಳುಹಿಸಬಹುದು.",
        statusHintCancelled: "ನೀವು ರದ್ದುಗೊಳಿಸಿದ್ದೀರಿ.",
        selectMaterialsLabel: "ಸ್ಕ್ರ್ಯಾಪ್ ವಸ್ತುಗಳು ಮತ್ತು ಅಂದಾಜು ತೂಕ",
        chooseMaterial: "ವಸ್ತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        addMaterialBtn: "+ ಮತ್ತೊಂದು ವಸ್ತುವನ್ನು ಸೇರಿಸಿ",
        totalWeightLabel: "ಒಟ್ಟು ತೂಕ",
        mixedScrapLabel: "ಮಿಶ್ರ ಸ್ಕ್ರ್ಯಾಪ್",
        selectForPool: "ಟ್ರಿಪ್‌ಗಾಗಿ ಆಯ್ಕೆಮಾಡಿ",
        acceptPooledBtn: "ಯೋಜಿತ ಟ್ರಿಪ್ ರಚಿಸಿ",
        clearSelectionBtn: "ತೆರವುಗೊಳಿಸಿ",
        pooledBatchNote: "ಯೋಜಿತ ಟ್ರಿಪ್ ರಚಿಸುವುದರಿಂದ ಆಯ್ದ ವಿನಂತಿಗಳು ಸ್ಟಾಪ್ ಕ್ರಮದಲ್ಲಿ ಒಟ್ಟಿಗೆ ಸ್ವೀಕೃತವಾಗುತ್ತವೆ (ರೂಟ್ ಮ್ಯಾಪಿಂಗ್/ETA ಬಾಕಿ ಇದೆ).",
        plannedTripsTag: "ಯೋಜಿತ ಟ್ರಿಪ್‌ಗಳು",
        plannedTripsTitle: "ನನ್ನ ಯೋಜಿತ ಪಿಕಪ್ ಟ್ರಿಪ್‌ಗಳು",
        noPlannedTrips: "ಇನ್ನೂ ಯಾವುದೇ ಯೋಜಿತ ಟ್ರಿಪ್ ಇಲ್ಲ. ಟ್ರಿಪ್ ರಚಿಸಲು ಕೆಳಗಿನ ಬಾಕಿ ವಿನಂತಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        startPickupBtn: "ಈ ಪಿಕಪ್ ಪ್ರಾರಂಭಿಸಿ",
        releaseBtn: "ಬಾಕಿಗೆ ಹಿಂತಿರುಗಿಸಿ",
        etaPendingNote: "ETA: ರೂಟ್ ಮ್ಯಾಪಿಂಗ್ ಬಾಕಿ ಇದೆ",
        pickupStartedLabel: "ಪಿಕಪ್ ಪ್ರಾರಂಭವಾಗಿದೆ",
        cutoffBlockedMsg: "ಈ ಪಿಕಪ್ ಈಗಾಗಲೇ ಪ್ರಾರಂಭವಾಗಿದೆ ಮತ್ತು ಇನ್ನು ರದ್ದುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
        cancelAcceptedHint: "ಪಿಕಪ್ ಪ್ರಾರಂಭವಾಗುವವರೆಗೆ ನೀವು ರದ್ದುಗೊಳಿಸಬಹುದು.",
        moveUpLabel: "ಮೇಲೆ ಸರಿಸಿ",
        moveDownLabel: "ಕೆಳಗೆ ಸರಿಸಿ",
        pickupCoordsLabel: "ಪಿಕಪ್ GPS ಸ್ಥಳ (1 ಕಿಮೀ ವ್ಯಾಪ್ತಿಯ ಹೊಂದಾಣಿಕೆಗಾಗಿ)",
        useGpsBtn: "📍 ಪ್ರಸ್ತುತ ಸ್ಥಳವನ್ನು ಬಳಸಿ (GPS)",
        invalidCoordsError: "1 ಕಿಮೀ ಒಳಗಿನ ಹತ್ತಿರದ ಸಂಗ್ರಹಕಾರರು ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ನೋಡುವಂತೆ ಕಳುಹಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು 'ಪ್ರಸ್ತುತ ಸ್ಥಳವನ್ನು ಬಳಸಿ (GPS)' ಟ್ಯಾಪ್ ಮಾಡಿ.",
        gpsLocating: "ನಿಮ್ಮ ಪ್ರಸ್ತುತ GPS ಸ್ಥಳವನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
        gpsSuccess: "ಪ್ರಸ್ತುತ GPS ಸ್ಥಳವನ್ನು ಪಡೆಯಲಾಗಿದೆ.",
        gpsDenied: "ಸ್ಥಳ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳ ಅನುಮತಿಯನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ 'ಪ್ರಸ್ತುತ ಸ್ಥಳವನ್ನು ಬಳಸಿ (GPS)' ಟ್ಯಾಪ್ ಮಾಡಿ.",
        gpsUnavailable: "ನಿಮ್ಮ ಪ್ರಸ್ತುತ GPS ಸ್ಥಳವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸಾಧನದ ಸ್ಥಳ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        gpsUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ GPS ಸ್ಥಳ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. 1 ಕಿಮೀ ಹೊಂದಾಣಿಕೆಗೆ ಬ್ರೌಸರ್ ಸ್ಥಳ ಅನುಮತಿ ಅಗತ್ಯವಿದೆ.",
        serviceBaseTitle: "ಸೇವಾ-ಆಧಾರ ಸ್ಥಳ",
        serviceBaseSubtitle: "1 ಕಿಮೀ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಗ್ರಾಹಕರ ವಿನಂತಿಗಳನ್ನು ನೋಡಲು ಸ್ಥಿರ ಆಧಾರ ಸ್ಥಳವನ್ನು ಹೊಂದಿಸಿ.",
        baseLabelInput: "ಆಧಾರ ಪ್ರದೇಶ / ಸ್ಥಳದ ಹೆಸರು",
        saveBaseBtn: "ಆಧಾರ ಸ್ಥಳ ಉಳಿಸಿ",
        editBaseBtn: "ಆಧಾರ ಸ್ಥಳ ಬದಲಾಯಿಸಿ",
        cancelBaseEditBtn: "ರದ್ದುಗೊಳಿಸಿ",
        baseNotSetShort: "ಹೊಂದಿಸಲಾಗಿಲ್ಲ",
        radiusMatchingNote: "1 ಕಿಮೀ ಹ್ಯಾವರ್‌ಸೈನ್ ವ್ಯಾಪ್ತಿ ಹೊಂದಾಣಿಕೆ",
        baseRequiredMessage: "ನನ್ನ ಸೇವಾ-ಆಧಾರ ಸ್ಥಳವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        baseSavedMessage: "ಸೇವಾ-ಆಧಾರ ಸ್ಥಳ ಉಳಿಸಲಾಗಿದೆ. 1 ಕಿಮೀ ಒಳಗಿನ ಹತ್ತಿರದ ವಿನಂತಿಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.",
        baseInvalidMessage: "ದಯವಿಟ್ಟು ಆಧಾರ ಸ್ಥಳದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ ಮತ್ತು ಮೊದಲು 'ಪ್ರಸ್ತುತ ಸ್ಥಳವನ್ನು ಬಳಸಿ (GPS)' ಟ್ಯಾಪ್ ಮಾಡಿ.",
        kmAwayLabel: "ಕಿಮೀ ದೂರದಲ್ಲಿ",
        noNearbyWithinRadius: "ನಿಮ್ಮ ಉಳಿಸಿದ ಸೇವಾ-ಆಧಾರ ಸ್ಥಳದ 1 ಕಿಮೀ ಒಳಗೆ ಯಾವುದೇ ಪಿಕಪ್ ವಿನಂತಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
        heroTitleLead: "ನಿಮ್ಮ ಹಳೆಯ ವಸ್ತುಗಳಿಗೆ",
        heroTitleAccent: "ಹೊಸ ಜೀವನ ನೀಡಿ.",
        tag: "♻ ಸ್ಮಾರ್ಟ್ ರೀಸೈಕ್ಲಿಂಗ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್",
        heroNote: "🌱 ಸರಳ. ಸ್ಮಾರ್ಟ್. ಸುಸ್ಥಿರ.",
        pageTitle: "ScrapConnect | ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ರ್ಯಾಪ್ ಸಂಗ್ರಹಣೆ",
        footerText: "© 2026 ScrapConnect | ಮರುಬಳಕೆಯನ್ನು ಸುಲಭಗೊಳಿಸುವುದು 🌱",
        heroCardTag: "ಸ್ಮಾರ್ಟ್ ಪಿಕಪ್",
        heroCardTitle: "ಪಿಕಪ್ ಈಗ ಸುಲಭ",
        heroCardLive: "● ಲೈವ್",
        heroCardPickupTag: "ನಿಮ್ಮ ಪಿಕಪ್",
        heroCardScrapDesc: "ಮಿಶ್ರ ಮರುಬಳಕೆ ಸ್ಕ್ರ್ಯಾಪ್",
        heroCardWeight: "15 ಕೆಜಿ",
        heroCardCollector: "ಹತ್ತಿರದ ಸಂಗ್ರಹಕಾರ",
        heroCardReady: "ಪಿಕಪ್‌ಗೆ ಸಿದ್ಧ",
        heroCardFooter: "ಸ್ವಚ್ಛ ನೆರೆಹೊರೆ ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",
        ourProcess: "ನಮ್ಮ ಪ್ರಕ್ರಿಯೆ",
        journeyDescription: "ಜವಾಬ್ದಾರಿಯುತ ಮರುಬಳಕೆಯತ್ತ ಸರಳ ಪ್ರಯಾಣ.",
        doorstep: "ನಿಮ್ಮ ಮನೆ ಬಾಗಿಲು",
        doorstepText: "ನಿಮ್ಮ ಸ್ಕ್ರ್ಯಾಪ್ ಪಿಕಪ್ ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಿ.",
        nearbyCollector: "ಹತ್ತಿರದ ಸಂಗ್ರಹಕಾರ",
        collectorText: "ಸ್ಥಳೀಯ ಸಂಗ್ರಹಕಾರರೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ.",
        recycling: "ಮರುಬಳಕೆ",
        recyclingText: "ಮರುಬಳಕೆ ಮಾಡಬಹುದಾದ ವಸ್ತುಗಳಿಗೆ ಹೊಸ ಜೀವನ ನೀಡಿ.",
        whatWeCollect: "ನಾವು ಸಂಗ್ರಹಿಸುವ ವಸ್ತುಗಳು",
        materialsTitle: "ಪ್ರತಿ ವಸ್ತುವಿಗೂ ಎರಡನೇ ಅವಕಾಶವಿದೆ.",
        materialsDescription: "ಸಾಮಾನ್ಯ ಮರುಬಳಕೆ ಮಾಡಬಹುದಾದ ವಸ್ತುಗಳನ್ನು ನೋಡಿ.",
        paper: "ಕಾಗದ",
        cardboard: "ಕಾರ್ಡ್‌ಬೋರ್ಡ್",
        plastic: "ಪ್ಲಾಸ್ಟಿಕ್",
        metal: "ಲೋಹ",
        iron: "ಕಬ್ಬಿಣ",
        otherMetal: "ಇತರೆ ಲೋಹ",
        whyUs: "ಏಕೆ ScrapConnect?",
        whyTitle: "ಜನರಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ. ಪ್ರಕೃತಿಯಿಂದ ಪ್ರೇರಿತವಾಗಿದೆ.",
        nearbyMatching: "ಹತ್ತಿರದ ಹೊಂದಾಣಿಕೆ",
        nearbyMatchingText: "ಲಭ್ಯವಿರುವ ಸ್ಥಳೀಯ ಸಂಗ್ರಹಕಾರರೊಂದಿಗೆ ಗ್ರಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
        flexiblePickups: "ಹೊಂದಿಕೊಳ್ಳುವ ಪಿಕಪ್‌ಗಳು",
        flexiblePickupsText: "ವೈಯಕ್ತಿಕ ಪಿಕಪ್‌ಗಳು ಅಥವಾ ಸೂಕ್ತವಾದ ಪೂಲ್ಡ್ ಟ್ರಿಪ್‌ಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        multipleLanguages: "ಬಹು ಭಾಷೆಗಳು",
        multipleLanguagesText: "ಹೆಚ್ಚಿನ ಭಾರತೀಯ ಬಳಕೆದಾರರಿಗೆ ವೇದಿಕೆಯನ್ನು ಸುಲಭವಾಗಿಸುತ್ತದೆ.",
        lowData: "ಕಡಿಮೆ ಡೇಟಾ ಬಳಕೆ",
        lowDataText: "ಅನಗತ್ಯ ಇಂಟರ್ನೆಟ್ ಬಳಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.",
        customerPanel: "ಗ್ರಾಹಕರ ಪ್ಯಾನೆಲ್",
        customerWelcome: "ನಿಮ್ಮ ಮರುಬಳಕೆ ಮಾಡಬಹುದಾದ ತ್ಯಾಜ್ಯವನ್ನು ಮೌಲ್ಯಯುತವಾಗಿ ಪರಿವರ್ತಿಸಿ.",
        requestDescription: "ನೀವು ಏನನ್ನು ಮರುಬಳಕೆ ಮಾಡಲು ಬಯಸುತ್ತೀರಿ ಎಂದು ತಿಳಿಸಿ.",
        samplePrices: "ಪ್ರತಿ ಕೆಜಿಗೆ ಮಾದರಿ ಡೆಮೊ ಬೆಲೆಗಳು.",
        priceNote: "ಇವು ಪ್ರದರ್ಶನಕ್ಕಾಗಿರುವ ಮಾದರಿ ಬೆಲೆಗಳಾಗಿವೆ. ಅಂತಿಮ ಬೆಲೆಗಳು ವಸ್ತುವಿನ ಗುಣಮಟ್ಟ ಮತ್ತು ತೂಕವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತವೆ.",
        requestTrackerTag: "ವಿನಂತಿ ಟ್ರ್ಯಾಕರ್",
        collectorPanel: "ಸಂಗ್ರಹಕಾರರ ಪ್ಯಾನೆಲ್",
        collectorWelcome: "ಹತ್ತಿರದ ಸ್ಕ್ರ್ಯಾಪ್ ಪಿಕಪ್ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಿ.",
        availabilityDescription: "ನೀವು ಯಾವಾಗ ಲಭ್ಯವಿರುತ್ತೀರಿ ಎಂದು ಹತ್ತಿರದ ಗ್ರಾಹಕರಿಗೆ ತಿಳಿಸಿ.",
        vehicleCapacity: "ವಾಹನ ಸಾಮರ್ಥ್ಯ",
        pickupRequests: "ಪಿಕಪ್ ವಿನಂತಿಗಳು",
        pickupOpportunities: "ಪಿಕಪ್ ಅವಕಾಶಗಳು",
        newRequests: "ಹೊಸ ಹತ್ತಿರದ ವಿನಂತಿಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
        materialSelectAria: "ಸ್ಕ್ರ್ಯಾಪ್ ವಸ್ತು",
        weightPlaceholder: "ತೂಕ (ಕೆಜಿ)",
        weightAria: "ಅಂದಾಜು ತೂಕ (ಕೆಜಿ)",
        removeMaterialTitle: "ವಸ್ತು ತೆಗೆದುಹಾಕಿ",
        locationPlaceholder: "ನಿಮ್ಮ ಪ್ರದೇಶ ಅಥವಾ ಬಡಾವಣೆಯನ್ನು ನಮೂದಿಸಿ",
        landmarkPlaceholder: "ಹತ್ತಿರದ ಗುರುತನ್ನು ನಮೂದಿಸಿ",
        baseLabelPlaceholder: "ಉದಾ. ಅಡಾಜನ್ ಡಿಪೋ",
        kgUnit: "ಕೆಜಿ",
        estPrefix: "ಅಂದಾಜು",
        statusPending: "ಬಾಕಿ ಇದೆ",
        statusAccepted: "ಸ್ವೀಕೃತ",
        statusRejected: "ನಿರಾಕರಿಸಲಾಗಿದೆ",
        statusCompleted: "ಪೂರ್ಣಗೊಂಡಿದೆ",
        statusCancelled: "ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ",
        tripStatusPlanned: "ಯೋಜಿತ",
        tripStatusInProgress: "ಪ್ರಗತಿಯಲ್ಲಿದೆ",
        tripStatusCompleted: "ಪೂರ್ಣಗೊಂಡಿದೆ",
        acceptBtn: "ಸ್ವೀಕರಿಸಿ",
        rejectBtn: "ನಿರಾಕರಿಸಿ",
        completeBtn: "ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ",
        cancelBtn: "ರದ್ದುಗೊಳಿಸಿ",
        nearLabel: "ಹತ್ತಿರ",
        requestedAtLabel: "ವಿನಂತಿಸಿದ ಸಮಯ",
        justNowLabel: "ಈಗಷ್ಟೇ",
        tripPrefix: "ಟ್ರಿಪ್",
        stopLabel: "ಸ್ಟಾಪ್",
        ofLabel: "ರಲ್ಲಿ",
        stopsUnit: "ಸ್ಟಾಪ್(ಗಳು)",
        activeLoadLabel: "ಸಕ್ರಿಯ ಲೋಡ್",
        totalLabel: "ಒಟ್ಟು",
        availableCountLabel: "ಲಭ್ಯ",
        loadedCountLabel: "ಲೋಡ್ ಆಗಿದೆ",
        selectedCountLabel: "ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ",
        projectedLoadLabel: "ಅಂದಾಜು ಲೋಡ್",
        projectedCapacityError: "ಅಂದಾಜು ಲೋಡ್ ({projected} {kgUnit}) {max} {kgUnit} ವಾಹನ ಸಾಮರ್ಥ್ಯವನ್ನು ಮೀರಿದೆ.",
        feedbackOnlineFirstAccept: "ಪಿಕಪ್ ವಿನಂತಿಗಳನ್ನು ಸ್ವೀಕರಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಆನ್‌ಲೈನ್‌ಗೆ ಹೋಗಿ.",
        feedbackOutsideRadius: "ಸ್ವೀಕರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ: ವಿನಂತಿಯು ನಿಮ್ಮ 1 ಕಿಮೀ ಸೇವಾ ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿದೆ.",
        feedbackCapacityExceededSingle: "ಸ್ವೀಕರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ: {reqWeight} {kgUnit} ತೂಕವು {max} {kgUnit} ವಾಹನ ಸಾಮರ್ಥ್ಯವನ್ನು ಮೀರಿದೆ (ಪ್ರಸ್ತುತ {currentLoad} {kgUnit} ಲೋಡ್ ಆಗಿದೆ).",
        feedbackAcceptedSingle: "ಪಿಕಪ್ ಸ್ವೀಕರಿಸಲಾಗಿದೆ ({nextLoad} {kgUnit} / {max} {kgUnit} ಲೋಡ್ ಆಗಿದೆ).",
        feedbackOnlineFirstTrip: "ಯೋಜಿತ ಟ್ರಿಪ್ ರಚಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಆನ್‌ಲೈನ್‌ಗೆ ಹೋಗಿ.",
        feedbackTripCancelledUnavailable: "ಟ್ರಿಪ್ ರಚನೆ ರದ್ದಾಗಿದೆ: ಆಯ್ಕೆಮಾಡಿದ ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ವಿನಂತಿಗಳು 1 ಕಿಮೀ ಒಳಗೆ ಇನ್ನು ಬಾಕಿ ಉಳಿದಿಲ್ಲ. ಯಾವುದೇ ವಿನಂತಿಗಳನ್ನು ಸ್ವೀಕರಿಸಲಾಗಿಲ್ಲ.",
        feedbackTripCancelledCapacity: "ಟ್ರಿಪ್ ರಚನೆ ರದ್ದಾಗಿದೆ: {batchWeight} {kgUnit} ತೂಕವು {max} {kgUnit} ವಾಹನ ಸಾಮರ್ಥ್ಯವನ್ನು ಮೀರಿದೆ (ಪ್ರಸ್ತುತ {currentLoad} {kgUnit} ಲೋಡ್ ಆಗಿದೆ). ಯಾವುದೇ ವಿನಂತಿಗಳನ್ನು ಸ್ವೀಕರಿಸಲಾಗಿಲ್ಲ.",
        feedbackTripCreated: "{tripLabel} ರಚಿಸಲಾಗಿದೆ — {count} {stopsUnit}, {batchWeight} {kgUnit} ({nextLoad} {kgUnit} / {max} {kgUnit} ಲೋಡ್ ಆಗಿದೆ).",
        feedbackPickupStarted: "ಈ ಗ್ರಾಹಕರಿಗೆ ಪಿಕಪ್ ಪ್ರಾರಂಭವಾಗಿದೆ. ಈ ಸ್ಟಾಪ್‌ಗೆ ರದ್ದುಗೊಳಿಸುವಿಕೆ ಈಗ ಲಾಕ್ ಆಗಿದೆ.",
        feedbackReleasedToPending: "ಪೂರ್ಣಗೊಳ್ಳದ ವಿನಂತಿಯನ್ನು ಮತ್ತೆ ಬಾಕಿಗೆ ಬಿಡುಗಡೆ ಮಾಡಲಾಗಿದೆ.",
        feedbackTripOrderUpdated: "ಟ್ರಿಪ್ ಸ್ಟಾಪ್ ಕ್ರಮವನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ.",
        feedbackRequestRejected: "ಪಿಕಪ್ ವಿನಂತಿಯನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ.",
        feedbackRequestCompleted: "ಪಿಕಪ್ ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ. ವಾಹನ ಸಾಮರ್ಥ್ಯವನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ.",
        feedbackCollectorOnline: "ನೀವು ಈಗ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದೀರಿ ಮತ್ತು ಪಿಕಪ್‌ಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಿ.",
        feedbackCollectorOffline: "ನೀವು ಈಗ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದೀರಿ.",
        kmUnit: "ಕಿಮೀ",
        serviceBaseUnavailableError: "ಸ್ಥಳ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ: ಸಂಗ್ರಹಕಾರರ ಸೇವಾ-ಆಧಾರ GPS ಸ್ಥಳವನ್ನು ಇನ್ನೂ ಉಳಿಸದ ಕಾರಣ ನಿಮ್ಮ 1 ಕಿಮೀ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
        outOfRadiusError: "ಪಿಕಪ್ ವಿನಂತಿ ತಡೆಹಿಡಿಯಲಾಗಿದೆ: ನಿಮ್ಮ GPS ಸ್ಥಳ {distance} {kmUnit} ದೂರದಲ್ಲಿದೆ, ಇದು ನಮ್ಮ {maxRadius} {kmUnit} ಸೇವಾ ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿದೆ.",
        feedbackLocationVerificationRequired: "ಸ್ಥಳ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ: ದಯವಿಟ್ಟು ಮೊದಲು ನಿಮ್ಮ ಸೇವಾ-ಆಧಾರ GPS ಸ್ಥಳವನ್ನು ಉಳಿಸಿ.",
        feedbackRequestCoordsMissing: "ಸ್ವೀಕರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ: 1 ಕಿಮೀ ಪರಿಶೀಲನೆಗಾಗಿ ಈ ವಿನಂತಿಯಲ್ಲಿ ಮಾನ್ಯ ಗ್ರಾಹಕರ GPS ನಿರ್ದೇಶಾಂಕಗಳಿಲ್ಲ.",
        earningsTag: "ಗಳಿಕೆ ಸಾರಾಂಶ",
        earningsSummaryTitle: "ಪರಿಶೀಲಿಸಿದ ಗಳಿಕೆ ಮತ್ತು ಸಂಗ್ರಹಣೆ",
        totalEarningsLabel: "ಒಟ್ಟು ಗಳಿಕೆ",
        totalEarningsHint: "ಪರಿಶೀಲಿಸಿದ ಪಾವತಿಸಿದ + ಬಾಕಿ",
        paidAmountLabel: "ಪಾವತಿಸಿದ ಮೊತ್ತ",
        pendingAmountLabel: "ಬಾಕಿ ಮೊತ್ತ",
        todaysEarningsLabel: "ಇಂದಿನ ಗಳಿಕೆ",
        totalScrapCollectedLabel: "ಒಟ್ಟು ಸಂಗ್ರಹಿಸಿದ ಸ್ಕ್ರ್ಯಾಪ್",
        completedPickupsCountLabel: "ಪೂರ್ಣಗೊಂಡ ಪಿಕಪ್‌ಗಳು",
        collectionHistoryTag: "ಸಂಗ್ರಹಣೆ ಇತಿಹಾಸ",
        collectionHistoryTitle: "ಪೂರ್ಣಗೊಂಡ ಪಿಕಪ್‌ಗಳು ಮತ್ತು ಪಾವತಿಗಳು",
        historyFilterLabel: "ಫಿಲ್ಟರ್",
        historyFilterAll: "ಎಲ್ಲಾ ಪೂರ್ಣಗೊಂಡವು",
        paymentPaid: "ಪಾವತಿಸಲಾಗಿದೆ",
        paymentPending: "ಬಾಕಿ ಇದೆ",
        historyFilterLegacy: "ಹಳೆಯ ಅಂದಾಜುಗಳು",
        completeModalTag: "ಪರಿಶೀಲಿಸಿದ ಸಂಗ್ರಹಣೆ",
        completeModalTitle: "ಪಿಕಪ್ ಪೂರ್ಣಗೊಳಿಸಿ ಮತ್ತು ನಿಜವಾದ ತೂಕ ನಮೂದಿಸಿ",
        closeBtnTitle: "ಮುಚ್ಚಿ",
        actualTotalWeightLabel: "ನಿಜವಾದ ಒಟ್ಟು ತೂಕ",
        calculatedFinalLabel: "ಲೆಕ್ಕಹಾಕಿದ ಮೊತ್ತ",
        finalAmountInputLabel: "ಅಂತಿಮ ಮೊತ್ತ (₹) — ಗುಣಮಟ್ಟಕ್ಕೆ ತಕ್ಕಂತೆ ಬದಲಾಯಿಸಬಹುದು",
        finalAmountPlaceholder: "ಅಂತಿಮ ಮೊತ್ತ (₹)",
        paymentStatusLabel: "ಪಾವತಿ ಸ್ಥಿತಿ",
        choosePaymentStatus: "ಪಾವತಿ ಸ್ಥಿತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        confirmCompleteBtn: "ದೃಢೀಕರಿಸಿ ಮತ್ತು ಪಿಕಪ್ ಉಳಿಸಿ",
        earningsLegacyCountNote: "+{count} ಹಳೆಯ ಅಂದಾಜು(ಗಳನ್ನು) ಗಳಿಕೆಯಿಂದ ಹೊರಗಿಡಲಾಗಿದೆ",
        noCollectionHistory: "ಈ ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ಪೂರ್ಣಗೊಂಡ ಪಿಕಪ್‌ಗಳಿಲ್ಲ.",
        historicalEstimateBadge: "ಹಳೆಯ ಅಂದಾಜು (ಪರಿಶೀಲಿಸದ)",
        historicalEstimateNote: "ತೂಕ/ಮೊತ್ತ ಪರಿಶೀಲನೆಗೂ ಮುನ್ನ ಮಾಡಿದ ಅಂದಾಜು — ಗಳಿಕೆಯಲ್ಲಿ ಸೇರಿಸಿಲ್ಲ.",
        actualWeightLabel: "ನಿಜವಾದ ತೂಕ",
        estimatedWeightShortLabel: "ಅಂದಾಜು ತೂಕ",
        finalAmountBadgeLabel: "ಅಂತಿಮ",
        completedAtLabel: "ಪೂರ್ಣಗೊಂಡ ಸಮಯ",
        markPaidBtn: "ಪಾವತಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
        completeModalEstPrefix: "ಅಂದಾಜು",
        customerEstLabel: "ಗ್ರಾಹಕರ ಅಂದಾಜು",
        completeWeightInvalidError: "ದಯವಿಟ್ಟು ಪ್ರತಿ ವಸ್ತುವಿಗೂ ಮಾನ್ಯ ಧನಾತ್ಮಕ ನಿಜವಾದ ತೂಕವನ್ನು ನಮೂದಿಸಿ.",
        completeFinalAmountInvalidError: "ದಯವಿಟ್ಟು ಮಾನ್ಯ ಅಂತಿಮ ಮೊತ್ತವನ್ನು (0 ಅಥವಾ ಹೆಚ್ಚು) ನಮೂದಿಸಿ.",
        completePaymentStatusError: "ಪೂರ್ಣಗೊಳಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು 'ಪಾವತಿಸಲಾಗಿದೆ' ಅಥವಾ 'ಬಾಕಿ ಇದೆ' ಆಯ್ಕೆಮಾಡಿ.",
        feedbackPaymentMarkedPaid: "ಪಾವತಿ ಸ್ಥಿತಿಯನ್ನು 'ಪಾವತಿಸಲಾಗಿದೆ' ಎಂದು ನವೀಕರಿಸಲಾಗಿದೆ.",
        collectorProfileTitle: "ಸಂಗ್ರಹಕಾರರ ಪ್ರೊಫೈಲ್",
        collectorProfileDesc: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸಿಮ್ಯುಲೇಟೆಡ್ ಸಂಗ್ರಹಕಾರರ ಖಾತೆಗಳ ನಡುವೆ ಬದಲಾಯಿಸಿ ಅಥವಾ ಹೊಸ ಪ್ರೊಫೈಲ್ ರಚಿಸಿ.",
        collectorProfileLabel: "ಸಕ್ರಿಯ ಸಂಗ್ರಹಕಾರರು",
        addCollectorBtn: "+ ಸಂಗ್ರಹಕಾರರನ್ನು ಸೇರಿಸಿ",
        newCollectorPlaceholder: "ಸಂಗ್ರಹಕಾರರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ (ಉದಾ., ರಮೇಶ್)",
        saveCollectorBtn: "ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ",
        cancelAddCollectorBtn: "ರದ್ದುಮಾಡಿ",
        collectorProfileAdded: "ಹೊಸ ಸಂಗ್ರಹಕಾರರ ಪ್ರೊಫೈಲ್ ರಚಿಸಿ ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ.",
        collectorProfileNameRequired: "ದಯವಿಟ್ಟು ಸಂಗ್ರಹಕಾರರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
        collectorProfileDuplicate: "ಈ ಹೆಸರಿನ ಸಂಗ್ರಹಕಾರರ ಪ್ರೊಫೈಲ್ ಈಗಾಗಲೇ ಅಸ್ತಿತ್ವದಲ್ಲಿದೆ.",
        collectorOnlineShort: "ಆನ್‌ಲೈನ್",
        collectorOfflineShort: "ಆಫ್‌ಲೈನ್",
        assignedToOtherError: "ಈ ಪಿಕಪ್ ವಿನಂತಿಯನ್ನು ಈಗಾಗಲೇ ಮತ್ತೊಬ್ಬ ಸಂಗ್ರಹಕಾರರು ಸ್ವೀಕರಿಸಿದ್ದಾರೆ.",
        feedbackAssignedOther: "ಈ ಪಿಕಪ್ ಮತ್ತೊಂದು ಸಂಗ್ರಹಕಾರರ ಪ್ರೊಫೈಲ್‌ಗೆ ಸೇರಿದೆ.",
        feedbackAlreadyRejected: "ಸ್ವೀಕರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ: ನೀವು ಈಗಾಗಲೇ ಈ ಪಿಕಪ್ ವಿನಂತಿಯನ್ನು ತಿರಸ್ಕರಿಸಿದ್ದೀರಿ.",
        statusUnmatched: "ಹೊಂದಾಣಿಕೆಯಾಗಿಲ್ಲ",
        unmatchedSavedNoBase: "ವಿನಂತಿಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ, ಆದರೆ ಇನ್ನೂ ಯಾವುದೇ ಸಂಗ್ರಹಕಾರರ ಸೇವಾ ಸ್ಥಳವನ್ನು ಉಳಿಸಲಾಗಿಲ್ಲ ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). ಹತ್ತಿರದ ಸಂಗ್ರಹಕಾರರು ಸಿದ್ಧರಾದಾಗ ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತದೆ.",
        unmatchedSavedNoOnline: "ವಿನಂತಿಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ, ಆದರೆ ಪ್ರಸ್ತುತ ಯಾವುದೇ ಸಂಗ್ರಹಕಾರರು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿಲ್ಲ ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). ಹತ್ತಿರದಲ್ಲಿ ಯಾರಾದರೂ ಆನ್‌ಲೈನ್‌ಗೆ ಬಂದಾಗ ಇದು ಕಾಣಿಸುತ್ತದೆ.",
        unmatchedSavedNoEligible: "ವಿನಂತಿಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ, ಆದರೆ ಪ್ರಸ್ತುತ {maxRadius} {kmUnit} ಒಳಗೆ ಸಾಕಷ್ಟು ಸಾಮರ್ಥ್ಯವಿರುವ ಹತ್ತಿರದ ಸಂಗ್ರಹಕಾರರು ಲಭ್ಯವಿಲ್ಲ ({totalWeight} {kgUnit} • {estPrefix} ₹{est}).",
        statusHintUnmatchedNoBase: "ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ಹತ್ತಿರದ ಸಂಗ್ರಹಕಾರರು ತಮ್ಮ ಸೇವಾ ಸ್ಥಳವನ್ನು ಹೊಂದಿಸಲು ಕಾಯಲಾಗುತ್ತಿದೆ.",
        statusHintUnmatchedNoOnline: "ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ಸಂಗ್ರಹಕಾರರಿದ್ದಾರೆ, ಆದರೆ ಪ್ರಸ್ತುತ ಯಾರೂ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿಲ್ಲ.",
        statusHintUnmatchedNoEligible: "ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. 1 ಕಿ.ಮೀ ಒಳಗಿನ ಯಾವುದೇ ಆನ್‌ಲೈನ್ ಸಂಗ್ರಹಕಾರರಲ್ಲಿ ಪ್ರಸ್ತುತ ಸಾಕಷ್ಟು ಸ್ಥಳಾವಕಾಶ (40 ಕೆ.ಜಿ ಮಿತಿ) ಇಲ್ಲ.",
        addressConfirmLabel: "ನಮೂದಿಸಿದ ಪ್ರದೇಶ ಮತ್ತು ಗುರುತು ಸೆರೆಹಿಡಿದ GPS ಸ್ಥಳಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ ಎಂದು ನಾನು ದೃಢೀಕರಿಸುತ್ತೇನೆ.",
        addressConfirmNote: "ಗ್ರಾಹಕರ ದೃಢೀಕರಣ ಮಾತ್ರ — ನಮೂದಿಸಿದ ಪಠ್ಯವನ್ನು ನಕ್ಷೆ ವಿಳಾಸಗಳೊಂದಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗುವುದಿಲ್ಲ.",
        addressConfirmRequiredError: "ಸಲ್ಲಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ನಮೂದಿಸಿದ ಪ್ರದೇಶ ಮತ್ತು ಗುರುತು ನಿಮ್ಮ GPS ಸ್ಥಳಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ ಎಂದು ದೃಢೀಕರಿಸಿ.",
        addressHiddenPlaceholder: "ನೀವು ಈ ಪಿಕಪ್ ಅನ್ನು ಸ್ವೀಕರಿಸುವವರೆಗೆ ಪೂರ್ಣ ವಿಳಾಸ ಮತ್ತು ಗುರುತನ್ನು ಮರೆಮಾಡಲಾಗಿದೆ",
        statusHintPendingAllDeclined: "ಹತ್ತಿರದ ಲಭ್ಯವಿರುವ ಸಂಗ್ರಹಕಾರರು ಸದ್ಯಕ್ಕೆ ಈ ವಿನಂತಿಯನ್ನು ತಿರಸ್ಕರಿಸಿದ್ದಾರೆ. ಮತ್ತೊಬ್ಬ ಹತ್ತಿರದ ಸಂಗ್ರಹಕಾರರು ಲಭ್ಯವಾದರೆ ಇದು ಉಳಿಸಲ್ಪಟ್ಟು ತೆರೆದಿರುತ್ತದೆ, ಅಥವಾ ನೀವು ಇದನ್ನು ರದ್ದುಗೊಳಿಸಬಹುದು.",
        assignedCollectorLabel: "ನಿಯೋಜಿತ ಸಂಗ್ರಹಕಾರರು",
        loginCardTag: "ಡೆಮೋ ಲಾಗಿನ್",
        loginCardTitle: "ಫೋನ್ ಸಂಖ್ಯೆಯಿಂದ ಸೈನ್ ಇನ್ ಮಾಡಿ",
        loginDemoNotice: "ಫ್ರಂಟ್‌ಎಂಡ್ ಡೆಮೋ ಮಾತ್ರ — OTP ಈ ಪರದೆಯಲ್ಲೇ ಸಿಮ್ಯುಲೇಟ್ ಆಗುತ್ತದೆ. ನಿಜವಾದ SMS ಅಥವಾ ಸರ್ವರ್ ಪರಿಶೀಲನೆ ಇಲ್ಲ.",
        loginRoleLabel: "ಪಾತ್ರ ಆಯ್ಕೆಮಾಡಿ",
        loginPhoneLabel: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (10 ಅಂಕಿಗಳು)",
        loginPhonePlaceholder: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ",
        sendOtpBtn: "ಡೆಮೋ OTP ಕಳುಹಿಸಿ →",
        demoOtpBannerLabel: "ಡೆಮೋ OTP (ಸಿಮ್ಯುಲೇಟೆಡ್ — SMS ಕಳುಹಿಸಲಾಗಿಲ್ಲ):",
        otpInputLabel: "6 ಅಂಕಿಯ ಡೆಮೋ OTP ನಮೂದಿಸಿ",
        otpInputPlaceholder: "6 ಅಂಕಿಯ OTP ನಮೂದಿಸಿ",
        verifyOtpBtn: "ಪರಿಶೀಲಿಸಿ ಮುಂದುವರಿಸಿ →",
        resendOtpBtn: "ಡೆಮೋ OTP ಮರುಕಳುಹಿಸಿ",
        changePhoneRoleBtn: "ಸಂಖ್ಯೆ / ಪಾತ್ರ ಬದಲಿಸಿ",
        logoutBtn: "ಲಾಗೌಟ್",
        signedInCustomerLabel: "ಗ್ರಾಹಕ",
        signedInCollectorLabel: "ಸಂಗ್ರಹಕಾರ",
        authInvalidPhoneError: "ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
        authOtpSentInfo: "ಕೆಳಗೆ ಡೆಮೋ OTP ರಚಿಸಲಾಗಿದೆ. ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಲು ಅದನ್ನು ನಮೂದಿಸಿ.",
        authOtpRequiredError: "ದಯವಿಟ್ಟು ಮೇಲೆ ತೋರಿಸಿರುವ 6 ಅಂಕಿಯ ಡೆಮೋ OTP ನಮೂದಿಸಿ.",
        authOtpInvalidError: "ತಪ್ಪು ಡೆಮೋ OTP. ಮೇಲಿನ ಕೋಡ್ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಮರುಕಳುಹಿಸಿ.",
        authOtpExpiredError: "OTP ಅವಧಿ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಹೊಸ OTP ವಿನಂತಿಸಿ.",
        authRoleGuardError: "ಈ ಕ್ರಿಯೆ ನಡೆಸಲು ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾತ್ರದಲ್ಲಿ ಲಾಗಿನ್ ಮಾಡಿ.",
        authOwnershipError: "ನಿಮ್ಮ ಸೈನ್-ಇನ್ ಖಾತೆಯ ವಿನಂತಿಗಳನ್ನು ಮಾತ್ರ ನೀವು ಬದಲಾಯಿಸಬಹುದು.",
        otpCountdownLabel: "OTP ಉಳಿದ ಸಮಯ",
        otpExpiredTimerLabel: "ಅವಧಿ ಮುಗಿದಿದೆ",
        collectorTabHome: "ಹೋಮ್",
        collectorTabLive: "ಆನ್‌ಲೈನ್ ಆಗಿ",
        collectorTabHistory: "ಇತಿಹಾಸ",
        collectorHomeCtaTitle: "ಸ್ಕ್ರ್ಯಾಪ್ ಪಿಕಪ್‌ಗೆ ಸಿದ್ಧರಿದ್ದೀರಾ?",
        collectorHomeCtaDesc: "ಕೆಳಗೆ ನಿಮ್ಮ ಸೇವಾ-ಮೂಲ GPS ಸ್ಥಳ ಉಳಿಸಲಾಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ, ನಂತರ ಹತ್ತಿರದ ವಿನಂತಿಗಳನ್ನು ಪಡೆಯಲು 'ಆನ್‌ಲೈನ್ ಆಗಿ' ತೆರೆಯಿರಿ.",
        collectorOpenLiveBtn: "ಆನ್‌ಲೈನ್ ಆಗಿ ಪಿಕಪ್‌ಗಳನ್ನು ನೋಡಿ →",
        optionalTag: "(ಐಚ್ಛಿಕ)",
        requiredGpsNote: "1 ಕಿಮೀ ಹೊಂದಾಣಿಕೆಗೆ ಅಗತ್ಯವಿದೆ",
        defaultServiceBaseLabel: "GPS ಸೇವಾ ಮೂಲ",
        baseGpsRequiredMessage: "ನಿಮ್ಮ ಸೇವಾ-ಮೂಲ ಸ್ಥಳವನ್ನು ಹೊಂದಿಸಲು ದಯವಿಟ್ಟು ಮೊದಲು 'ಪ್ರಸ್ತುತ ಸ್ಥಳ ಬಳಸಿ (GPS)' ಟ್ಯಾಪ್ ಮಾಡಿ.",
        collectorStatusOnlineBadge: "ಆನ್‌ಲೈನ್ • ಹತ್ತಿರದ ವಿನಂತಿಗಳು ಬರುತ್ತಿವೆ",
        collectorStatusOfflineBadge: "ಆಫ್‌ಲೈನ್ • ಗ್ರಾಹಕರಿಗೆ ಕಾಣಿಸುವುದಿಲ್ಲ",
        liveSubFilterAll: "ಎಲ್ಲಾ ಸಕ್ರಿಯ",
        liveSubFilterNearby: "ಹತ್ತಿರದ ವಿನಂತಿಗಳು",
        liveSubFilterTrips: "ಯೋಜಿತ ಟ್ರಿಪ್‌ಗಳು",
        incomingPopupTag: "ಹೊಸ ಹತ್ತಿರದ ವಿನಂತಿ",
        incomingPopupViewBtn: "ಆನ್‌ಲೈನ್ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ನೋಡಿ",
        incomingPopupDismissBtn: "ಮುಚ್ಚಿ",
        weightPendingPickupLabel: "ತೂಕ ಬಾಕಿ – ಪಿಕಪ್ ಸಮಯದಲ್ಲಿ ಅಳೆಯಲಾಗುತ್ತದೆ",
        selectMaterialsOnlyLabel: "ಸ್ಕ್ರ್ಯಾಪ್ ವಸ್ತುಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        weighingNoticeTitle: "ಬೆಲೆ ಮತ್ತು ತೂಕ ವಿವರ",
        weighedAtPickupBadge: "ಪಿಕಪ್‌ನಲ್ಲಿ ತೂಕ",
        weighingNoticePrompt: "ಮೇಲೆ ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಸ್ಕ್ರ್ಯಾಪ್ ವಸ್ತುಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಅಂತಿಮ ಮೊತ್ತವನ್ನು ಲೆಕ್ಕಹಾಕಲು ಸಂಗ್ರಹಕಾರರು ಪಿಕಪ್ ಸ್ಥಳದಲ್ಲಿ ತೂಕ ಮಾಡುತ್ತಾರೆ.",
        weighingNoticeDisclaimer: "ಮುಂಚಿತವಾಗಿ ಒಟ್ಟು ಅಂದಾಜು ಪಾವತಿಯನ್ನು ತೋರಿಸಲಾಗುವುದಿಲ್ಲ. ಅಂತಿಮ ಪಾವತಿಯು ನಿಜವಾದ ಅಳೆದ ತೂಕ, ಇಂದಿನ ಪ್ರತಿ ಕೆಜಿ ದರ ಮತ್ತು ಗುಣಮಟ್ಟವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
        addressLockedHint: "ವಿಳಾಸ ಮತ್ತು ಗುರುತು ಕ್ಷೇತ್ರಗಳನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಲು ಮೊದಲು ಮೇಲೆ ನಿಮ್ಮ ಪ್ರಸ್ತುತ GPS ಸ್ಥಳವನ್ನು ಸೆರೆಹಿಡಿಯಿರಿ.",
        addressUnlockedHint: "GPS ಸ್ಥಳವನ್ನು ಸೆರೆಹಿಡಿಯಲಾಗಿದೆ — ಈಗ ನೀವು ನಿಮ್ಮ ಪಿಕಪ್ ವಿಳಾಸ ಮತ್ತು ಗುರುತನ್ನು ನಮೂದಿಸಬಹುದು.",
        retryGpsBtn: "🔄 GPS ಸ್ಥಳವನ್ನು ಮರುಪ್ರಯತ್ನಿಸಿ",
        successUnweighed: "ನಿಮ್ಮ ಪಿಕಪ್ ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ! ಸಂಗ್ರಹಕಾರರು ಪಿಕಪ್ ಸ್ಥಳದಲ್ಲಿ ಸ್ಕ್ರ್ಯಾಪ್ ತೂಕ ಮಾಡುತ್ತಾರೆ.",
        unmatchedSavedNoBaseUnweighed: "ವಿನಂತಿಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ, ಆದರೆ ಇನ್ನೂ ಯಾವುದೇ ಸಂಗ್ರಹಕಾರರ ಸೇವಾ ಸ್ಥಳವನ್ನು ಉಳಿಸಲಾಗಿಲ್ಲ. ಹತ್ತಿರದಲ್ಲಿ ಹೊಂದಾಣಿಕೆಯಾದಾಗ ಸಂಗ್ರಹಕಾರರು ಪಿಕಪ್‌ನಲ್ಲಿ ತೂಕ ಮಾಡುತ್ತಾರೆ.",
        unmatchedSavedNoOnlineUnweighed: "ವಿನಂತಿಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ, ಆದರೆ ಪ್ರಸ್ತುತ ಯಾವುದೇ ಸಂಗ್ರಹಕಾರರು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿಲ್ಲ. ಹತ್ತಿರದಲ್ಲಿ ಯಾರಾದರೂ ಆನ್‌ಲೈನ್‌ಗೆ ಬಂದಾಗ ಇದು ಕಾಣಿಸುತ್ತದೆ.",
        unmatchedSavedNoEligibleUnweighed: "ವಿನಂತಿಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ, ಆದರೆ ಪ್ರಸ್ತುತ {maxRadius} {kmUnit} ಒಳಗೆ ತೂಕ ಮಾಡದ ಪಿಕಪ್ ಸ್ವೀಕರಿಸಲು ಹತ್ತಿರದ ಸಂಗ್ರಹಕಾರರು ಲಭ್ಯವಿಲ್ಲ.",
        feedbackActiveUnweighedLimit: "ಸ್ವೀಕರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ: ನಿಮ್ಮ ಬಳಿ ಈಗಾಗಲೇ ಸಕ್ರಿಯ ತೂಕ ಮಾಡದ ಪಿಕಪ್ ಇದೆ. ಮತ್ತೊಂದು ತೂಕ ಮಾಡದ ವಿನಂತಿಯನ್ನು ಸ್ವೀಕರಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಅದನ್ನು ತೂಕ ಮಾಡಿ ಪೂರ್ಣಗೊಳಿಸಿ.",
        feedbackCapacityFullUnweighed: "ಸ್ವೀಕರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ: ವಾಹನವು ಈಗಾಗಲೇ {currentLoad} {kgUnit} / {max} {kgUnit} ಸಾಮರ್ಥ್ಯದಲ್ಲಿದೆ.",
        feedbackAcceptedUnweighed: "ಪಿಕಪ್ ಸ್ವೀಕರಿಸಲಾಗಿದೆ! ಪಿಕಪ್ ಸ್ಥಳದಲ್ಲಿ ತೂಕ ಅಳೆಯಲಾಗುತ್ತದೆ (ಮತ್ತೊಂದು ತೂಕ ಮಾಡದ ವಿನಂತಿಯನ್ನು ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ಇದನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ).",
        pooledUnweighedLimitError: "ಒಂದು ಬಾರಿಗೆ ಕೇವಲ ಒಂದು ತೂಕ ಮಾಡದ ಪಿಕಪ್‌ಗೆ ಮಾತ್ರ ಅನುಮತಿ ಇದೆ (ಸಕ್ರಿಯ ಪಿಕಪ್‌ಗಳು ಮತ್ತು ಆಯ್ದ ಟ್ರಿಪ್ ಸ್ಟಾಪ್‌ಗಳು ಸೇರಿದಂತೆ).",
        unweighedActiveLoadNote: "+ ತೂಕ ಬಾಕಿ ಪಿಕಪ್",
        completeCapacityExceededError: "ಪೂರ್ಣಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ: ನಿಜವಾದ ತೂಕದಿಂದ ಸಕ್ರಿಯ ಟ್ರಿಪ್ ಲೋಡ್ {projected} {kgUnit} ಆಗುತ್ತದೆ, ಇದು {max} {kgUnit} ವಾಹನ ಸಾಮರ್ಥ್ಯವನ್ನು ಮೀರಿದೆ.",
        demoEntryTag: "ಸ್ಪರ್ಧೆ ಸ್ಯಾಂಡ್‌ಬಾಕ್ಸ್",
        demoEntryBtn: "🏆 ಸ್ಪರ್ಧೆ ಡೆಮೋ ಮೋಡ್ ತೆರೆಯಿರಿ",
        demoPreviewTitle: "ಸ್ಪರ್ಧೆ ಡೆಮೋ ಮೋಡ್ ಸಿದ್ಧ",
        demoPreviewDesc: "ತಾತ್ಕಾಲಿಕ ಸೆಷನ್ ಸ್ಟೋರೇಜ್‌ನಲ್ಲಿ 3 ಮಾದರಿ ವಿನಂತಿಗಳೊಂದಿಗೆ ಗ್ರಾಹಕ ಮತ್ತು ಸಂಗ್ರಹಕಾರರ ಹರಿವನ್ನು ಪ್ರಯತ್ನಿಸಿ. ಸಾಮಾನ್ಯ OTP ಮತ್ತು ಉಳಿಸಿದ ದಾಖಲೆಗಳು ಬದಲಾಗುವುದಿಲ್ಲ.",
        demoOtpSkipBtn: "OTP ಬಿಟ್ಟು ಡೆಮೋ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ →",
        demoExitPreviewBtn: "ಸಾಮಾನ್ಯ OTP ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ",
        demoBannerTag: "ಸ್ಪರ್ಧೆ ಡೆಮೋ ಮೋಡ್",
        demoBannerNotice: "ಮಾದರಿ ಡೇಟಾದೊಂದಿಗೆ ಪ್ರತ್ಯೇಕ ಸೆಷನ್-ಮಾತ್ರ ಸ್ಯಾಂಡ್‌ಬಾಕ್ಸ್. ಉಳಿಸಿದ ದಾಖಲೆಗಳು ಸುರಕ್ಷಿತವಾಗಿವೆ.",
        demoSwitchToCollectorBtn: "ಡೆಮೋ ಸಂಗ್ರಹಕಾರರಿಗೆ ಬದಲಿಸಿ",
        demoSwitchToCustomerBtn: "ಡೆಮೋ ಗ್ರಾಹಕರಿಗೆ ಬದಲಿಸಿ",
        demoResetBtn: "ಡೆಮೋ ಡೇಟಾ ಮರುಹೊಂದಿಸಿ",
        demoExitBtn: "ಡೆಮೋ ಮೋಡ್‌ನಿಂದ ನಿರ್ಗಮಿಸಿ",
        demoSampleBadge: "ಮಾದರಿ",
        demoGoOnlinePrompt: "ಡೆಮೋ ಸಿದ್ಧವಾಗಿದೆ — ಹತ್ತಿರದ 3 ಮಾದರಿ ಪಿಕಪ್ ವಿನಂತಿಗಳನ್ನು ನೋಡಲು ಮೇಲೆ 'ಆನ್‌ಲೈನ್‌ಗೆ ಹೋಗಿ' ಕ್ಲಿಕ್ ಮಾಡಿ.",
        demoSampleBaseLabel: "ಡೆಮೋ ಸೇವಾ ಮೂಲ",
        demoSampleLoc1: "ಮಾದರಿ ಪಿಕಪ್ ಸ್ಥಳ 1",
        demoSampleLandmark1: "ಮಾದರಿ ಗುರುತು A",
        demoSampleLoc2: "ಮಾದರಿ ಪಿಕಪ್ ಸ್ಥಳ 2",
        demoSampleLandmark2: "ಮಾದರಿ ಗುರುತು B",
        demoSampleLoc3: "ಮಾದರಿ ಪಿಕಪ್ ಸ್ಥಳ 3",
        demoSampleLandmark3: "ಮಾದರಿ ಗುರುತು C",
        demoResetSuccessFeedback: "ಡೆಮೋ ಮಾದರಿ ಡೇಟಾ ಮರುಹೊಂದಿಸಲಾಗಿದೆ (ಆನ್‌ಲೈನ್‌ಗೆ ಹೋದಾಗ 3 ಮಾದರಿ ವಿನಂತಿಗಳು ಸಿದ್ಧ).",
        demoStorageErrorFeedback: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ತಾತ್ಕಾಲಿಕ ಡೆಮೋ ಸೆಷನ್ ಸ್ಟೋರೇಜ್ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ."
    },

    ml: {
        getStarted: "ആരംഭിക്കുക →",
        heroTitle: "നിങ്ങളുടെ പഴയ വസ്തുക്കൾക്ക് പുതിയ ജീവിതം നൽകൂ.",
        heroDescription: "അടുത്തുള്ള ശേഖരിക്കുന്നവരുമായി ബന്ധപ്പെടുകയും പിക്കപ്പ് ബുക്ക് ചെയ്യുകയും ചെയ്യുക.",
        journeyTitle: "പഴയ വസ്തുക്കളിൽ നിന്ന് നല്ല നാളെയിലേക്ക്.",
        customerRole: "ഞാൻ ഉപഭോക്താവാണ്",
        collectorRole: "ഞാൻ ശേഖരിക്കുന്നയാളാണ്",
        customerTitle: "ScrapConnect-ലേക്ക് സ്വാഗതം!",
        collectorTitle: "ശേഖരിക്കുന്നയാൾക്ക് സ്വാഗതം!",
        schedulePickup: "സ്ക്രാപ്പ് പിക്കപ്പ് ബുക്ക് ചെയ്യുക",
        selectMaterial: "വസ്തുവിന്റെ തരം തിരഞ്ഞെടുക്കുക",
        weightLabel: "ഏകദേശ ഭാരം (കിലോ)",
        locationLabel: "പിക്കപ്പ് സ്ഥലം",
        landmarkLabel: "സമീപത്തെ അടയാളം",
        submitRequest: "പിക്കപ്പ് അഭ്യർത്ഥന അയയ്ക്കുക →",
        scrapPrices: "ഇന്നത്തെ ഏകദേശ സ്ക്രാപ്പ് വിലകൾ",
        availability: "എന്റെ ലഭ്യത",
        goOnline: "ഓൺലൈനാകുക",
        goOffline: "ഓഫ്‌ലൈനാകുക",
        nearbyRequests: "സമീപത്തുള്ള അഭ്യർത്ഥനകൾ",
        noRequests: "പിക്കപ്പ് അഭ്യർത്ഥനകളൊന്നുമില്ല",
        backHome: "← ഹോമിലേക്ക് മടങ്ങുക",
        success: "നിങ്ങളുടെ പിക്കപ്പ് അഭ്യർത്ഥന വിജയകരമായി അയച്ചു!",
        error: "ദയവായി എല്ലാ വിവരങ്ങളും ശരിയായി പൂരിപ്പിക്കുക.",
        payoutPreviewLabel: "ഏകദേശ തുക",
        payoutPrompt: "ഏകദേശ തുക കാണാൻ വസ്തുവും ഭാരവും നൽകുക.",
        payoutDisclaimer: "ഇത് ഒരു ഏകദേശ കണക്ക് മാത്രമാണ്. അന്തിമ തുക യഥാർത്ഥ തൂക്കത്തെയും ഗുണനിലവാരത്തെയും ആശ്രയിച്ചിരിക്കും.",
        payoutCapacityNote: "കുറിപ്പ്: ഇത് ഒരു ട്രിപ്പിന്റെ 40 കിലോ പരിധി കവിയുന്നു.",
        duplicateError: "ഈ പിക്കപ്പ് അഭ്യർത്ഥന ഇതിനകം തീർപ്പുകൽപ്പിക്കാത്തതാണ്.",
        cancelSuccess: "പിക്കപ്പ് അഭ്യർത്ഥന റദ്ദാക്കി.",
        yourRequests: "എന്റെ പിക്കപ്പ് അഭ്യർത്ഥനകൾ",
        customerNoRequests: "നിങ്ങൾ അയച്ച പിക്കപ്പ് അഭ്യർത്ഥനകളും അവയുടെ നിലയും ഇവിടെ കാണാം.",
        estimateSubjectNote: "തൂക്കവും ഗുണനിലവാരവും അനുസരിച്ച്",
        statusHintPending: "അടുത്തുള്ള ശേഖരിക്കുന്നയാളുടെ സ്വീകരണത്തിനായി കാത്തിരിക്കുന്നു.",
        statusHintAccepted: "ശേഖരിക്കുന്നയാൾ സ്വീകരിച്ചു — പിക്കപ്പ് നിശ്ചയിച്ചു.",
        statusHintCompleted: "പിക്കപ്പ് പൂർത്തിയായി.",
        statusHintRejected: "ശേഖരിക്കുന്നയാൾ നിരസിച്ചു. നിങ്ങൾക്ക് പുതിയ അഭ്യർത്ഥന അയയ്ക്കാം.",
        statusHintCancelled: "നിങ്ങൾ റദ്ദാക്കി.",
        selectMaterialsLabel: "സ്ക്രാപ്പ് വസ്തുക്കളും ഏകദേശ ഭാരവും",
        chooseMaterial: "വസ്തു തിരഞ്ഞെടുക്കുക",
        addMaterialBtn: "+ മറ്റൊരു വസ്തു ചേർക്കുക",
        totalWeightLabel: "ആകെ ഭാരം",
        mixedScrapLabel: "മിക്സഡ് സ്ക്രാപ്പ്",
        selectForPool: "ട്രിപ്പിനായി തിരഞ്ഞെടുക്കുക",
        acceptPooledBtn: "പ്ലാൻഡ് ട്രിപ്പ് സൃഷ്ടിക്കുക",
        clearSelectionBtn: "മായ്ക്കുക",
        pooledBatchNote: "പ്ലാൻഡ് ട്രിപ്പ് സൃഷ്ടിക്കുന്നത് തിരഞ്ഞെടുത്ത അഭ്യർത്ഥനകളെ സ്റ്റോപ്പ് ക്രമത്തിൽ ഒരുമിച്ച് സ്വീകരിക്കും (റൂട്ട് മാപ്പിംഗ്/ETA ബാക്കിയാണ്).",
        plannedTripsTag: "പ്ലാൻഡ് ട്രിപ്പുകൾ",
        plannedTripsTitle: "എന്റെ പ്ലാൻഡ് പിക്കപ്പ് ട്രിപ്പുകൾ",
        noPlannedTrips: "ഇതുവരെ പ്ലാൻഡ് ട്രിപ്പുകളൊന്നുമില്ല. ട്രിപ്പ് സൃഷ്ടിക്കാൻ താഴെയുള്ള തീർപ്പുകൽപ്പിക്കാത്ത അഭ്യർത്ഥനകൾ തിരഞ്ഞെടുക്കുക.",
        startPickupBtn: "ഈ പിക്കപ്പ് ആരംഭിക്കുക",
        releaseBtn: "പെൻഡിംഗിലേക്ക് തിരികെ അയയ്ക്കുക",
        etaPendingNote: "ETA: റൂട്ട് മാപ്പിംഗ് ബാക്കിയാണ്",
        pickupStartedLabel: "പിക്കപ്പ് ആരംഭിച്ചു",
        cutoffBlockedMsg: "ഈ പിക്കപ്പ് ഇതിനകം ആരംഭിച്ചതിനാൽ ഇനി റദ്ദാക്കാനാകില്ല.",
        cancelAcceptedHint: "പിക്കപ്പ് ആരംഭിക്കുന്നത് വരെ നിങ്ങൾക്ക് റദ്ദാക്കാം.",
        moveUpLabel: "മുകളിലേക്ക് നീക്കുക",
        moveDownLabel: "താഴേക്ക് നീക്കുക",
        pickupCoordsLabel: "പിക്കപ്പ് GPS സ്ഥലം (1 കി.മീ ചുറ്റളവ് പൊരുത്തത്തിന്)",
        useGpsBtn: "📍 നിലവിലെ സ്ഥലം ഉപയോഗിക്കുക (GPS)",
        invalidCoordsError: "1 കി.മീ ചുറ്റളവിലുള്ള ശേഖരിക്കുന്നവർക്ക് നിങ്ങളുടെ അഭ്യർത്ഥന കാണുന്നതിന് അയയ്ക്കുന്നതിന് മുമ്പ് ദയവായി 'നിലവിലെ സ്ഥലം ഉപയോഗിക്കുക (GPS)' ടാപ്പ് ചെയ്യുക.",
        gpsLocating: "നിങ്ങളുടെ നിലവിലെ GPS സ്ഥാനം കണ്ടെത്തുന്നു...",
        gpsSuccess: "നിലവിലെ GPS സ്ഥാനം ലഭിച്ചു.",
        gpsDenied: "ലൊക്കേഷൻ അനുമതി നിരസിച്ചു. ദയവായി ബ്രൗസറിൽ ലൊക്കേഷൻ അനുമതി നൽകി 'നിലവിലെ സ്ഥലം ഉപയോഗിക്കുക (GPS)' ടാപ്പ് ചെയ്യുക.",
        gpsUnavailable: "നിങ്ങളുടെ നിലവിലെ GPS സ്ഥാനം ലഭ്യമായില്ല. ദയവായി ഉപകരണത്തിന്റെ ലൊക്കേഷൻ ക്രമീകരണങ്ങൾ പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.",
        gpsUnsupported: "ഈ ബ്രൗസറിൽ GPS സ്ഥലം പിന്തുണയ്ക്കുന്നില്ല. 1 കി.മീ പൊരുത്തപ്പെടുത്തലിന് ബ്രൗസർ ലൊക്കേഷൻ അനുമതി ആവശ്യമാണ്.",
        serviceBaseTitle: "സർവീസ്-ബേസ് സ്ഥലം",
        serviceBaseSubtitle: "1 കി.മീ ചുറ്റളവിലുള്ള ഉപഭോക്തൃ അഭ്യർത്ഥനകൾ കാണുന്നതിന് ഒരു സ്ഥിര ബേസ് സ്ഥലം സജ്ജമാക്കുക.",
        baseLabelInput: "ബേസ് പ്രദേശം / സ്ഥലത്തിന്റെ പേര്",
        saveBaseBtn: "ബേസ് സ്ഥലം സംരക്ഷിക്കുക",
        editBaseBtn: "ബേസ് സ്ഥലം മാറ്റുക",
        cancelBaseEditBtn: "റദ്ദാക്കുക",
        baseNotSetShort: "സജ്ജമാക്കിയിട്ടില്ല",
        radiusMatchingNote: "1 കി.മീ ഹാവർസൈൻ ചുറ്റളവ് പൊരുത്തപ്പെടുത്തൽ",
        baseRequiredMessage: "എന്റെ സർവീസ്-ബേസ് സ്ഥലം തിരഞ്ഞെടുക്കുക",
        baseSavedMessage: "സർവീസ്-ബേസ് സ്ഥലം സംരക്ഷിച്ചു. 1 കി.മീ ഉള്ളിലെ സമീപ അഭ്യർത്ഥനകൾ കാണിക്കുന്നു.",
        baseInvalidMessage: "ദയവായി ബേസ് സ്ഥലത്തിന്റെ പേര് നൽകി ആദ്യം 'നിലവിലെ സ്ഥലം ഉപയോഗിക്കുക (GPS)' ടാപ്പ് ചെയ്യുക.",
        kmAwayLabel: "കി.മീ അകലെ",
        noNearbyWithinRadius: "നിങ്ങൾ സംരക്ഷിച്ച സർവീസ്-ബേസ് സ്ഥലത്തിന്റെ 1 കി.മീ ചുറ്റളവിൽ പിക്കപ്പ് അഭ്യർത്ഥനകളൊന്നുമില്ല.",
        heroTitleLead: "നിങ്ങളുടെ പഴയ വസ്തുക്കൾക്ക്",
        heroTitleAccent: "പുതിയ ജീവിതം നൽകൂ.",
        tag: "♻ സ്മാർട്ട് റീസൈക്ലിംഗ് പ്ലാറ്റ്ഫോം",
        heroNote: "🌱 ലളിതം. സ്മാർട്ട്. സുസ്ഥിരം.",
        pageTitle: "ScrapConnect | സ്മാർട്ട് സ്ക്രാപ്പ് ശേഖരണം",
        footerText: "© 2026 ScrapConnect | റീസൈക്ലിംഗ് എളുപ്പമാക്കുന്നു 🌱",
        heroCardTag: "സ്മാർട്ട് പിക്കപ്പ്",
        heroCardTitle: "പിക്കപ്പ് ലളിതമാക്കി",
        heroCardLive: "● ലൈവ്",
        heroCardPickupTag: "നിങ്ങളുടെ പിക്കപ്പ്",
        heroCardScrapDesc: "മിക്സഡ് റീസൈക്ലിംഗ് സ്ക്രാപ്പ്",
        heroCardWeight: "15 കി.ഗ്രാം",
        heroCardCollector: "അടുത്തുള്ള ശേഖരിക്കുന്നയാൾ",
        heroCardReady: "പിക്കപ്പിന് തയ്യാർ",
        heroCardFooter: "വൃത്തിയുള്ളൊരു അയൽപക്കം ഇവിടെ തുടങ്ങുന്നു.",
        ourProcess: "ഞങ്ങളുടെ പ്രക്രിയ",
        journeyDescription: "ഉത്തരവാദിത്തമുള്ള റീസൈക്ലിംഗിലേക്കുള്ള ലളിതമായ യാത്ര.",
        doorstep: "നിങ്ങളുടെ വീട്ടുവാതിൽക്കൽ",
        doorstepText: "നിങ്ങളുടെ സ്ക്രാപ്പ് പിക്കപ്പ് അഭ്യർത്ഥന സമർപ്പിക്കുക.",
        nearbyCollector: "അടുത്തുള്ള ശേഖരിക്കുന്നയാൾ",
        collectorText: "പ്രാദേശിക ശേഖരിക്കുന്നയാളുമായി ബന്ധപ്പെടുക.",
        recycling: "റീസൈക്ലിംഗ്",
        recyclingText: "റീസൈക്കിൾ ചെയ്യാവുന്ന വസ്തുക്കൾക്ക് മറ്റൊരു ജീവിതം നൽകുക.",
        whatWeCollect: "ഞങ്ങൾ ശേഖരിക്കുന്നത്",
        materialsTitle: "ഓരോ വസ്തുവിനും രണ്ടാമതൊരു അവസരമുണ്ട്.",
        materialsDescription: "സാധാരണ റീസൈക്കിൾ ചെയ്യാവുന്ന വസ്തുക്കൾ കാണുക.",
        paper: "പേപ്പർ",
        cardboard: "കാർഡ്ബോർഡ്",
        plastic: "പ്ലാസ്റ്റിക്",
        metal: "ലോഹം",
        iron: "ഇരുമ്പ്",
        otherMetal: "മറ്റ് ലോഹം",
        whyUs: "എന്തുകൊണ്ട് ScrapConnect?",
        whyTitle: "ജനങ്ങൾക്കായി നിർമ്മിച്ചത്. പ്രകൃതിയിൽ നിന്ന് പ്രചോദനം ഉൾക്കൊണ്ടത്.",
        nearbyMatching: "സമീപ പൊരുത്തപ്പെടുത്തൽ",
        nearbyMatchingText: "ലഭ്യമായ പ്രാദേശിക ശേഖരിക്കുന്നവരുമായി ഉപഭോക്താക്കളെ ബന്ധിപ്പിക്കുന്നു.",
        flexiblePickups: "സൗകര്യപ്രദമായ പിക്കപ്പുകൾ",
        flexiblePickupsText: "വ്യക്തിഗത പിക്കപ്പുകളോ അനുയോജ്യമായ പൂൾഡ് ട്രിപ്പുകളോ തിരഞ്ഞെടുക്കുക.",
        multipleLanguages: "ഒന്നിലധികം ഭാഷകൾ",
        multipleLanguagesText: "കൂടുതൽ ഇന്ത്യൻ ഉപയോക്താക്കൾക്ക് പ്ലാറ്റ്ഫോം ലഭ്യമാക്കുന്നു.",
        lowData: "കുറഞ്ഞ ഡാറ്റ ഉപയോഗം",
        lowDataText: "അനാവശ്യ ഇന്റർനെറ്റ് ഉപയോഗം കുറയ്ക്കാൻ രൂപകൽപ്പന ചെയ്തത്.",
        customerPanel: "ഉപഭോക്തൃ പാനൽ",
        customerWelcome: "നിങ്ങളുടെ റീസൈക്കിൾ ചെയ്യാവുന്ന മാലിന്യത്തെ മൂല്യവത്തായ ഒന്നാക്കി മാറ്റുക.",
        requestDescription: "നിങ്ങൾ എന്ത് റീസൈക്കിൾ ചെയ്യാൻ ആഗ്രഹിക്കുന്നുവെന്ന് ഞങ്ങളോട് പറയുക.",
        samplePrices: "കിലോഗ്രാമിന് മാതൃകാ ഡെമോ വിലകൾ.",
        priceNote: "ഇവ പ്രദർശനത്തിനുള്ള മാതൃകാ വിലകളാണ്. അന്തിമ വില വസ്തുവിന്റെ ഗുണനിലവാരത്തെയും ഭാരത്തെയും ആശ്രയിച്ചിരിക്കും.",
        requestTrackerTag: "അഭ്യർത്ഥന ട്രാക്കർ",
        collectorPanel: "ശേഖരിക്കുന്നയാളുടെ പാനൽ",
        collectorWelcome: "സമീപത്തെ സ്ക്രാപ്പ് പിക്കപ്പ് അവസരങ്ങൾ കണ്ടെത്തുക.",
        availabilityDescription: "നിങ്ങൾ എപ്പോൾ ലഭ്യമാണെന്ന് സമീപത്തെ ഉപഭോക്താക്കളെ അറിയിക്കുക.",
        vehicleCapacity: "വാഹന ശേഷി",
        pickupRequests: "പിക്കപ്പ് അഭ്യർത്ഥനകൾ",
        pickupOpportunities: "പിക്കപ്പ് അവസരങ്ങൾ",
        newRequests: "പുതിയ സമീപ അഭ്യർത്ഥനകൾ ഇവിടെ കാണാം.",
        materialSelectAria: "സ്ക്രാപ്പ് വസ്തു",
        weightPlaceholder: "ഭാരം (കി.ഗ്രാം)",
        weightAria: "ഏകദേശ ഭാരം (കി.ഗ്രാം)",
        removeMaterialTitle: "വസ്തു നീക്കം ചെയ്യുക",
        locationPlaceholder: "നിങ്ങളുടെ പ്രദേശം അല്ലെങ്കിൽ സ്ഥലം നൽകുക",
        landmarkPlaceholder: "അടുത്തുള്ള ഒരു അടയാളം നൽകുക",
        baseLabelPlaceholder: "ഉദാ. അഡാജൻ ഡിപ്പോ",
        kgUnit: "കി.ഗ്രാം",
        estPrefix: "ഏകദേശം",
        statusPending: "തീർപ്പുകൽപ്പിക്കാത്തത്",
        statusAccepted: "സ്വീകരിച്ചു",
        statusRejected: "നിരസിച്ചു",
        statusCompleted: "പൂർത്തിയായി",
        statusCancelled: "റദ്ദാക്കി",
        tripStatusPlanned: "പ്ലാൻ ചെയ്തത്",
        tripStatusInProgress: "പുരോഗതിയിൽ",
        tripStatusCompleted: "പൂർത്തിയായി",
        acceptBtn: "സ്വീകരിക്കുക",
        rejectBtn: "നിരസിക്കുക",
        completeBtn: "പൂർത്തിയായതായി അടയാളപ്പെടുത്തുക",
        cancelBtn: "റദ്ദാക്കുക",
        nearLabel: "സമീപം",
        requestedAtLabel: "അഭ്യർത്ഥിച്ച സമയം",
        justNowLabel: "ഇപ്പോൾ തന്നെ",
        tripPrefix: "ട്രിപ്പ്",
        stopLabel: "സ്റ്റോപ്പ്",
        ofLabel: "ൽ",
        stopsUnit: "സ്റ്റോപ്പ്(കൾ)",
        activeLoadLabel: "സജീവ ഭാരം",
        totalLabel: "ആകെ",
        availableCountLabel: "ലഭ്യം",
        loadedCountLabel: "ലോഡ് ചെയ്തു",
        selectedCountLabel: "തിരഞ്ഞെടുത്തു",
        projectedLoadLabel: "പ്രതീക്ഷിക്കുന്ന ഭാരം",
        projectedCapacityError: "പ്രതീക്ഷിക്കുന്ന ഭാരം ({projected} {kgUnit}) {max} {kgUnit} വാഹന ശേഷിയെക്കാൾ കൂടുതലാണ്.",
        feedbackOnlineFirstAccept: "പിക്കപ്പ് അഭ്യർത്ഥനകൾ സ്വീകരിക്കുന്നതിന് മുമ്പ് ദയവായി ഓൺലൈനാകുക.",
        feedbackOutsideRadius: "സ്വീകരിക്കാനാകില്ല: അഭ്യർത്ഥന നിങ്ങളുടെ 1 കി.മീ സേവന പരിധിക്ക് പുറത്താണ്.",
        feedbackCapacityExceededSingle: "സ്വീകരിക്കാനാകില്ല: {reqWeight} {kgUnit} ഭാരം {max} {kgUnit} വാഹന ശേഷിയെക്കാൾ കൂടുതലാണ് (നിലവിൽ {currentLoad} {kgUnit} ലോഡ് ചെയ്തിട്ടുണ്ട്).",
        feedbackAcceptedSingle: "പിക്കപ്പ് സ്വീകരിച്ചു ({nextLoad} {kgUnit} / {max} {kgUnit} ലോഡ് ചെയ്തു).",
        feedbackOnlineFirstTrip: "പ്ലാൻഡ് ട്രിപ്പ് സൃഷ്ടിക്കുന്നതിന് മുമ്പ് ദയവായി ഓൺലൈനാകുക.",
        feedbackTripCancelledUnavailable: "ട്രിപ്പ് സൃഷ്ടിക്കൽ റദ്ദാക്കി: തിരഞ്ഞെടുത്ത ഒന്നോ അതിലധികമോ അഭ്യർത്ഥനകൾ 1 കി.മീ ചുറ്റളവിൽ ഇനി തീർപ്പുകൽപ്പിക്കാത്തതല്ല. അഭ്യർത്ഥനകളൊന്നും സ്വീകരിച്ചില്ല.",
        feedbackTripCancelledCapacity: "ട്രിപ്പ് സൃഷ്ടിക്കൽ റദ്ദാക്കി: {batchWeight} {kgUnit} ഭാരം {max} {kgUnit} വാഹന ശേഷിയെക്കാൾ കൂടുതലാണ് (നിലവിൽ {currentLoad} {kgUnit} ലോഡ് ചെയ്തിട്ടുണ്ട്). അഭ്യർത്ഥനകളൊന്നും സ്വീകരിച്ചില്ല.",
        feedbackTripCreated: "{tripLabel} സൃഷ്ടിച്ചു — {count} {stopsUnit}, {batchWeight} {kgUnit} ({nextLoad} {kgUnit} / {max} {kgUnit} ലോഡ് ചെയ്തു).",
        feedbackPickupStarted: "ഈ ഉപഭോക്താവിനായി പിക്കപ്പ് ആരംഭിച്ചു. ഈ സ്റ്റോപ്പിനുള്ള റദ്ദാക്കൽ ഇപ്പോൾ ലോക്ക് ചെയ്തിരിക്കുന്നു.",
        feedbackReleasedToPending: "പൂർത്തിയാകാത്ത അഭ്യർത്ഥന പെൻഡിംഗിലേക്ക് തിരികെ അയച്ചു.",
        feedbackTripOrderUpdated: "ട്രിപ്പ് സ്റ്റോപ്പ് ക്രമം അപ്ഡേറ്റ് ചെയ്തു.",
        feedbackRequestRejected: "പിക്കപ്പ് അഭ്യർത്ഥന നിരസിച്ചു.",
        feedbackRequestCompleted: "പിക്കപ്പ് പൂർത്തിയായതായി അടയാളപ്പെടുത്തി. വാഹന ശേഷി അപ്ഡേറ്റ് ചെയ്തു.",
        feedbackCollectorOnline: "നിങ്ങൾ ഇപ്പോൾ ഓൺലൈനിലാണ്, പിക്കപ്പുകൾ സ്വീകരിക്കാൻ തയ്യാറാണ്.",
        feedbackCollectorOffline: "നിങ്ങൾ ഇപ്പോൾ ഓഫ്‌ലൈനിലാണ്.",
        kmUnit: "കി.മീ",
        serviceBaseUnavailableError: "ലൊക്കേഷൻ പരിശോധന ആവശ്യമാണ്: ഇതുവരെ കളക്ടറുടെ സർവീസ്-ബേസ് GPS സ്ഥലം സേവ് ചെയ്തിട്ടില്ലാത്തതിനാൽ നിങ്ങളുടെ 1 കി.മീ യോഗ്യത പരിശോധിക്കാനാകില്ല.",
        outOfRadiusError: "പിക്കപ്പ് അഭ്യർത്ഥന തടഞ്ഞു: നിങ്ങളുടെ GPS സ്ഥലം {distance} {kmUnit} അകലെയാണ്, ഇത് ഞങ്ങളുടെ {maxRadius} {kmUnit} സേവന പരിധിക്ക് പുറത്താണ്.",
        feedbackLocationVerificationRequired: "ലൊക്കേഷൻ പരിശോധന ആവശ്യമാണ്: ദയവായി ആദ്യം നിങ്ങളുടെ സർവീസ്-ബേസ് GPS സ്ഥലം സേവ് ചെയ്യുക.",
        feedbackRequestCoordsMissing: "സ്വീകരിക്കാനാകില്ല: 1 കി.മീ പരിശോധനയ്ക്ക് ആവശ്യമായ സാധുവായ ഉപഭോക്തൃ GPS കോർഡിനേറ്റുകൾ ഈ അഭ്യർത്ഥനയിൽ ഇല്ല.",
        earningsTag: "വരുമാന സംഗ്രഹം",
        earningsSummaryTitle: "പരിശോധിച്ച വരുമാനവും ശേഖരണവും",
        totalEarningsLabel: "ആകെ വരുമാനം",
        totalEarningsHint: "പരിശോധിച്ച പണം നൽകിയതും ബാക്കിയുള്ളതും",
        paidAmountLabel: "നൽകിയ തുക",
        pendingAmountLabel: "നൽകാനുള്ള തുക",
        todaysEarningsLabel: "ഇന്നത്തെ വരുമാനം",
        totalScrapCollectedLabel: "ആകെ ശേഖരിച്ച സ്ക്രാപ്പ്",
        completedPickupsCountLabel: "പൂർത്തിയാക്കിയ പിക്കപ്പുകൾ",
        collectionHistoryTag: "ശേഖരണ ചരിത്രം",
        collectionHistoryTitle: "പൂർത്തിയാക്കിയ പിക്കപ്പുകളും പേയ്‌മെന്റുകളും",
        historyFilterLabel: "ഫിൽട്ടർ",
        historyFilterAll: "പൂർത്തിയാക്കിയവയെല്ലാം",
        paymentPaid: "പണം നൽകി",
        paymentPending: "ബാക്കിയുണ്ട്",
        historyFilterLegacy: "പഴയ ഏകദേശ കണക്കുകൾ",
        completeModalTag: "പരിശോധിച്ച ശേഖരണം",
        completeModalTitle: "പിക്കപ്പ് പൂർത്തിയാക്കി യഥാർത്ഥ ഭാരം നൽകുക",
        closeBtnTitle: "അടയ്ക്കുക",
        actualTotalWeightLabel: "യഥാർത്ഥ ആകെ ഭാരം",
        calculatedFinalLabel: "കണക്കാക്കിയ തുക",
        finalAmountInputLabel: "അന്തിമ തുക (₹) — ഗുണനിലവാരത്തിനനുസരിച്ച് മാറ്റാം",
        finalAmountPlaceholder: "അന്തിമ തുക (₹)",
        paymentStatusLabel: "പേയ്‌മെന്റ് നില",
        choosePaymentStatus: "പേയ്‌മെന്റ് നില തിരഞ്ഞെടുക്കുക",
        confirmCompleteBtn: "സ്ഥിരീകരിച്ച് പിക്കപ്പ് സംരക്ഷിക്കുക",
        earningsLegacyCountNote: "+{count} പഴയ ഏകദേശ കണക്ക്(കൾ) വരുമാനത്തിൽ നിന്ന് ഒഴിവാക്കി",
        noCollectionHistory: "ഈ ഫിൽട്ടറുമായി പൊരുത്തപ്പെടുന്ന പൂർത്തിയാക്കിയ പിക്കപ്പുകളൊന്നുമില്ല.",
        historicalEstimateBadge: "പഴയ ഏകദേശ കണക്ക് (പരിശോധിക്കാത്തത്)",
        historicalEstimateNote: "ഭാരവും തുകയും പരിശോധിക്കുന്നതിന് മുമ്പുള്ള ഏകദേശ കണക്ക് — വരുമാനത്തിൽ ഉൾപ്പെടുത്തിയിട്ടില്ല.",
        actualWeightLabel: "യഥാർത്ഥ ഭാരം",
        estimatedWeightShortLabel: "ഏകദേശ ഭാരം",
        finalAmountBadgeLabel: "അന്തിമ തുക",
        completedAtLabel: "പൂർത്തിയാക്കിയത്",
        markPaidBtn: "പണം നൽകിയതായി അടയാളപ്പെടുത്തുക",
        completeModalEstPrefix: "ഏകദേശം",
        customerEstLabel: "ഉപഭോക്തൃ ഏകദേശ കണക്ക്",
        completeWeightInvalidError: "ദയവായി എല്ലാ വസ്തുക്കൾക്കും സാധുവായ പോസിറ്റീവ് യഥാർത്ഥ ഭാരം നൽകുക.",
        completeFinalAmountInvalidError: "ദയവായി സാധുവായ അന്തിമ തുക (0 അല്ലെങ്കിൽ അതിൽ കൂടുതൽ) നൽകുക.",
        completePaymentStatusError: "പൂർത്തീകരണം സ്ഥിരീകരിക്കുന്നതിന് മുമ്പ് ദയവായി 'പണം നൽകി' അല്ലെങ്കിൽ 'ബാക്കിയുണ്ട്' തിരഞ്ഞെടുക്കുക.",
        feedbackPaymentMarkedPaid: "പേയ്‌മെന്റ് നില 'പണം നൽകി' എന്ന് അപ്ഡേറ്റ് ചെയ്തു.",
        collectorProfileTitle: "ശേഖരിക്കുന്നയാളുടെ പ്രൊഫൈൽ",
        collectorProfileDesc: "ഈ ബ്രൗസറിലെ സിമുലേറ്റ് ചെയ്ത ശേഖരിക്കുന്നയാളുടെ അക്കൗണ്ടുകൾക്കിടയിൽ മാറുക അല്ലെങ്കിൽ പുതിയ പ്രൊഫൈൽ സൃഷ്ടിക്കുക.",
        collectorProfileLabel: "സജീവ ശേഖരിക്കുന്നയാൾ",
        addCollectorBtn: "+ ശേഖരിക്കുന്നയാളെ ചേർക്കുക",
        newCollectorPlaceholder: "ശേഖരിക്കുന്നയാളുടെ പേര് നൽകുക (ഉദാ., രമേഷ്)",
        saveCollectorBtn: "പ്രൊഫൈൽ സേവ് ചെയ്യുക",
        cancelAddCollectorBtn: "റദ്ദാക്കുക",
        collectorProfileAdded: "പുതിയ ശേഖരിക്കുന്നയാളുടെ പ്രൊഫൈൽ സൃഷ്ടിച്ച് തിരഞ്ഞെടുത്തു.",
        collectorProfileNameRequired: "ദയവായി ശേഖരിക്കുന്നയാളുടെ പേര് നൽകുക.",
        collectorProfileDuplicate: "ഈ പേരിൽ ഒരു ശേഖരിക്കുന്നയാളുടെ പ്രൊഫൈൽ ഇതിനകം നിലവിലുണ്ട്.",
        collectorOnlineShort: "ഓൺലൈൻ",
        collectorOfflineShort: "ഓഫ്‌ലൈൻ",
        assignedToOtherError: "ഈ പിക്കപ്പ് അഭ്യർത്ഥന ഇതിനകം മറ്റൊരു ശേഖരിക്കുന്നയാൾ സ്വീകരിച്ചിട്ടുണ്ട്.",
        feedbackAssignedOther: "ഈ പിക്കപ്പ് മറ്റൊരു ശേഖരിക്കുന്നയാളുടെ പ്രൊഫൈലിൽ ഉൾപ്പെട്ടതാണ്.",
        feedbackAlreadyRejected: "സ്വീകരിക്കാൻ കഴിയില്ല: നിങ്ങൾ ഈ പിക്കപ്പ് അഭ്യർത്ഥന ഇതിനകം നിരസിച്ചതാണ്.",
        statusUnmatched: "പൊരുത്തപ്പെട്ടിട്ടില്ല",
        unmatchedSavedNoBase: "അഭ്യർത്ഥന ഈ ഉപകരണത്തിൽ സേവ് ചെയ്‌തു, പക്ഷേ ഇതുവരെ ഒരു ശേഖരിക്കുന്നയാളുടെയും സേവന സ്ഥലം സേവ് ചെയ്‌തിട്ടില്ല ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). അടുത്തുള്ള ശേഖരിക്കുന്നയാൾ തയ്യാറാകുമ്പോൾ പൊരുത്തപ്പെടും.",
        unmatchedSavedNoOnline: "അഭ്യർത്ഥന ഈ ഉപകരണത്തിൽ സേവ് ചെയ്‌തു, പക്ഷേ നിലവിൽ ആരും ഓൺലൈനിലില്ല ({totalWeight} {kgUnit} • {estPrefix} ₹{est}). അടുത്ത് ആരെങ്കിലും ഓൺലൈനിൽ വരുമ്പോൾ ഇത് ലഭ്യമാകും.",
        unmatchedSavedNoEligible: "അഭ്യർത്ഥന ഈ ഉപകരണത്തിൽ സേവ് ചെയ്‌തു, പക്ഷേ നിലവിൽ {maxRadius} {kmUnit} ചുറ്റളവിൽ ആവശ്യമായ ശേഷിയുള്ള അടുത്തുള്ള ശേഖരിക്കുന്നയാൾ ലഭ്യമല്ല ({totalWeight} {kgUnit} • {estPrefix} ₹{est}).",
        statusHintUnmatchedNoBase: "ഈ ഉപകരണത്തിൽ സേവ് ചെയ്‌തു. അടുത്തുള്ള ശേഖരിക്കുന്നയാൾ സേവന സ്ഥലം സജ്ജീകരിക്കുന്നതിനായി കാത്തിരിക്കുന്നു.",
        statusHintUnmatchedNoOnline: "ഈ ഉപകരണത്തിൽ സേവ് ചെയ്‌തു. ശേഖരിക്കുന്നവരുണ്ട്, പക്ഷേ നിലവിൽ ആരും ഓൺലൈനിലില്ല.",
        statusHintUnmatchedNoEligible: "ഈ ഉപകരണത്തിൽ സേവ് ചെയ്‌തു. 1 കി.മീ ഉള്ളിലെ ഓൺലൈൻ ശേഖരിക്കുന്നവർക്ക് നിലവിൽ മതിയായ സ്ഥലം (40 കിലോ പരിധി) ഇല്ല.",
        addressConfirmLabel: "നൽകിയ സ്ഥലവും ലാൻഡ്‌മാർക്കും ക്യാപ്‌ചർ ചെയ്‌ത GPS ലൊക്കേഷനുമായി പൊരുത്തപ്പെടുന്നുവെന്ന് ഞാൻ സ്ഥിരീകരിക്കുന്നു.",
        addressConfirmNote: "ഉപഭോക്തൃ സ്ഥിരീകരണം മാത്രം — നൽകിയ വിലാസം മാപ്പുമായി സ്വയമേവ പരിശോധിക്കുന്നില്ല.",
        addressConfirmRequiredError: "സമർപ്പിക്കുന്നതിന് മുമ്പ് നൽകിയ സ്ഥലവും ലാൻഡ്‌മാർക്കും നിങ്ങളുടെ GPS ലൊക്കേഷനുമായി പൊരുത്തപ്പെടുന്നുവെന്ന് സ്ഥിരീകരിക്കുക.",
        addressHiddenPlaceholder: "ഈ പിക്കപ്പ് നിങ്ങൾ സ്വീകരിക്കുന്നത് വരെ പൂർണ്ണ വിലാസവും ലാൻഡ്‌മാർക്കും മറച്ചിരിക്കും",
        statusHintPendingAllDeclined: "അടുത്തുള്ള ലഭ്യമായ ശേഖരിക്കുന്നവർ തൽക്കാലം ഈ അഭ്യർത്ഥന നിരസിച്ചു. മറ്റൊരു അടുത്തുള്ള ശേഖരിക്കുന്നയാൾ ലഭ്യമായാൽ ഇത് സേവ് ചെയ്ത് തുറന്നിരിക്കും, അല്ലെങ്കിൽ നിങ്ങൾക്ക് ഇത് റദ്ദാക്കാം.",
        assignedCollectorLabel: "നിയോഗിച്ച ശേഖരിക്കുന്നയാൾ",
        loginCardTag: "ഡെമോ ലോഗിൻ",
        loginCardTitle: "ഫോൺ നമ്പർ ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക",
        loginDemoNotice: "ഫ്രണ്ട്എൻഡ് ഡെമോ മാത്രം — OTP ഈ സ്ക്രീനിൽ സിമുലേറ്റ് ചെയ്യുന്നു. യഥാർത്ഥ SMS അല്ലെങ്കിൽ സെർവർ പരിശോധന ഇല്ല.",
        loginRoleLabel: "റോൾ തിരഞ്ഞെടുക്കുക",
        loginPhoneLabel: "മൊബൈൽ നമ്പർ (10 അക്കങ്ങൾ)",
        loginPhonePlaceholder: "10 അക്ക മൊബൈൽ നമ്പർ നൽകുക",
        sendOtpBtn: "ഡെമോ OTP അയയ്ക്കുക →",
        demoOtpBannerLabel: "ഡെമോ OTP (സിമുലേറ്റഡ് — SMS അയച്ചിട്ടില്ല):",
        otpInputLabel: "6 അക്ക ഡെമോ OTP നൽകുക",
        otpInputPlaceholder: "6 അക്ക OTP നൽകുക",
        verifyOtpBtn: "പരിശോധിച്ച് തുടരുക →",
        resendOtpBtn: "ഡെമോ OTP വീണ്ടും അയയ്ക്കുക",
        changePhoneRoleBtn: "നമ്പർ / റോൾ മാറ്റുക",
        logoutBtn: "ലോഗൗട്ട്",
        signedInCustomerLabel: "ഉപഭോക്താവ്",
        signedInCollectorLabel: "ശേഖരിക്കുന്നയാൾ",
        authInvalidPhoneError: "ദയവായി സാധുവായ 10 അക്ക മൊബൈൽ നമ്പർ നൽകുക.",
        authOtpSentInfo: "താഴെ ഡെമോ OTP നൽകിയിട്ടുണ്ട്. ഡാഷ്ബോർഡ് തുറക്കാൻ അത് നൽകുക.",
        authOtpRequiredError: "ദയവായി മുകളിൽ കാണിച്ച 6 അക്ക ഡെമോ OTP നൽകുക.",
        authOtpInvalidError: "തെറ്റായ ഡെമോ OTP. മുകളിലുള്ള കോഡ് പരിശോധിക്കുക അല്ലെങ്കിൽ വീണ്ടും അയയ്ക്കുക.",
        authOtpExpiredError: "OTP കാലഹരണപ്പെട്ടു. ദയവായി പുതിയ OTP അഭ്യർത്ഥിക്കുക.",
        authRoleGuardError: "ഈ പ്രവൃത്തി ചെയ്യാൻ ദയവായി ശരിയായ റോളിൽ ലോഗിൻ ചെയ്യുക.",
        authOwnershipError: "സൈൻ ഇൻ ചെയ്ത നിങ്ങളുടെ അക്കൗണ്ടിലെ അഭ്യർത്ഥനകൾ മാത്രമേ മാറ്റാനാകൂ.",
        otpCountdownLabel: "OTP ശേഷിക്കുന്ന സമയം",
        otpExpiredTimerLabel: "കാലഹരണപ്പെട്ടു",
        collectorTabHome: "ഹോം",
        collectorTabLive: "ഓൺലൈനിൽ പോകൂ",
        collectorTabHistory: "ചരിത്രം",
        collectorHomeCtaTitle: "സ്ക്രാപ്പ് പിക്കപ്പിന് തയ്യാറാണോ?",
        collectorHomeCtaDesc: "താഴെ നിങ്ങളുടെ സർവീസ്-ബേസ് GPS സ്ഥാനം സംരക്ഷിച്ചിട്ടുണ്ടെന്ന് ഉറപ്പാക്കി, അടുത്തുള്ള അഭ്യർത്ഥനകൾ ലഭിക്കാൻ 'ഓൺലൈനിൽ പോകൂ' തുറക്കുക.",
        collectorOpenLiveBtn: "ഓൺലൈനിൽ പോയി പിക്കപ്പുകൾ കാണുക →",
        optionalTag: "(ഐച്ഛികം)",
        requiredGpsNote: "1 കി.മീ മാച്ചിംഗിന് ആവശ്യമാണ്",
        defaultServiceBaseLabel: "GPS സർവീസ് ബേസ്",
        baseGpsRequiredMessage: "നിങ്ങളുടെ സർവീസ്-ബേസ് സ്ഥാനം സജ്ജീകരിക്കാൻ ദയവായി ആദ്യം 'നിലവിലെ സ്ഥാനം (GPS) ഉപയോഗിക്കുക' ടാപ്പ് ചെയ്യുക.",
        collectorStatusOnlineBadge: "ഓൺലൈൻ • അടുത്തുള്ള അഭ്യർത്ഥനകൾ ലഭിക്കുന്നു",
        collectorStatusOfflineBadge: "ഓഫ്‌ലൈൻ • ഉപഭോക്താക്കൾക്ക് ദൃശ്യമല്ല",
        liveSubFilterAll: "എല്ലാം സജീവം",
        liveSubFilterNearby: "അടുത്തുള്ള അഭ്യർത്ഥനകൾ",
        liveSubFilterTrips: "പ്ലാൻ ചെയ്ത ട്രിപ്പുകൾ",
        incomingPopupTag: "പുതിയ അടുത്തുള്ള അഭ്യർത്ഥന",
        incomingPopupViewBtn: "ഓൺലൈൻ ടാബിൽ കാണുക",
        incomingPopupDismissBtn: "അടയ്ക്കുക",
        weightPendingPickupLabel: "ഭാരം ബാക്കി – പിക്കപ്പ് സമയത്ത് അളക്കും",
        selectMaterialsOnlyLabel: "സ്ക്രാപ്പ് വസ്തുക്കൾ തിരഞ്ഞെടുക്കുക",
        weighingNoticeTitle: "വിലയും തൂക്കവും സംബന്ധിച്ച വിവരം",
        weighedAtPickupBadge: "പിക്കപ്പിൽ തൂക്കം",
        weighingNoticePrompt: "മുകളിൽ ഒന്നോ അതിലധികമോ സ്ക്രാപ്പ് വസ്തുക്കൾ തിരഞ്ഞെടുക്കുക. അന്തിമ തുക കണക്കാക്കാൻ ശേഖരിക്കുന്നയാൾ പിക്കപ്പ് സ്ഥലത്ത് തൂക്കം അളക്കും.",
        weighingNoticeDisclaimer: "മൊത്തം തുക മുൻകൂട്ടി കണക്കാക്കി കാണിക്കുന്നില്ല. അന്തിമ പേയ്‌മെന്റ് യഥാർത്ഥ അളന്ന ഭാരം, ഇന്നത്തെ കിലോ നിരക്കുകൾ, ഗുണനിലവാരം എന്നിവയെ ആശ്രയിച്ചിരിക്കും.",
        addressLockedHint: "വിലാസവും ലാൻഡ്‌മാർക്കും അൺലോക്ക് ചെയ്യാൻ ആദ്യം മുകളിൽ നിങ്ങളുടെ നിലവിലെ GPS സ്ഥലം പകർത്തുക.",
        addressUnlockedHint: "GPS സ്ഥലം പകർത്തി — ഇപ്പോൾ നിങ്ങൾക്ക് പിക്കപ്പ് വിലാസവും ലാൻഡ്‌മാർക്കും നൽകാം.",
        retryGpsBtn: "🔄 GPS സ്ഥലം വീണ്ടും ശ്രമിക്കുക",
        successUnweighed: "നിങ്ങളുടെ പിക്കപ്പ് അഭ്യർത്ഥന സമർപ്പിച്ചു! ശേഖരിക്കുന്നയാൾ പിക്കപ്പ് സ്ഥലത്ത് സ്ക്രാപ്പ് തൂക്കം അളക്കും.",
        unmatchedSavedNoBaseUnweighed: "അഭ്യർത്ഥന ഈ ഉപകരണത്തിൽ സേവ് ചെയ്‌തു, പക്ഷേ ഇതുവരെ ഒരു ശേഖരിക്കുന്നയാളുടെയും സേവന സ്ഥലം സേവ് ചെയ്‌തിട്ടില്ല. അടുത്ത് പൊരുത്തപ്പെടുമ്പോൾ പിക്കപ്പിൽ തൂക്കം അളക്കും.",
        unmatchedSavedNoOnlineUnweighed: "അഭ്യർത്ഥന ഈ ഉപകരണത്തിൽ സേവ് ചെയ്‌തു, പക്ഷേ നിലവിൽ ആരും ഓൺലൈനിലില്ല. അടുത്ത് ആരെങ്കിലും ഓൺലൈനിൽ വരുമ്പോൾ ഇത് ലഭ്യമാകും.",
        unmatchedSavedNoEligibleUnweighed: "അഭ്യർത്ഥന ഈ ഉപകരണത്തിൽ സേവ് ചെയ്‌തു, പക്ഷേ നിലവിൽ {maxRadius} {kmUnit} ചുറ്റളവിൽ തൂക്കം അളക്കാത്ത പിക്കപ്പ് എടുക്കാൻ അടുത്തുള്ള ശേഖരിക്കുന്നയാൾ ലഭ്യമല്ല.",
        feedbackActiveUnweighedLimit: "സ്വീകരിക്കാനാകില്ല: നിങ്ങൾക്ക് ഇതിനകം തൂക്കം അളക്കാത്ത ഒരു സജീവ പിക്കപ്പ് ഉണ്ട്. മറ്റൊരു തൂക്കം അളക്കാത്ത അഭ്യർത്ഥന സ്വീകരിക്കുന്നതിന് മുമ്പ് ദയവായി അത് തൂക്കി പൂർത്തിയാക്കുക.",
        feedbackCapacityFullUnweighed: "സ്വീകരിക്കാനാകില്ല: വാഹനം ഇതിനകം {currentLoad} {kgUnit} / {max} {kgUnit} ശേഷിയിൽ നിറഞ്ഞിരിക്കുന്നു.",
        feedbackAcceptedUnweighed: "പിക്കപ്പ് സ്വീകരിച്ചു! പിക്കപ്പ് സമയത്ത് ഭാരം അളക്കും (മറ്റൊരു തൂക്കം അളക്കാത്ത അഭ്യർത്ഥന എടുക്കുന്നതിന് മുമ്പ് ഇത് പൂർത്തിയാക്കുക).",
        pooledUnweighedLimitError: "ഒരേസമയം തൂക്കം അളക്കാത്ത ഒരു പിക്കപ്പ് മാത്രമേ അനുവദിക്കൂ (സജീവ പിക്കപ്പുകളും തിരഞ്ഞെടുത്ത ട്രിപ്പ് സ്റ്റോപ്പുകളും ഉൾപ്പെടെ).",
        unweighedActiveLoadNote: "+ തൂക്കം ബാക്കിയുള്ള പിക്കപ്പ്",
        completeCapacityExceededError: "പൂർത്തിയാക്കാനാകില്ല: യഥാർത്ഥ ഭാരം ചേർക്കുമ്പോൾ സജീവ ട്രിപ്പ് ലോഡ് {projected} {kgUnit} ആകുന്നു, ഇത് {max} {kgUnit} വാഹന ശേഷിയെക്കാൾ കൂടുതലാണ്.",
        demoEntryTag: "മത്സര സാൻഡ്‌ബോക്സ്",
        demoEntryBtn: "🏆 കോമ്പറ്റീഷൻ ഡെമോ മോഡ് തുറക്കുക",
        demoPreviewTitle: "കോമ്പറ്റീഷൻ ഡെമോ മോഡ് തയ്യാറാണ്",
        demoPreviewDesc: "താൽക്കാലിക സെഷൻ സ്റ്റോറേജിൽ 3 മാതൃകാ അഭ്യർത്ഥനകളുമായി ഉപഭോക്തൃ, ശേഖരണ പ്രക്രിയകൾ പരീക്ഷിക്കുക. സാധാരണ OTP-യും സേവ് ചെയ്ത വിവരങ്ങളും മാറില്ല.",
        demoOtpSkipBtn: "OTP ഒഴിവാക്കി ഡെമോ ഡാഷ്ബോർഡ് തുറക്കുക →",
        demoExitPreviewBtn: "സാധാരണ OTP ലോഗിനിലേക്ക് മടങ്ങുക",
        demoBannerTag: "കോമ്പറ്റീഷൻ ഡെമോ മോഡ്",
        demoBannerNotice: "മാതൃകാ ഡാറ്റയുള്ള താൽക്കാലിക സെഷൻ സാൻഡ്‌ബോക്സ്. സേവ് ചെയ്ത യഥാർത്ഥ രേഖകൾ മാറ്റമില്ലാതെ തുടരുന്നു.",
        demoSwitchToCollectorBtn: "ഡെമോ ശേഖരിക്കുന്നയാളിലേക്ക് മാറുക",
        demoSwitchToCustomerBtn: "ഡെമോ ഉപഭോക്താവിലേക്ക് മാറുക",
        demoResetBtn: "ഡെമോ ഡാറ്റ റീസെറ്റ് ചെയ്യുക",
        demoExitBtn: "ഡെമോ മോഡ് അവസാനിപ്പിക്കുക",
        demoSampleBadge: "മാതൃക",
        demoGoOnlinePrompt: "ഡെമോ തയ്യാറാണ് — അടുത്തുള്ള 3 മാതൃകാ പിക്കപ്പ് അഭ്യർത്ഥനകൾ കാണാൻ മുകളിൽ 'ഓൺലൈനാകുക' ക്ലിക്ക് ചെയ്യുക.",
        demoSampleBaseLabel: "ഡെമോ സർവീസ് ബേസ്",
        demoSampleLoc1: "മാതൃകാ പിക്കപ്പ് സ്ഥലം 1",
        demoSampleLandmark1: "മാതൃകാ അടയാളം A",
        demoSampleLoc2: "മാതൃകാ പിക്കപ്പ് സ്ഥലം 2",
        demoSampleLandmark2: "മാതൃകാ അടയാളം B",
        demoSampleLoc3: "മാതൃകാ പിക്കപ്പ് സ്ഥലം 3",
        demoSampleLandmark3: "മാതൃകാ അടയാളം C",
        demoResetSuccessFeedback: "ഡെമോ മാതൃകാ ഡാറ്റ റീസെറ്റ് ചെയ്തു (ഓൺലൈൻ ആകുമ്പോൾ 3 മാതൃകാ അഭ്യർത്ഥനകൾ തയ്യാറാണ്).",
        demoStorageErrorFeedback: "ഈ ബ്രൗസറിൽ താൽക്കാലിക ഡെമോ സെഷൻ സ്റ്റോറേജ് ആരംഭിക്കാൻ കഴിഞ്ഞില്ല."
    }

};


// =====================================
// CHANGE WEBSITE LANGUAGE
// =====================================

function getSavedLanguagePreference() {

    try {
        const saved = localStorage.getItem(LANGUAGE_KEY);
        if (saved && Object.prototype.hasOwnProperty.call(translations, saved)) {
            return saved;
        }
    } catch {
        // Ignore storage read errors in restricted contexts
    }
    return null;

}


function saveLanguagePreference(lang) {

    if (!lang || !Object.prototype.hasOwnProperty.call(translations, lang)) return;
    try {
        localStorage.setItem(LANGUAGE_KEY, lang);
    } catch {
        // Ignore storage write errors in restricted contexts
    }

}


function initializeLanguagePreference() {

    const initialLanguage = getSavedLanguagePreference() || DEFAULT_LANGUAGE;
    const languageSelect = document.getElementById("language");
    if (languageSelect && languageSelect.value !== initialLanguage) {
        languageSelect.value = initialLanguage;
    }
    document.documentElement.lang = initialLanguage;
    return initialLanguage;

}


function handleLanguageSelectionChange() {

    const languageSelect = document.getElementById("language");
    const chosenLanguage = languageSelect && Object.prototype.hasOwnProperty.call(translations, languageSelect.value)
        ? languageSelect.value
        : DEFAULT_LANGUAGE;

    if (languageSelect && languageSelect.value !== chosenLanguage) {
        languageSelect.value = chosenLanguage;
    }
    saveLanguagePreference(chosenLanguage);
    changeLanguage();

}


function getLanguageText() {

    const languageSelect = document.getElementById("language");
    const selectValue = languageSelect ? languageSelect.value : "";
    const selectedLanguage = (selectValue && Object.prototype.hasOwnProperty.call(translations, selectValue))
        ? selectValue
        : (getSavedLanguagePreference() || DEFAULT_LANGUAGE);

    return translations[selectedLanguage] || translations[DEFAULT_LANGUAGE] || translations.en;

}


function formatTemplate(template, vars) {

    const safeTemplate = String(template || "");
    const values = vars || {};
    return safeTemplate.replace(/\{(\w+)\}/g, (match, key) =>
        Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match
    );

}


function getMaterialDisplayName(materialKey, languageText) {

    const labels = {
        Paper: languageText.paper,
        Cardboard: languageText.cardboard,
        Plastic: languageText.plastic,
        Iron: languageText.iron,
        Metal: languageText.otherMetal
    };

    return labels[materialKey] || materialKey || "";

}


function formatTripLabel(trip, languageText) {

    if (!trip) return "";
    const parsedNum = Number(trip.tripNumber) || Number(String(trip.label || "").replace(/\D+/g, ""));
    if (parsedNum > 0) {
        return `${languageText.tripPrefix} #${parsedNum}`;
    }

    return trip.label || trip.id || "";

}


function parseCollectorBase(parsed) {

    const coords = getValidCoordinates(parsed);
    if (!coords) return null;
    const label = String(parsed && parsed.label ? parsed.label : "").trim();
    return {
        label,
        lat: coords.lat,
        lng: coords.lng
    };

}


function getCollectorBaseDisplayLabel(baseRecord, languageText) {

    const activeLang = languageText || getLanguageText();
    const label = String(baseRecord && baseRecord.label ? baseRecord.label : "").trim();
    if (label) return label;
    if (getValidCoordinates(baseRecord)) {
        return activeLang.defaultServiceBaseLabel || "GPS Service Base";
    }
    return "";

}


function isDemoModeActive() {

    try {
        if (sessionStorage.getItem(DEMO_MODE_KEY) !== "true") {
            return false;
        }
        const rawSession = sessionStorage.getItem(AUTH_SESSION_KEY);
        if (!rawSession) return false;
        const parsed = JSON.parse(rawSession);
        return Boolean(parsed && typeof parsed === "object" && parsed.isDemo === true);
    } catch {
        return false;
    }

}


function buildDefaultDemoCollectors() {

    const languageText = getLanguageText();
    return [
        {
            id: DEMO_COLLECTOR_ID,
            name: languageText.signedInCollectorLabel ? `${languageText.signedInCollectorLabel} (Demo)` : "Demo Collector",
            phone: DEMO_COLLECTOR_PHONE,
            online: false,
            base: {
                label: languageText.demoSampleBaseLabel || "Demo Service Base",
                lat: 21.1702,
                lng: 72.8311
            },
            isDemoSampleBase: true
        }
    ];

}


function buildDefaultDemoRequests() {

    const languageText = getLanguageText();
    const now = Date.now();
    return [
        {
            id: "demo_req_sample_1",
            isDemoSample: true,
            demoLocationKey: "demoSampleLoc1",
            demoLandmarkKey: "demoSampleLandmark1",
            customerPhone: DEMO_CUSTOMER_PHONE,
            items: [
                { material: "Paper", weight: 0, unitPrice: SCRAP_PRICES.Paper, estimatedPrice: 0 },
                { material: "Cardboard", weight: 0, unitPrice: SCRAP_PRICES.Cardboard, estimatedPrice: 0 }
            ],
            weightPendingAtPickup: true,
            totalWeight: 0,
            totalEstimatedPrice: 0,
            location: languageText.demoSampleLoc1 || "Sample Pickup Location 1",
            landmark: languageText.demoSampleLandmark1 || "Sample Landmark A",
            lat: 21.1728,
            lng: 72.8325,
            addressConfirmedByCustomer: true,
            status: "pending",
            matchReason: "matched",
            pickupStarted: false,
            tripId: null,
            tripOrder: null,
            createdAtMs: now - 60000,
            createdAtLabel: new Date(now - 60000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        },
        {
            id: "demo_req_sample_2",
            isDemoSample: true,
            demoLocationKey: "demoSampleLoc2",
            demoLandmarkKey: "demoSampleLandmark2",
            customerPhone: DEMO_CUSTOMER_PHONE,
            items: [
                { material: "Plastic", weight: 0, unitPrice: SCRAP_PRICES.Plastic, estimatedPrice: 0 }
            ],
            weightPendingAtPickup: true,
            totalWeight: 0,
            totalEstimatedPrice: 0,
            location: languageText.demoSampleLoc2 || "Sample Pickup Location 2",
            landmark: languageText.demoSampleLandmark2 || "Sample Landmark B",
            lat: 21.1745,
            lng: 72.8342,
            addressConfirmedByCustomer: true,
            status: "pending",
            matchReason: "matched",
            pickupStarted: false,
            tripId: null,
            tripOrder: null,
            createdAtMs: now - 120000,
            createdAtLabel: new Date(now - 120000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        },
        {
            id: "demo_req_sample_3",
            isDemoSample: true,
            demoLocationKey: "demoSampleLoc3",
            demoLandmarkKey: "demoSampleLandmark3",
            customerPhone: DEMO_CUSTOMER_PHONE,
            items: [
                { material: "Iron", weight: 0, unitPrice: SCRAP_PRICES.Iron, estimatedPrice: 0 },
                { material: "Metal", weight: 0, unitPrice: SCRAP_PRICES.Metal, estimatedPrice: 0 }
            ],
            weightPendingAtPickup: true,
            totalWeight: 0,
            totalEstimatedPrice: 0,
            location: languageText.demoSampleLoc3 || "Sample Pickup Location 3",
            landmark: languageText.demoSampleLandmark3 || "Sample Landmark C",
            lat: 21.1636,
            lng: 72.8345,
            addressConfirmedByCustomer: true,
            status: "pending",
            matchReason: "matched",
            pickupStarted: false,
            tripId: null,
            tripOrder: null,
            createdAtMs: now - 180000,
            createdAtLabel: new Date(now - 180000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
    ];

}


function getDemoCollectors() {

    try {
        const raw = sessionStorage.getItem(DEMO_COLLECTORS_KEY);
        if (!raw) return buildDefaultDemoCollectors();
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed) || parsed.length === 0) {
            return buildDefaultDemoCollectors();
        }
        return parsed.map((item, idx) => normalizeCollectorProfile(item, idx));
    } catch {
        return buildDefaultDemoCollectors();
    }

}


function saveDemoCollectors(collectors) {

    try {
        sessionStorage.setItem(DEMO_COLLECTORS_KEY, JSON.stringify(collectors));
        return true;
    } catch {
        return false;
    }

}


function getDemoRequests() {

    try {
        const raw = sessionStorage.getItem(DEMO_REQUESTS_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }

}


function saveDemoRequests(requests) {

    try {
        sessionStorage.setItem(DEMO_REQUESTS_KEY, JSON.stringify(requests));
        return true;
    } catch {
        return false;
    }

}


function getDemoTrips() {

    try {
        const raw = sessionStorage.getItem(DEMO_TRIPS_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }

}


function saveDemoTrips(trips) {

    try {
        sessionStorage.setItem(DEMO_TRIPS_KEY, JSON.stringify(trips));
        return true;
    } catch {
        return false;
    }

}


function clearDemoSessionStorage() {

    [DEMO_MODE_KEY, DEMO_REQUESTS_KEY, DEMO_TRIPS_KEY, DEMO_COLLECTORS_KEY].forEach(key => {
        try {
            sessionStorage.removeItem(key);
        } catch {
            // Ignore sessionStorage errors in restricted contexts
        }
    });

}


function seedDemoSessionData() {

    const collectorsOk = saveDemoCollectors(buildDefaultDemoCollectors());
    const requestsOk = saveDemoRequests(buildDefaultDemoRequests());
    const tripsOk = saveDemoTrips([]);
    return collectorsOk && requestsOk && tripsOk;

}


function ensureDemoSessionSeeded() {

    let hasCollectors = false;
    let hasRequests = false;
    let hasTrips = false;

    try {
        const rawCols = sessionStorage.getItem(DEMO_COLLECTORS_KEY);
        hasCollectors = Boolean(rawCols && Array.isArray(JSON.parse(rawCols)) && JSON.parse(rawCols).length > 0);
    } catch {
        hasCollectors = false;
    }
    try {
        const rawReqs = sessionStorage.getItem(DEMO_REQUESTS_KEY);
        hasRequests = Boolean(rawReqs && Array.isArray(JSON.parse(rawReqs)));
    } catch {
        hasRequests = false;
    }
    try {
        const rawTrips = sessionStorage.getItem(DEMO_TRIPS_KEY);
        hasTrips = Boolean(rawTrips && Array.isArray(JSON.parse(rawTrips)));
    } catch {
        hasTrips = false;
    }

    if (!hasCollectors) saveDemoCollectors(buildDefaultDemoCollectors());
    if (!hasRequests) saveDemoRequests(buildDefaultDemoRequests());
    if (!hasTrips) saveDemoTrips([]);

}


function readLegacyCollectorOnline() {

    if (isDemoModeActive()) return false;

    try {
        return localStorage.getItem(ONLINE_KEY) === "true";
    } catch {
        return false;
    }

}


function readLegacyCollectorBase() {

    if (isDemoModeActive()) return null;

    try {
        const raw = localStorage.getItem(BASE_LOCATION_KEY);
        if (!raw) return null;
        return parseCollectorBase(JSON.parse(raw));
    } catch {
        return null;
    }

}


function writeLegacyCollectorMirror(collector) {

    if (isDemoModeActive()) return;

    if (!collector || collector.id !== DEFAULT_COLLECTOR_ID) {
        return;
    }

    try {
        localStorage.setItem(ONLINE_KEY, String(Boolean(collector.online)));
        const validBase = parseCollectorBase(collector.base);
        if (validBase) {
            localStorage.setItem(BASE_LOCATION_KEY, JSON.stringify(validBase));
        } else {
            localStorage.removeItem(BASE_LOCATION_KEY);
        }
    } catch {
        // Ignore storage write errors in restricted contexts
    }

}


function normalizePhoneNumber(rawPhone) {

    const digits = String(rawPhone === null || rawPhone === undefined ? "" : rawPhone).replace(/\D+/g, "");
    if (digits.length === 12 && digits.startsWith("91")) {
        return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith("0")) {
        return digits.slice(1);
    }
    return /^\d{10}$/.test(digits) ? digits : "";

}


function readTabAuthSession() {

    try {
        const raw = sessionStorage.getItem(AUTH_SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return null;
        const isDemo = parsed.isDemo === true;
        const demoFlag = sessionStorage.getItem(DEMO_MODE_KEY) === "true";
        if (isDemo !== demoFlag) return null;
        const role = parsed.role === "customer" || parsed.role === "collector" ? parsed.role : "";
        const phone = normalizePhoneNumber(parsed.phone);
        if (!role || !phone) return null;
        if (role === "collector") {
            const collectorId = String(parsed.collectorId || "").trim();
            if (!collectorId) return null;
            return {
                role,
                phone,
                collectorId,
                isDemo,
                loggedInAtMs: Number(parsed.loggedInAtMs) || Date.now()
            };
        }
        return {
            role,
            phone,
            collectorId: null,
            isDemo,
            loggedInAtMs: Number(parsed.loggedInAtMs) || Date.now()
        };
    } catch {
        return null;
    }

}


function writeTabAuthSession(session) {

    if (!session || (session.role !== "customer" && session.role !== "collector")) return false;
    const phone = normalizePhoneNumber(session.phone);
    if (!phone) return false;

    const payload = {
        role: session.role,
        phone,
        collectorId: session.role === "collector" ? String(session.collectorId || "").trim() : null,
        isDemo: session.isDemo === true,
        loggedInAtMs: Number(session.loggedInAtMs) || Date.now()
    };
    if (payload.role === "collector" && !payload.collectorId) return false;

    try {
        sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(payload));
        return true;
    } catch {
        return false;
    }

}


function clearTabAuthSession() {

    try {
        sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
        // Ignore sessionStorage errors in restricted contexts
    }

    try {
        sessionStorage.removeItem(ACTIVE_COLLECTOR_KEY);
    } catch {
        // Ignore sessionStorage errors in restricted contexts
    }

}


function readTabActiveCollectorId() {

    const authSession = readTabAuthSession();
    if (authSession && authSession.role === "collector" && authSession.collectorId) {
        return authSession.collectorId;
    }

    try {
        return sessionStorage.getItem(ACTIVE_COLLECTOR_KEY) || "";
    } catch {
        return "";
    }

}


function writeTabActiveCollectorId(collectorId) {

    try {
        if (!collectorId) {
            sessionStorage.removeItem(ACTIVE_COLLECTOR_KEY);
            return;
        }
        sessionStorage.setItem(ACTIVE_COLLECTOR_KEY, String(collectorId));
    } catch {
        // Ignore sessionStorage write errors in restricted contexts
    }

}


function normalizeCollectorProfile(raw, index) {

    const fallbackId = index === 0 ? DEFAULT_COLLECTOR_ID : `collector_${index + 1}`;
    const id = raw && raw.id ? String(raw.id).trim() : fallbackId;
    const defaultName = id === DEFAULT_COLLECTOR_ID ? "Collector 1" : `Collector ${index + 1}`;
    const name = raw && String(raw.name || "").trim() ? String(raw.name).trim() : defaultName;
    const phone = normalizePhoneNumber(raw && raw.phone);

    return {
        id: id || fallbackId,
        name,
        phone,
        online: Boolean(raw && raw.online),
        base: parseCollectorBase(raw && raw.base)
    };

}


function saveCollectors(collectors) {

    if (isDemoModeActive()) {
        saveDemoCollectors(collectors);
        return;
    }

    try {
        localStorage.setItem(COLLECTORS_KEY, JSON.stringify(collectors));
    } catch {
        // Ignore storage write errors in restricted contexts
    }

}


function migrateLegacySingleCollectorData(requestsChangedOnly) {

    if (isDemoModeActive()) return;

    const requests = getRequests();
    let reqUpdated = false;
    requests.forEach(req => {
        if (!req) return;
        if ((req.status === "accepted" || req.status === "completed") && !req.collectorId) {
            req.collectorId = DEFAULT_COLLECTOR_ID;
            reqUpdated = true;
        }
    });
    if (reqUpdated) {
        saveRequests(requests);
    }

    const trips = getTrips();
    let tripsUpdated = false;
    trips.forEach(trip => {
        if (trip && !trip.collectorId) {
            trip.collectorId = DEFAULT_COLLECTOR_ID;
            tripsUpdated = true;
        }
    });
    if (tripsUpdated || requestsChangedOnly) {
        saveTrips(trips);
    }

}


function migrateLegacyCustomerOwnership(customerPhone) {

    if (isDemoModeActive()) return false;

    const normalizedPhone = normalizePhoneNumber(customerPhone);
    if (!normalizedPhone) return false;

    try {
        if (localStorage.getItem(LEGACY_CUSTOMER_MIGRATED_KEY) === "true") {
            return false;
        }

        const rawRequests = localStorage.getItem(STORAGE_KEY);
        if (rawRequests === null || rawRequests.trim() === "") {
            localStorage.setItem(LEGACY_CUSTOMER_MIGRATED_KEY, "true");
            return false;
        }

        let parsedRaw = null;
        try {
            parsedRaw = JSON.parse(rawRequests);
        } catch {
            return false;
        }
        if (!Array.isArray(parsedRaw)) {
            return false;
        }

        const hasUnlinked = parsedRaw.some(
            req => req && typeof req === "object" && !normalizePhoneNumber(req.customerPhone)
        );
        if (!hasUnlinked) {
            localStorage.setItem(LEGACY_CUSTOMER_MIGRATED_KEY, "true");
            return false;
        }

        let existingBackupValid = false;
        try {
            const existingBackup = localStorage.getItem(LEGACY_CUSTOMER_BACKUP_KEY);
            if (existingBackup !== null && existingBackup.trim() !== "") {
                const parsedBackup = JSON.parse(existingBackup);
                existingBackupValid = Array.isArray(parsedBackup);
            }
        } catch {
            existingBackupValid = false;
        }

        if (!existingBackupValid) {
            localStorage.setItem(LEGACY_CUSTOMER_BACKUP_KEY, rawRequests);
        }

        const verifiedBackup = localStorage.getItem(LEGACY_CUSTOMER_BACKUP_KEY);
        let verifiedParsed = null;
        if (verifiedBackup !== null && verifiedBackup.trim() !== "") {
            try {
                verifiedParsed = JSON.parse(verifiedBackup);
            } catch {
                verifiedParsed = null;
            }
        }

        if (
            !Array.isArray(verifiedParsed) ||
            (!existingBackupValid && verifiedBackup !== rawRequests)
        ) {
            return false;
        }

        let changed = false;
        const nextRequests = parsedRaw.map(req => {
            if (!req || typeof req !== "object") return req;
            if (normalizePhoneNumber(req.customerPhone)) return req;
            changed = true;
            return { ...req, customerPhone: normalizedPhone };
        });

        if (changed) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRequests));
            lastMigratedRequestsRaw = localStorage.getItem(STORAGE_KEY) || "";
        }
        localStorage.setItem(LEGACY_CUSTOMER_MIGRATED_KEY, "true");
        return changed;
    } catch {
        return false;
    }

}


function hasCollectorProfileActivity(collector, requests, trips) {

    if (!collector || !collector.id) return true;
    if (Boolean(collector.online) || Boolean(parseCollectorBase(collector.base))) {
        return true;
    }

    const colId = String(collector.id);
    const hasRequest = (Array.isArray(requests) ? requests : []).some(req =>
        req &&
        (
            String(req.collectorId || "") === colId ||
            (Array.isArray(req.rejectedBy) && req.rejectedBy.includes(colId))
        )
    );
    if (hasRequest) return true;

    return (Array.isArray(trips) ? trips : []).some(
        trip => trip && String(trip.collectorId || "") === colId
    );

}


function resolveOrCreateCollectorByPhone(phone) {

    if (isDemoModeActive()) {
        const demoCols = getDemoCollectors();
        return demoCols[0] || buildDefaultDemoCollectors()[0];
    }

    const normalizedPhone = normalizePhoneNumber(phone);
    if (!normalizedPhone) return null;

    const collectors = getCollectors();
    const existingBound = collectors.find(col => normalizePhoneNumber(col.phone) === normalizedPhone);
    if (existingBound) {
        return existingBound;
    }

    const requests = getRequests();
    const trips = getTrips();
    const emptyUnclaimedIndex = collectors.findIndex(
        col => !normalizePhoneNumber(col.phone) && !hasCollectorProfileActivity(col, requests, trips)
    );
    if (emptyUnclaimedIndex >= 0) {
        let boundCollector = null;
        const nextCollectors = collectors.map((col, idx) => {
            if (idx !== emptyUnclaimedIndex) return col;
            boundCollector = { ...col, phone: normalizedPhone };
            return boundCollector;
        });
        saveCollectors(nextCollectors);
        return boundCollector;
    }

    let nextIndex = collectors.length + 1;
    while (collectors.some(col => normalizeArea(col.name) === normalizeArea(`Collector ${nextIndex}`))) {
        nextIndex += 1;
    }

    const newCollector = {
        id: "collector_" + Date.now() + "_" + Math.random().toString(36).slice(2, 5),
        name: `Collector ${nextIndex}`,
        phone: normalizedPhone,
        online: false,
        base: null
    };
    saveCollectors(collectors.concat(newCollector));
    return newCollector;

}


function ensureCollectorsMigrated(forceMigration) {

    if (isDemoModeActive()) {
        ensureDemoSessionSeeded();
        const demoCols = getDemoCollectors();
        const authSession = readTabAuthSession();
        if (authSession && authSession.role === "collector" && authSession.collectorId) {
            const validDemo = demoCols.some(col => col.id === authSession.collectorId)
                ? authSession.collectorId
                : "";
            activeCollectorId = validDemo;
            if (validDemo) {
                writeTabActiveCollectorId(validDemo);
            }
        } else {
            activeCollectorId = "";
        }
        return demoCols;
    }

    let existing = null;
    let justCreatedCollectors = false;
    try {
        const raw = localStorage.getItem(COLLECTORS_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                existing = parsed.map((item, idx) => normalizeCollectorProfile(item, idx));
            }
        }
    } catch {
        existing = null;
    }

    if (!existing) {
        const legacyOnline = readLegacyCollectorOnline();
        const legacyBase = readLegacyCollectorBase();
        existing = [
            {
                id: DEFAULT_COLLECTOR_ID,
                name: "Collector 1",
                phone: "",
                online: legacyOnline,
                base: legacyBase
            },
            {
                id: "collector_2",
                name: "Collector 2",
                phone: "",
                online: false,
                base: null
            }
        ];
        saveCollectors(existing);
        justCreatedCollectors = true;
    }

    const authSession = readTabAuthSession();
    if (authSession && authSession.role === "collector" && authSession.collectorId) {
        const validActive = existing.some(col => col.id === authSession.collectorId)
            ? authSession.collectorId
            : "";
        activeCollectorId = validActive;
        if (validActive) {
            writeTabActiveCollectorId(validActive);
        }
    } else {
        activeCollectorId = "";
    }

    let rawRequests = "";
    let rawTrips = "";
    try {
        rawRequests = localStorage.getItem(STORAGE_KEY) || "";
        rawTrips = localStorage.getItem(TRIPS_KEY) || "";
    } catch {
        rawRequests = "";
        rawTrips = "";
    }

    const shouldMigrateRecords =
        Boolean(forceMigration) ||
        justCreatedCollectors ||
        rawRequests !== lastMigratedRequestsRaw ||
        rawTrips !== lastMigratedTripsRaw;

    if (shouldMigrateRecords) {
        migrateLegacySingleCollectorData(false);
        try {
            lastMigratedRequestsRaw = localStorage.getItem(STORAGE_KEY) || "";
            lastMigratedTripsRaw = localStorage.getItem(TRIPS_KEY) || "";
        } catch {
            lastMigratedRequestsRaw = rawRequests;
            lastMigratedTripsRaw = rawTrips;
        }
    }

    return existing;

}


function getCollectors() {

    if (isDemoModeActive()) {
        ensureDemoSessionSeeded();
        return getDemoCollectors();
    }

    return ensureCollectorsMigrated(false);

}


function getActiveCollectorId() {

    const authSession = readTabAuthSession();
    if (!authSession || authSession.role !== "collector" || !authSession.collectorId) {
        activeCollectorId = "";
        return "";
    }

    const collectors = getCollectors();
    const found = collectors.find(col => col.id === authSession.collectorId);
    if (!found) {
        activeCollectorId = "";
        return "";
    }

    activeCollectorId = found.id;
    writeTabActiveCollectorId(found.id);
    return activeCollectorId;

}


function getActiveCollector() {

    const collectors = getCollectors();
    const currentId = getActiveCollectorId();
    if (!currentId) return null;
    return collectors.find(col => col.id === currentId) || null;

}


function setActiveCollectorId(collectorId) {

    const collectors = getCollectors();
    const target = collectors.find(col => col.id === collectorId);
    if (!target) return null;

    activeCollectorId = target.id;
    writeTabActiveCollectorId(target.id);

    collectorOnline = Boolean(target.online);
    collectorBase = parseCollectorBase(target.base);
    return target;

}


function setAuthFeedback(stateKey, isError) {

    const feedbackEl = document.getElementById("auth-feedback");
    if (!feedbackEl) return;

    const languageText = getLanguageText();
    if (!stateKey) {
        feedbackEl.textContent = "";
        delete feedbackEl.dataset.state;
        return;
    }

    feedbackEl.style.color = isError ? "#B23A32" : "#176B3A";
    feedbackEl.dataset.state = stateKey;
    feedbackEl.textContent = languageText[stateKey] || "";

}


function formatOtpCountdown(seconds) {

    const safe = Math.max(0, Math.floor(Number(seconds) || 0));
    const mins = String(Math.floor(safe / 60)).padStart(2, "0");
    const secs = String(safe % 60).padStart(2, "0");
    return `${mins}:${secs}`;

}


function readPendingOtpStorage() {

    try {
        const raw = sessionStorage.getItem(DEMO_OTP_PENDING_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return null;
        const role = parsed.role === "customer" || parsed.role === "collector" ? parsed.role : "";
        const phone = normalizePhoneNumber(parsed.phone);
        const otpCode = /^\d{6}$/.test(String(parsed.otpCode || "")) ? String(parsed.otpCode) : "";
        const expiresAtMs = Number(parsed.expiresAtMs);
        if (!role || !phone || !otpCode || !Number.isFinite(expiresAtMs) || expiresAtMs <= 0) {
            return null;
        }
        return { role, phone, otpCode, expiresAtMs };
    } catch {
        return null;
    }

}


function writePendingOtpStorage(state) {

    if (!state || !state.otpCode || !state.phone || !state.expiresAtMs) return;
    const role = state.role === "collector" ? "collector" : "customer";

    try {
        sessionStorage.setItem(
            DEMO_OTP_PENDING_KEY,
            JSON.stringify({
                role,
                phone: state.phone,
                otpCode: state.otpCode,
                expiresAtMs: state.expiresAtMs
            })
        );
    } catch {
        // Ignore sessionStorage write errors in restricted contexts
    }

}


function clearPendingOtpStorage() {

    try {
        sessionStorage.removeItem(DEMO_OTP_PENDING_KEY);
    } catch {
        // Ignore sessionStorage remove errors in restricted contexts
    }

}


function stopDemoOtpCountdown() {

    if (demoOtpCountdownIntervalId !== null) {
        clearInterval(demoOtpCountdownIntervalId);
        demoOtpCountdownIntervalId = null;
    }

}


function getPendingOtpRemainingSeconds() {

    if (!pendingAuthState.otpCode || !pendingAuthState.expiresAtMs) return 0;
    const remainingMs = pendingAuthState.expiresAtMs - Date.now();
    if (remainingMs <= 0) return 0;
    return Math.min(Math.ceil(DEMO_OTP_TTL_MS / 1000), Math.ceil(remainingMs / 1000));

}


function syncDemoOtpCountdownUi() {

    const countdownEl = document.getElementById("demo-otp-countdown");
    const bannerEl = document.getElementById("demo-otp-banner");
    const verifyBtn = document.getElementById("verify-otp-btn");
    const resendBtn = document.getElementById("resend-otp-btn");

    if (!pendingAuthState.otpCode || !pendingAuthState.expiresAtMs) {
        if (countdownEl) {
            countdownEl.innerHTML = "";
            countdownEl.classList.remove("expired");
        }
        if (bannerEl) bannerEl.classList.remove("expired");
        if (verifyBtn) verifyBtn.disabled = false;
        return;
    }

    const languageText = getLanguageText();
    const remainingSec = getPendingOtpRemainingSeconds();
    const isExpired = remainingSec <= 0;

    if (countdownEl) {
        countdownEl.classList.toggle("expired", isExpired);
        const timerText = isExpired
            ? `00:00 • ${languageText.otpExpiredTimerLabel}`
            : formatOtpCountdown(remainingSec);
        countdownEl.innerHTML = `<span>${escapeHtml(languageText.otpCountdownLabel)}</span><span class="demo-otp-timer-pill">${escapeHtml(timerText)}</span>`;
    }

    if (bannerEl) {
        bannerEl.classList.toggle("expired", isExpired);
    }

    if (verifyBtn) {
        verifyBtn.disabled = isExpired;
    }

    if (resendBtn) {
        resendBtn.disabled = false;
    }

    if (isExpired) {
        stopDemoOtpCountdown();
        setAuthFeedback("authOtpExpiredError", true);
    }

}


function startDemoOtpCountdown() {

    stopDemoOtpCountdown();
    syncDemoOtpCountdownUi();
    if (getPendingOtpRemainingSeconds() > 0) {
        demoOtpCountdownIntervalId = setInterval(syncDemoOtpCountdownUi, 1000);
    }

}


function restorePendingDemoOtpUi() {

    const saved = readPendingOtpStorage();
    if (!saved) return;

    pendingAuthState.role = saved.role;
    pendingAuthState.phone = saved.phone;
    pendingAuthState.otpCode = saved.otpCode;
    pendingAuthState.expiresAtMs = saved.expiresAtMs;

    const customerBtn = document.getElementById("role-btn-customer");
    const collectorBtn = document.getElementById("role-btn-collector");
    if (customerBtn) customerBtn.classList.toggle("active", saved.role === "customer");
    if (collectorBtn) collectorBtn.classList.toggle("active", saved.role === "collector");

    const phoneInput = document.getElementById("auth-phone-input");
    const phoneStep = document.getElementById("auth-phone-step");
    const otpStep = document.getElementById("auth-otp-step");

    if (phoneInput) phoneInput.value = saved.phone;
    if (phoneStep) phoneStep.style.display = "none";
    if (otpStep) otpStep.style.display = "flex";

    renderDemoOtpBanner();
    if (getPendingOtpRemainingSeconds() > 0) {
        setAuthFeedback("authOtpSentInfo", false);
        startDemoOtpCountdown();
    } else {
        syncDemoOtpCountdownUi();
    }

}


function renderDemoOtpBanner() {

    const bannerEl = document.getElementById("demo-otp-banner");
    if (!bannerEl) return;

    if (!pendingAuthState.otpCode) {
        bannerEl.innerHTML = "";
        bannerEl.classList.remove("expired");
        return;
    }

    const languageText = getLanguageText();
    bannerEl.innerHTML = `<span>${escapeHtml(languageText.demoOtpBannerLabel)}</span><span class="demo-otp-code">${escapeHtml(pendingAuthState.otpCode)}</span>`;

}


function syncAuthLanguage() {

    const languageText = getLanguageText();
    const feedbackEl = document.getElementById("auth-feedback");
    if (feedbackEl && feedbackEl.dataset.state && languageText[feedbackEl.dataset.state]) {
        feedbackEl.textContent = languageText[feedbackEl.dataset.state];
    }
    renderDemoOtpBanner();
    syncDemoOtpCountdownUi();
    syncSessionBadges();

}


function syncSessionBadges() {

    const authSession = readTabAuthSession();
    const languageText = getLanguageText();
    const customerBadge = document.getElementById("customer-session-badge");
    const collectorBadge = document.getElementById("collector-session-badge");

    if (customerBadge) {
        if (authSession && authSession.role === "customer") {
            customerBadge.textContent = `🏡 ${languageText.signedInCustomerLabel} • +91 ${authSession.phone}`;
        } else {
            customerBadge.textContent = "";
        }
    }

    if (collectorBadge) {
        if (authSession && authSession.role === "collector") {
            const colName = getCollectorNameById(authSession.collectorId) || languageText.signedInCollectorLabel;
            collectorBadge.textContent = `🚛 ${colName} • +91 ${authSession.phone}`;
        } else {
            collectorBadge.textContent = "";
        }
    }

}


function syncDemoModeUi() {

    const authSession = readTabAuthSession();
    const demoActive = isDemoModeActive();

    const customerBanner = document.getElementById("customer-demo-banner");
    const collectorBanner = document.getElementById("collector-demo-banner");
    if (customerBanner) {
        customerBanner.style.display = demoActive && authSession && authSession.role === "customer" ? "flex" : "none";
    }
    if (collectorBanner) {
        collectorBanner.style.display = demoActive && authSession && authSession.role === "collector" ? "flex" : "none";
    }

    const demoEntryPanel = document.getElementById("demo-entry-panel");
    const demoModeOtpBox = document.getElementById("demo-mode-otp-box");
    const phoneStep = document.getElementById("auth-phone-step");
    const otpStep = document.getElementById("auth-otp-step");

    if (!authSession) {
        if (demoEntryPanel) {
            demoEntryPanel.style.display = demoLoginEnabled ? "none" : "flex";
        }
        if (demoModeOtpBox) {
            demoModeOtpBox.style.display = demoLoginEnabled ? "flex" : "none";
        }
        if (demoLoginEnabled) {
            if (phoneStep) phoneStep.style.display = "none";
            if (otpStep) otpStep.style.display = "none";
        } else {
            const hasPendingOtp = Boolean(pendingAuthState.otpCode && pendingAuthState.phone);
            if (phoneStep) phoneStep.style.display = hasPendingOtp ? "none" : "flex";
            if (otpStep) otpStep.style.display = hasPendingOtp ? "flex" : "none";
        }
    } else {
        demoLoginEnabled = false;
        if (demoEntryPanel) demoEntryPanel.style.display = "flex";
        if (demoModeOtpBox) demoModeOtpBox.style.display = "none";
    }

}


function toggleDemoLoginMode(enable) {

    const authSession = readTabAuthSession();
    if (authSession) {
        syncViewWithSession();
        return;
    }

    demoLoginEnabled = Boolean(enable);
    setAuthFeedback(null, false);
    syncDemoModeUi();

}


function skipDemoOtpLogin() {

    if (!demoLoginEnabled) return;

    const targetRole = pendingAuthState.role === "collector" ? "collector" : "customer";

    stopDemoOtpCountdown();
    clearPendingOtpStorage();
    pendingAuthState.phone = "";
    pendingAuthState.otpCode = "";
    pendingAuthState.expiresAtMs = 0;

    selectedPoolIds.clear();
    isEditingCollectorBase = false;
    pendingCollectorCoords = null;
    pendingCustomerCoords = null;
    collectorActiveSection = "home";
    collectorLiveSubView = "all";
    handledIncomingPopupIds.clear();
    const popupEl = document.getElementById("incoming-request-popup");
    if (popupEl) {
        popupEl.style.display = "none";
        popupEl.innerHTML = "";
    }
    closeCompletePickupModal();
    setCollectorFeedback("", false);
    clearTransientDashboardForms();

    let activated = false;
    try {
        clearDemoSessionStorage();
        clearTabAuthSession();

        const seededOk = seedDemoSessionData();
        const demoSessionPayload = targetRole === "collector"
            ? {
                role: "collector",
                phone: DEMO_COLLECTOR_PHONE,
                collectorId: DEMO_COLLECTOR_ID,
                isDemo: true,
                loggedInAtMs: Date.now()
            }
            : {
                role: "customer",
                phone: DEMO_CUSTOMER_PHONE,
                collectorId: null,
                isDemo: true,
                loggedInAtMs: Date.now()
            };

        const sessionOk = writeTabAuthSession(demoSessionPayload);
        sessionStorage.setItem(DEMO_MODE_KEY, "true");
        activated = Boolean(seededOk && sessionOk && isDemoModeActive());
    } catch {
        activated = false;
    }

    if (!activated) {
        clearDemoSessionStorage();
        clearTabAuthSession();
        demoLoginEnabled = false;
        syncViewWithSession();
        setAuthFeedback("demoStorageErrorFeedback", true);
        return;
    }

    demoLoginEnabled = false;
    if (targetRole === "collector") {
        setActiveCollectorId(DEMO_COLLECTOR_ID);
        recheckUnmatchedRequests();
        setCollectorFeedbackState("demoGoOnlinePrompt", null, false);
    } else {
        activeCollectorId = "";
        collectorOnline = false;
        collectorBase = null;
    }

    syncViewWithSession();
    refreshAllDashboards();

}


function switchDemoRole(role) {

    if (!isDemoModeActive()) return;
    if (role !== "customer" && role !== "collector") return;

    ensureDemoSessionSeeded();
    pendingCustomerCoords = null;
    pendingCollectorCoords = null;
    isEditingCollectorBase = false;
    selectedPoolIds.clear();
    closeCompletePickupModal();
    clearTransientDashboardForms();

    if (role === "collector") {
        const demoCols = getDemoCollectors();
        const demoCol = demoCols[0] || buildDefaultDemoCollectors()[0];
        writeTabAuthSession({
            role: "collector",
            phone: demoCol.phone || DEMO_COLLECTOR_PHONE,
            collectorId: demoCol.id,
            isDemo: true,
            loggedInAtMs: Date.now()
        });
        setActiveCollectorId(demoCol.id);
        collectorActiveSection = "home";
        collectorLiveSubView = "all";
        recheckUnmatchedRequests();
        if (!collectorOnline) {
            setCollectorFeedbackState("demoGoOnlinePrompt", null, false);
        }
    } else {
        writeTabAuthSession({
            role: "customer",
            phone: DEMO_CUSTOMER_PHONE,
            collectorId: null,
            isDemo: true,
            loggedInAtMs: Date.now()
        });
        activeCollectorId = "";
        collectorOnline = false;
        collectorBase = null;
    }

    syncViewWithSession();
    refreshAllDashboards();

}


function resetDemoSessionData() {

    if (!isDemoModeActive()) return;

    const currentSession = readTabAuthSession();
    const currentRole = currentSession && currentSession.role === "collector" ? "collector" : "customer";

    selectedPoolIds.clear();
    handledIncomingPopupIds.clear();
    isEditingCollectorBase = false;
    pendingCollectorCoords = null;
    pendingCustomerCoords = null;
    collectorActiveSection = "home";
    collectorLiveSubView = "all";

    const popupEl = document.getElementById("incoming-request-popup");
    if (popupEl) {
        popupEl.style.display = "none";
        popupEl.innerHTML = "";
    }
    closeCompletePickupModal();
    setCollectorFeedback("", false);
    clearTransientDashboardForms();

    seedDemoSessionData();

    if (currentRole === "collector") {
        setActiveCollectorId(DEMO_COLLECTOR_ID);
        setCollectorFeedbackState("demoResetSuccessFeedback", null, false);
    } else {
        activeCollectorId = "";
        collectorOnline = false;
        collectorBase = null;
    }

    syncViewWithSession();
    refreshAllDashboards();

}


function exitDemoMode() {

    demoLoginEnabled = false;
    clearDemoSessionStorage();
    clearTabAuthSession();
    activeCollectorId = "";
    collectorOnline = false;
    collectorBase = null;
    isEditingCollectorBase = false;
    pendingCollectorCoords = null;
    pendingCustomerCoords = null;
    selectedPoolIds.clear();
    collectorActiveSection = "home";
    collectorLiveSubView = "all";
    handledIncomingPopupIds.clear();

    const popupEl = document.getElementById("incoming-request-popup");
    if (popupEl) {
        popupEl.style.display = "none";
        popupEl.innerHTML = "";
    }
    closeCompletePickupModal();
    setCollectorFeedback("", false);
    clearTransientDashboardForms();

    resetDemoOtpStep(true);
    selectLoginRole("customer");
    syncViewWithSession();
    refreshAllDashboards();

}


function syncViewWithSession() {

    const authSession = readTabAuthSession();
    const landingSections = document.querySelectorAll("main > section:not(.dashboard)");
    const customerDash = document.getElementById("customer-dashboard");
    const collectorDash = document.getElementById("collector-dashboard");
    const footer = document.querySelector("footer");

    if (authSession && authSession.role === "customer") {
        landingSections.forEach(section => {
            section.style.display = "none";
        });
        if (customerDash) customerDash.style.display = "block";
        if (collectorDash) collectorDash.style.display = "none";
        if (footer) footer.style.display = "none";
        syncSessionBadges();
        syncDemoModeUi();
        return;
    }

    if (authSession && authSession.role === "collector") {
        landingSections.forEach(section => {
            section.style.display = "none";
        });
        if (customerDash) customerDash.style.display = "none";
        if (collectorDash) collectorDash.style.display = "block";
        if (footer) footer.style.display = "none";
        syncSessionBadges();
        syncDemoModeUi();
        return;
    }

    landingSections.forEach(section => {
        section.style.display = "";
    });
    if (customerDash) customerDash.style.display = "none";
    if (collectorDash) collectorDash.style.display = "none";
    if (footer) footer.style.display = "block";
    syncSessionBadges();
    syncDemoModeUi();

}


function requireCustomerSession() {

    const authSession = readTabAuthSession();
    if (!authSession || authSession.role !== "customer" || !authSession.phone) {
        syncViewWithSession();
        setAuthFeedback("authRoleGuardError", true);
        return null;
    }
    return authSession;

}


function requireCollectorSession() {

    const authSession = readTabAuthSession();
    if (!authSession || authSession.role !== "collector" || !authSession.collectorId) {
        closeCompletePickupModal();
        syncViewWithSession();
        setAuthFeedback("authRoleGuardError", true);
        return null;
    }

    const collectors = getCollectors();
    const matched = collectors.find(col => col.id === authSession.collectorId);
    if (!matched) {
        clearTabAuthSession();
        activeCollectorId = "";
        collectorOnline = false;
        collectorBase = null;
        closeCompletePickupModal();
        syncViewWithSession();
        setAuthFeedback("authRoleGuardError", true);
        return null;
    }

    setActiveCollectorId(matched.id);
    return authSession;

}


function selectLoginRole(role) {

    if (role !== "customer" && role !== "collector") return;
    pendingAuthState.role = role;

    const customerBtn = document.getElementById("role-btn-customer");
    const collectorBtn = document.getElementById("role-btn-collector");
    if (customerBtn) customerBtn.classList.toggle("active", role === "customer");
    if (collectorBtn) collectorBtn.classList.toggle("active", role === "collector");

    if (pendingAuthState.otpCode) {
        resetDemoOtpStep(false);
    } else {
        setAuthFeedback(null, false);
    }

}


function resetDemoOtpStep(clearPhone) {

    stopDemoOtpCountdown();
    clearPendingOtpStorage();

    pendingAuthState.phone = "";
    pendingAuthState.otpCode = "";
    pendingAuthState.expiresAtMs = 0;

    const phoneStep = document.getElementById("auth-phone-step");
    const otpStep = document.getElementById("auth-otp-step");
    const phoneInput = document.getElementById("auth-phone-input");
    const otpInput = document.getElementById("auth-otp-input");
    const verifyBtn = document.getElementById("verify-otp-btn");

    if (otpInput) otpInput.value = "";
    if (clearPhone && phoneInput) phoneInput.value = "";
    if (verifyBtn) verifyBtn.disabled = false;
    if (otpStep) otpStep.style.display = "none";
    if (phoneStep) phoneStep.style.display = "flex";

    renderDemoOtpBanner();
    syncDemoOtpCountdownUi();
    setAuthFeedback(null, false);

}


function sendDemoOtp(isResend) {

    const phoneInput = document.getElementById("auth-phone-input");
    const phoneSource = isResend && pendingAuthState.phone
        ? pendingAuthState.phone
        : (phoneInput ? phoneInput.value : "");
    const normalizedPhone = normalizePhoneNumber(phoneSource);

    if (!normalizedPhone) {
        setAuthFeedback("authInvalidPhoneError", true);
        if (phoneInput) phoneInput.focus();
        return;
    }

    if (phoneInput) {
        phoneInput.value = normalizedPhone;
    }

    stopDemoOtpCountdown();
    pendingAuthState.phone = normalizedPhone;
    pendingAuthState.otpCode = String(Math.floor(100000 + Math.random() * 900000));
    pendingAuthState.expiresAtMs = Date.now() + DEMO_OTP_TTL_MS;
    writePendingOtpStorage(pendingAuthState);

    const phoneStep = document.getElementById("auth-phone-step");
    const otpStep = document.getElementById("auth-otp-step");
    const otpInput = document.getElementById("auth-otp-input");
    const verifyBtn = document.getElementById("verify-otp-btn");

    if (verifyBtn) verifyBtn.disabled = false;
    if (phoneStep) phoneStep.style.display = "none";
    if (otpStep) otpStep.style.display = "flex";
    if (otpInput) {
        otpInput.value = "";
        otpInput.focus();
    }

    renderDemoOtpBanner();
    setAuthFeedback("authOtpSentInfo", false);
    startDemoOtpCountdown();

}


function verifyDemoOtp() {

    if (!pendingAuthState.otpCode || !pendingAuthState.phone) {
        resetDemoOtpStep(false);
        return;
    }

    if (Date.now() >= pendingAuthState.expiresAtMs || getPendingOtpRemainingSeconds() <= 0) {
        syncDemoOtpCountdownUi();
        return;
    }

    const otpInput = document.getElementById("auth-otp-input");
    const enteredOtp = String(otpInput ? otpInput.value : "").replace(/\D+/g, "");

    if (!enteredOtp) {
        setAuthFeedback("authOtpRequiredError", true);
        if (otpInput) otpInput.focus();
        return;
    }

    if (enteredOtp !== pendingAuthState.otpCode) {
        setAuthFeedback("authOtpInvalidError", true);
        if (otpInput) otpInput.focus();
        return;
    }

    const verifiedRole = pendingAuthState.role === "collector" ? "collector" : "customer";
    const verifiedPhone = pendingAuthState.phone;

    selectedPoolIds.clear();
    demoLoginEnabled = false;
    clearDemoSessionStorage();
    isEditingCollectorBase = false;
    pendingCollectorCoords = null;
    pendingCustomerCoords = null;
    collectorActiveSection = "home";
    collectorLiveSubView = "all";
    handledIncomingPopupIds.clear();
    const popupEl = document.getElementById("incoming-request-popup");
    if (popupEl) {
        popupEl.style.display = "none";
        popupEl.innerHTML = "";
    }
    closeCompletePickupModal();
    setCollectorFeedback("", false);
    clearTransientDashboardForms();

    if (verifiedRole === "customer") {
        clearTabAuthSession();
        activeCollectorId = "";
        collectorOnline = false;
        collectorBase = null;
        migrateLegacyCustomerOwnership(verifiedPhone);
        writeTabAuthSession({
            role: "customer",
            phone: verifiedPhone,
            collectorId: null,
            isDemo: false,
            loggedInAtMs: Date.now()
        });
    } else {
        const collector = resolveOrCreateCollectorByPhone(verifiedPhone);
        if (!collector) {
            setAuthFeedback("authInvalidPhoneError", true);
            return;
        }
        writeTabAuthSession({
            role: "collector",
            phone: verifiedPhone,
            collectorId: collector.id,
            isDemo: false,
            loggedInAtMs: Date.now()
        });
        setActiveCollectorId(collector.id);
        recheckUnmatchedRequests();
    }

    resetDemoOtpStep(true);
    syncViewWithSession();
    refreshAllDashboards();

}


function clearTransientDashboardForms() {

    resetMaterialRows();

    const locationInput = document.getElementById("location");
    if (locationInput) locationInput.value = "";

    const landmarkInput = document.getElementById("landmark");
    if (landmarkInput) landmarkInput.value = "";

    const addressConfirmCheckbox = document.getElementById("customer-address-confirm");
    if (addressConfirmCheckbox) addressConfirmCheckbox.checked = false;

    const collectorBaseLabel = document.getElementById("collector-base-label");
    if (collectorBaseLabel) collectorBaseLabel.value = "";

    const historyFilter = document.getElementById("history-payment-filter");
    if (historyFilter) historyFilter.value = "all";

    const pooledTripBar = document.getElementById("pooled-trip-bar");
    if (pooledTripBar) pooledTripBar.style.display = "none";

    const requestMessage = document.getElementById("request-message");
    if (requestMessage) {
        requestMessage.textContent = "";
        delete requestMessage.dataset.state;
        delete requestMessage.dataset.lastEstimatedPrice;
        delete requestMessage.dataset.lastTotalWeight;
        delete requestMessage.dataset.distanceKm;
    }

    const customerGpsStatus = document.getElementById("customer-gps-status");
    if (customerGpsStatus) {
        customerGpsStatus.textContent = "";
        delete customerGpsStatus.dataset.state;
    }

    const customerRetryBtn = document.getElementById("customer-gps-retry-btn");
    if (customerRetryBtn) {
        customerRetryBtn.style.display = "none";
    }
    syncCustomerAddressFieldsLock();

    const baseStatus = document.getElementById("collector-base-status");
    if (baseStatus) {
        baseStatus.textContent = "";
        delete baseStatus.dataset.state;
    }

}


function logoutUser() {

    if (isDemoModeActive()) {
        exitDemoMode();
        return;
    }

    demoLoginEnabled = false;
    clearDemoSessionStorage();
    clearTabAuthSession();
    activeCollectorId = "";
    collectorOnline = false;
    collectorBase = null;
    isEditingCollectorBase = false;
    pendingCollectorCoords = null;
    pendingCustomerCoords = null;
    selectedPoolIds.clear();
    collectorActiveSection = "home";
    collectorLiveSubView = "all";
    handledIncomingPopupIds.clear();
    const popupEl = document.getElementById("incoming-request-popup");
    if (popupEl) {
        popupEl.style.display = "none";
        popupEl.innerHTML = "";
    }
    closeCompletePickupModal();
    setCollectorFeedback("", false);
    clearTransientDashboardForms();

    resetDemoOtpStep(true);
    selectLoginRole("customer");
    syncViewWithSession();
    refreshAllDashboards();

}


function getCollectorNameById(collectorId) {

    if (!collectorId) return "";
    const collectors = getCollectors();
    const match = collectors.find(col => col.id === collectorId);
    return match ? match.name : String(collectorId);

}


function getAssignedCollectorId(record) {

    if (record && record.collectorId) {
        return String(record.collectorId);
    }
    return DEFAULT_COLLECTOR_ID;

}


function isRejectedByCollector(req, collectorId) {

    const targetId = collectorId || getActiveCollectorId();
    return Boolean(req && Array.isArray(req.rejectedBy) && req.rejectedBy.includes(targetId));

}


// Interface-level privacy helper only: browser LocalStorage remains locally inspectable.
function isAddressVisibleToCollector(req, collectorId) {

    if (!req) return false;
    if (req.status !== "accepted" && req.status !== "completed") {
        return false;
    }

    const explicitCollectorId = req.collectorId;
    if (
        explicitCollectorId === null ||
        explicitCollectorId === undefined ||
        String(explicitCollectorId).trim() === ""
    ) {
        return false;
    }

    const targetId = collectorId === undefined ? getActiveCollectorId() : collectorId;
    if (
        targetId === null ||
        targetId === undefined ||
        String(targetId).trim() === ""
    ) {
        return false;
    }

    if (String(explicitCollectorId) !== String(targetId)) {
        return false;
    }

    return !isRejectedByCollector(req, String(targetId));

}


function isExplicitlyAssignedToCollector(record, collectorId) {

    if (!record) return false;

    const explicitCollectorId = record.collectorId;
    if (
        explicitCollectorId === null ||
        explicitCollectorId === undefined ||
        String(explicitCollectorId).trim() === ""
    ) {
        return false;
    }

    const targetId = collectorId === undefined ? getActiveCollectorId() : collectorId;
    if (
        targetId === null ||
        targetId === undefined ||
        String(targetId).trim() === ""
    ) {
        return false;
    }

    return String(explicitCollectorId) === String(targetId);

}


function loadCollectorOnline(collectorId) {

    const targetId = collectorId || getActiveCollectorId();
    if (!targetId) return false;

    const collectors = getCollectors();
    const target = collectors.find(col => col.id === targetId);
    if (target) {
        return Boolean(target.online);
    }
    if (!isDemoModeActive() && targetId === DEFAULT_COLLECTOR_ID) {
        return readLegacyCollectorOnline();
    }
    return false;

}


function saveCollectorOnline(status) {

    const currentId = getActiveCollectorId();
    if (!currentId) return;

    const collectors = getCollectors();
    const nextOnline = Boolean(status);
    let updatedCollector = null;

    const nextCollectors = collectors.map(col => {
        if (col.id !== currentId) return col;
        updatedCollector = { ...col, online: nextOnline };
        return updatedCollector;
    });

    saveCollectors(nextCollectors);
    if (isDemoModeActive()) {
        return;
    }
    if (updatedCollector) {
        writeLegacyCollectorMirror(updatedCollector);
    } else {
        try {
            localStorage.setItem(ONLINE_KEY, String(nextOnline));
        } catch {
            // Ignore storage write errors in restricted contexts
        }
    }

}


function parseCoordinates(latVal, lngVal) {

    const rawLat = String(latVal === null || latVal === undefined ? "" : latVal).trim();
    const rawLng = String(lngVal === null || lngVal === undefined ? "" : lngVal).trim();

    if (!rawLat || !rawLng) return null;

    const lat = Number(rawLat);
    const lng = Number(rawLng);

    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;

    return {
        lat: Math.round(lat * 1e6) / 1e6,
        lng: Math.round(lng * 1e6) / 1e6
    };

}


function getValidCoordinates(record) {

    if (!record) return null;
    return parseCoordinates(record.lat, record.lng);

}


function calculateDistanceKm(lat1, lng1, lat2, lng2) {

    const toRad = deg => (deg * Math.PI) / 180;
    const earthRadiusKm = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return earthRadiusKm * c;

}


function loadCollectorBase(collectorId) {

    const targetId = collectorId || getActiveCollectorId();
    if (!targetId) return null;

    const collectors = getCollectors();
    const target = collectors.find(col => col.id === targetId);
    if (target) {
        return parseCollectorBase(target.base);
    }
    if (!isDemoModeActive() && targetId === DEFAULT_COLLECTOR_ID) {
        return readLegacyCollectorBase();
    }
    return null;

}


function saveCollectorBase(base) {

    const currentId = getActiveCollectorId();
    if (!currentId) return;

    const cleanBase = parseCollectorBase(base);
    const collectors = getCollectors();
    let updatedCollector = null;

    const nextCollectors = collectors.map(col => {
        if (col.id !== currentId) return col;
        updatedCollector = { ...col, base: cleanBase };
        return updatedCollector;
    });

    saveCollectors(nextCollectors);
    if (isDemoModeActive()) {
        return;
    }
    if (updatedCollector) {
        writeLegacyCollectorMirror(updatedCollector);
        return;
    }

    try {
        if (!cleanBase) {
            localStorage.removeItem(BASE_LOCATION_KEY);
            return;
        }
        localStorage.setItem(BASE_LOCATION_KEY, JSON.stringify(cleanBase));
    } catch {
        // Ignore storage write errors in restricted contexts
    }

}


function getDistanceFromCollectorBase(req) {

    const baseCoords = getValidCoordinates(collectorBase);
    const reqCoords = getValidCoordinates(req);
    if (!baseCoords || !reqCoords) return null;

    return calculateDistanceKm(baseCoords.lat, baseCoords.lng, reqCoords.lat, reqCoords.lng);

}


function normalizeArea(value) {

    return String(value || "").trim().replace(/\s+/g, " ").toLowerCase();

}


function isPickupStarted(req) {

    return Boolean(req && req.pickupStarted === true);

}


function getTrips() {

    if (isDemoModeActive()) {
        return getDemoTrips();
    }

    try {
        const raw = localStorage.getItem(TRIPS_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }

}


function saveTrips(trips) {

    if (isDemoModeActive()) {
        saveDemoTrips(trips);
        return;
    }

    try {
        localStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
    } catch {
        // Ignore storage write errors in restricted contexts
    }

}


function formatTripStatusLabel(status) {

    const languageText = getLanguageText();
    const labels = {
        planned: languageText.tripStatusPlanned,
        in_progress: languageText.tripStatusInProgress,
        completed: languageText.tripStatusCompleted
    };

    return labels[status] || languageText.tripStatusPlanned;

}


function syncTripsWithRequests(requests) {

    const trips = getTrips();
    if (trips.length === 0) return [];

    const validTripIds = new Set(trips.map(trip => trip.id));

    requests.forEach(req => {
        if (req.tripId && (!validTripIds.has(req.tripId) || (req.status !== "accepted" && req.status !== "completed"))) {
            req.tripId = null;
            req.tripOrder = null;
            if (req.status === "pending" || req.status === "cancelled" || req.status === "rejected") {
                req.pickupStarted = false;
            }
        }
    });

    const syncedTrips = [];

    trips.forEach(trip => {
        const tripCollectorId = getAssignedCollectorId(trip);
        const stops = requests
            .filter(
                req =>
                    req.tripId === trip.id &&
                    (req.status === "accepted" || req.status === "completed") &&
                    getAssignedCollectorId(req) === tripCollectorId
            )
            .sort((a, b) => {
                const orderDiff = (a.tripOrder || 9999) - (b.tripOrder || 9999);
                if (orderDiff !== 0) return orderDiff;
                return (a.createdAtMs || 0) - (b.createdAtMs || 0);
            });

        if (stops.length === 0) {
            return;
        }

        stops.forEach((stop, index) => {
            stop.tripOrder = index + 1;
        });

        const allCompleted = stops.every(stop => stop.status === "completed");
        const anyStartedOrDone = stops.some(stop => stop.status === "completed" || isPickupStarted(stop));

        let nextStatus = "planned";
        if (allCompleted) {
            nextStatus = "completed";
        } else if (anyStartedOrDone) {
            nextStatus = "in_progress";
        }

        syncedTrips.push({
            id: trip.id,
            collectorId: tripCollectorId,
            tripNumber: trip.tripNumber || null,
            label: trip.label || trip.id,
            status: nextStatus,
            createdAtMs: trip.createdAtMs || Date.now()
        });
    });

    saveTrips(syncedTrips);
    return syncedTrips;

}


function verifyWithinServiceRadius(coordsOrRecord, baseRecord) {

    const activeBase = baseRecord !== undefined ? baseRecord : collectorBase;
    const baseCoords = getValidCoordinates(activeBase);
    if (!baseCoords || !activeBase) {
        return { ok: false, reason: "noCollectorBase", distanceKm: null };
    }

    const customerCoords = getValidCoordinates(coordsOrRecord);
    if (!customerCoords) {
        return { ok: false, reason: "missingCustomerCoords", distanceKm: null };
    }

    const distanceKm = calculateDistanceKm(
        baseCoords.lat,
        baseCoords.lng,
        customerCoords.lat,
        customerCoords.lng
    );

    if (!Number.isFinite(distanceKm) || distanceKm > MAX_RADIUS_KM) {
        return { ok: false, reason: "outOfRadius", distanceKm };
    }

    return { ok: true, reason: null, distanceKm };

}


function isWithinRadius(req) {

    return verifyWithinServiceRadius(req, collectorBase).ok;

}


function isUnweighedRequest(req) {

    if (!req) return false;
    if (req.status === "completed" && isVerifiedCompletedPickup(req)) return false;
    return Boolean(req.weightPendingAtPickup) || getRequestTotalWeight(req) <= 0;

}


function hasActiveUnweighedPickup(requestsInput, collectorId) {

    const targetCollectorId = collectorId || getActiveCollectorId();
    if (!targetCollectorId) return false;

    const requests = Array.isArray(requestsInput) ? requestsInput : getRequests();
    return requests.some(
        req =>
            req &&
            req.status === "accepted" &&
            isExplicitlyAssignedToCollector(req, targetCollectorId) &&
            isUnweighedRequest(req)
    );

}


function evaluateCustomerRequestMatching(coordsOrRecord, reqWeight, requestsInput, existingReq) {

    const customerCoords = getValidCoordinates(coordsOrRecord);
    if (!customerCoords) {
        return { matched: false, reason: "invalidCoords", eligibleCollectors: [] };
    }

    const collectors = getCollectors();
    const withSavedBase = collectors.filter(col => Boolean(loadCollectorBase(col.id)));
    if (withSavedBase.length === 0) {
        return { matched: false, reason: "noSavedCollectorBase", eligibleCollectors: [] };
    }

    const anyOnline = withSavedBase.some(col => loadCollectorOnline(col.id));
    if (!anyOnline) {
        return { matched: false, reason: "noOnlineCollectors", eligibleCollectors: [] };
    }

    const requests = Array.isArray(requestsInput) ? requestsInput : getRequests();
    const weight = roundWeight(reqWeight);
    const reqIsUnweighed = existingReq ? isUnweighedRequest(existingReq) : weight <= 0;

    const eligibleCollectors = collectors.filter(col => {
        if (!loadCollectorOnline(col.id)) return false;
        const base = loadCollectorBase(col.id);
        if (!base) return false;
        if (!verifyWithinServiceRadius(customerCoords, base).ok) return false;
        if (existingReq && isRejectedByCollector(existingReq, col.id)) return false;
        const activeLoad = getAcceptedLoad(requests, col.id);
        if (reqIsUnweighed) {
            return !hasActiveUnweighedPickup(requests, col.id) && activeLoad < MAX_CAPACITY_KG;
        }
        return roundWeight(activeLoad + weight) <= MAX_CAPACITY_KG;
    });

    if (eligibleCollectors.length === 0) {
        return { matched: false, reason: "noEligibleNearbyCollector", eligibleCollectors: [] };
    }

    return { matched: true, reason: "matched", eligibleCollectors };

}


function recheckUnmatchedRequests(requestsInput) {

    const requests = Array.isArray(requestsInput) ? requestsInput : getRequests();
    if (!Array.isArray(requests) || requests.length === 0) return false;

    let changed = false;

    requests.forEach(req => {
        if (!req || req.status !== "unmatched") return;

        const matchResult = evaluateCustomerRequestMatching(
            req,
            getRequestTotalWeight(req),
            requests,
            req
        );

        if (matchResult.matched) {
            req.status = "pending";
            req.matchReason = "matched";
            changed = true;
        } else if (req.matchReason !== matchResult.reason) {
            req.matchReason = matchResult.reason;
            changed = true;
        }
    });

    if (changed) {
        saveRequests(requests);
    }

    return changed;

}


function getRequests() {

    if (isDemoModeActive()) {
        return getDemoRequests();
    }

    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }

}


function saveRequests(requests) {

    if (isDemoModeActive()) {
        saveDemoRequests(requests);
        return;
    }

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
    } catch {
        // Ignore storage write errors in restricted contexts
    }

}


function round2(value) {

    return Math.round((Number(value) || 0) * 100) / 100;

}


function roundWeight(value) {

    return Math.round((Number(value) || 0) * 1e6) / 1e6;

}


function getRequestItems(req) {

    if (!req) return [];

    if (Array.isArray(req.items) && req.items.length > 0) {
        return req.items.map(item => {
            const weight = roundWeight(item.weight);
            const unitPrice = Number(item.unitPrice) || SCRAP_PRICES[item.material] || 0;
            const estimatedPrice = Number.isFinite(Number(item.estimatedPrice))
                ? round2(item.estimatedPrice)
                : round2(weight * unitPrice);

            return {
                material: item.material,
                weight,
                unitPrice,
                estimatedPrice
            };
        });
    }

    if (req.material) {
        const weight = roundWeight(req.weight);
        const unitPrice = SCRAP_PRICES[req.material] || 0;
        const estimatedPrice = Number.isFinite(Number(req.estimatedPrice))
            ? round2(req.estimatedPrice)
            : round2(weight * unitPrice);

        return [{
            material: req.material,
            weight,
            unitPrice,
            estimatedPrice
        }];
    }

    return [];

}


function getRequestTotalWeight(req) {

    if (req && Number.isFinite(Number(req.totalWeight)) && Number(req.totalWeight) > 0) {
        return roundWeight(req.totalWeight);
    }

    const items = getRequestItems(req);
    return roundWeight(items.reduce((sum, item) => sum + item.weight, 0));

}


function getRequestTotalPrice(req) {

    if (req && Number.isFinite(Number(req.totalEstimatedPrice))) {
        return round2(req.totalEstimatedPrice);
    }

    if (req && Number.isFinite(Number(req.estimatedPrice))) {
        return round2(req.estimatedPrice);
    }

    const items = getRequestItems(req);
    return round2(items.reduce((sum, item) => sum + item.estimatedPrice, 0));

}


function isVerifiedCompletedPickup(req) {

    if (!req || req.status !== "completed") return false;
    const hasVerifiedAmount =
        req.finalAmount !== null &&
        req.finalAmount !== undefined &&
        Number.isFinite(Number(req.finalAmount)) &&
        Number(req.finalAmount) >= 0;
    const hasVerifiedWeight =
        (req.actualTotalWeight !== null &&
            req.actualTotalWeight !== undefined &&
            Number.isFinite(Number(req.actualTotalWeight)) &&
            Number(req.actualTotalWeight) > 0) ||
        (Array.isArray(req.actualItems) && req.actualItems.length > 0);

    return hasVerifiedAmount && hasVerifiedWeight;

}


function getRequestActualItems(req) {

    if (!req || !Array.isArray(req.actualItems) || req.actualItems.length === 0) {
        return [];
    }

    return req.actualItems.map(item => {
        const actualWeight = roundWeight(item.actualWeight);
        const unitPrice = Number(item.unitPrice) || SCRAP_PRICES[item.material] || 0;
        const finalPrice = Number.isFinite(Number(item.finalPrice))
            ? round2(item.finalPrice)
            : round2(actualWeight * unitPrice);

        return {
            material: item.material,
            estimatedWeight: roundWeight(item.estimatedWeight),
            actualWeight,
            unitPrice,
            finalPrice
        };
    });

}


function getRequestActualWeight(req) {

    if (!isVerifiedCompletedPickup(req)) {
        return 0;
    }

    if (Number.isFinite(Number(req.actualTotalWeight)) && Number(req.actualTotalWeight) > 0) {
        return roundWeight(req.actualTotalWeight);
    }

    const actualItems = getRequestActualItems(req);
    return roundWeight(actualItems.reduce((sum, item) => sum + item.actualWeight, 0));

}


function getRequestFinalAmount(req) {

    if (!isVerifiedCompletedPickup(req)) {
        return 0;
    }

    return round2(req.finalAmount);

}


function getRequestPaymentStatus(req) {

    if (!isVerifiedCompletedPickup(req)) {
        return "unverified";
    }

    return req.paymentStatus === "paid" ? "paid" : "pending";

}


function getRequestCompletedAtMs(req) {

    if (!req) return 0;
    const completedMs = Number(req.completedAtMs);
    if (Number.isFinite(completedMs) && completedMs > 0) {
        return completedMs;
    }
    const createdMs = Number(req.createdAtMs);
    return Number.isFinite(createdMs) && createdMs > 0 ? createdMs : 0;

}


function isSameLocalDay(timestampMs, referenceDate) {

    const ts = Number(timestampMs);
    if (!Number.isFinite(ts) || ts <= 0) return false;

    const d = new Date(ts);
    const ref = referenceDate || new Date();
    return (
        d.getFullYear() === ref.getFullYear() &&
        d.getMonth() === ref.getMonth() &&
        d.getDate() === ref.getDate()
    );

}


function calculateCollectorEarningsStats(requests, collectorId) {

    const targetCollectorId = collectorId || getActiveCollectorId();
    const now = new Date();
    let totalEarnings = 0;
    let paidAmount = 0;
    let pendingAmount = 0;
    let todaysEarnings = 0;
    let totalScrapCollected = 0;
    let totalCompletedCount = 0;
    let verifiedCount = 0;
    let unverifiedCount = 0;

    (Array.isArray(requests) ? requests : []).forEach(req => {
        if (!req || req.status !== "completed" || !isExplicitlyAssignedToCollector(req, targetCollectorId)) return;
        totalCompletedCount += 1;

        if (!isVerifiedCompletedPickup(req)) {
            unverifiedCount += 1;
            return;
        }

        verifiedCount += 1;
        const finalAmount = getRequestFinalAmount(req);
        const actualWeight = getRequestActualWeight(req);
        const paymentStatus = getRequestPaymentStatus(req);

        totalEarnings = round2(totalEarnings + finalAmount);
        totalScrapCollected = roundWeight(totalScrapCollected + actualWeight);

        if (paymentStatus === "paid") {
            paidAmount = round2(paidAmount + finalAmount);
        } else {
            pendingAmount = round2(pendingAmount + finalAmount);
        }

        if (isSameLocalDay(getRequestCompletedAtMs(req), now)) {
            todaysEarnings = round2(todaysEarnings + finalAmount);
        }
    });

    return {
        totalEarnings,
        paidAmount,
        pendingAmount,
        todaysEarnings,
        totalScrapCollected,
        totalCompletedCount,
        verifiedCount,
        unverifiedCount
    };

}


function getRequestSignature(items, location, landmark, lat, lng) {

    const itemKey = items
        .slice()
        .sort((a, b) => a.material.localeCompare(b.material))
        .map(item => `${item.material}:${roundWeight(item.weight)}`)
        .join("|");

    const coords = parseCoordinates(lat, lng);
    const coordKey = coords ? `${coords.lat},${coords.lng}` : "";

    return `${itemKey}@@${normalizeArea(location)}@@${normalizeArea(landmark)}@@${coordKey}`;

}


function getAcceptedLoad(requests, collectorId) {

    const targetCollectorId = collectorId || getActiveCollectorId();
    const total = (Array.isArray(requests) ? requests : []).reduce((sum, req) => {
        if (req && req.status === "accepted" && getAssignedCollectorId(req) === targetCollectorId) {
            return sum + getRequestTotalWeight(req);
        }
        return sum;
    }, 0);

    return roundWeight(total);

}


function escapeHtml(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

}


function formatStatusLabel(status) {

    const languageText = getLanguageText();
    const labels = {
        unmatched: languageText.statusUnmatched,
        pending: languageText.statusPending,
        accepted: languageText.statusAccepted,
        rejected: languageText.statusRejected,
        completed: languageText.statusCompleted,
        cancelled: languageText.statusCancelled
    };

    return labels[status] || languageText.statusPending;

}


function renderCollectorFeedback(languageText) {

    const feedback = document.getElementById("collector-feedback");
    if (!feedback || !feedback.dataset.state) return;

    const template = languageText[feedback.dataset.state];
    if (!template) return;

    let params = {};
    if (feedback.dataset.params) {
        try {
            params = JSON.parse(feedback.dataset.params);
        } catch {
            params = {};
        }
    }

    if (params.tripNumber) {
        params.tripLabel = `${languageText.tripPrefix} #${params.tripNumber}`;
    }
    params.kgUnit = languageText.kgUnit;
    params.stopsUnit = languageText.stopsUnit;

    feedback.textContent = formatTemplate(template, params);

}


function setCollectorFeedbackState(stateKey, params, isError) {

    const feedback = document.getElementById("collector-feedback");
    if (!feedback) return;

    feedback.style.color = isError ? "#B23A32" : "#176B3A";
    feedback.dataset.state = stateKey;
    if (params) {
        feedback.dataset.params = JSON.stringify(params);
    } else {
        delete feedback.dataset.params;
    }

    renderCollectorFeedback(getLanguageText());

}


function setCollectorFeedback(text, isError) {

    const feedback = document.getElementById("collector-feedback");
    if (!feedback) return;

    delete feedback.dataset.state;
    delete feedback.dataset.params;
    feedback.style.color = isError ? "#B23A32" : "#176B3A";
    feedback.textContent = text;

}


function syncAvailabilityButton() {

    const button = document.getElementById("availability-btn");
    const liveDot = document.getElementById("collector-live-dot");
    const statusHero = document.querySelector(".collector-status-hero");
    const statusPill = document.getElementById("collector-live-status-pill");
    const languageText = getLanguageText();

    if (button) {
        if (collectorOnline) {
            button.textContent = languageText.goOffline;
            button.style.background = "#B23A32";
        } else {
            button.textContent = languageText.goOnline;
            button.style.background = "#20894A";
        }
    }

    if (liveDot) {
        liveDot.classList.toggle("online", Boolean(collectorOnline));
        liveDot.classList.toggle("offline", !collectorOnline);
    }

    if (statusHero) {
        statusHero.classList.toggle("is-online", Boolean(collectorOnline));
    }

    if (statusPill) {
        statusPill.classList.toggle("online", Boolean(collectorOnline));
        statusPill.classList.toggle("offline", !collectorOnline);
        statusPill.textContent = collectorOnline
            ? (languageText.collectorStatusOnlineBadge || "ONLINE • Accepting Nearby Pickups")
            : (languageText.collectorStatusOfflineBadge || "OFFLINE • Not Visible to Customers");
    }

}


function syncCollectorSectionUi() {

    const validSections = ["home", "live", "history"];
    if (!validSections.includes(collectorActiveSection)) {
        collectorActiveSection = "home";
    }

    const sectionMap = {
        home: document.getElementById("collector-view-home"),
        live: document.getElementById("collector-view-live"),
        history: document.getElementById("collector-view-history")
    };
    const tabMap = {
        home: document.getElementById("collector-tab-home"),
        live: document.getElementById("collector-tab-live"),
        history: document.getElementById("collector-tab-history")
    };

    validSections.forEach(section => {
        const isActive = collectorActiveSection === section;
        const panelEl = sectionMap[section];
        const tabEl = tabMap[section];
        if (panelEl) {
            panelEl.style.display = isActive ? "block" : "none";
        }
        if (tabEl) {
            tabEl.classList.toggle("active", isActive);
            tabEl.setAttribute("aria-selected", isActive ? "true" : "false");
        }
    });

}


function switchCollectorSection(section) {

    const session = requireCollectorSession();
    if (!session) return;

    collectorActiveSection = ["home", "live", "history"].includes(section) ? section : "home";
    syncCollectorSectionUi();

    if (collectorActiveSection === "live") {
        applyCollectorLiveSubViewUi();
    }

}


function applyCollectorLiveSubViewUi() {

    const validViews = ["all", "nearby", "trips"];
    if (!validViews.includes(collectorLiveSubView)) {
        collectorLiveSubView = "all";
    }

    const pillMap = {
        all: document.getElementById("live-filter-all"),
        nearby: document.getElementById("live-filter-nearby"),
        trips: document.getElementById("live-filter-trips")
    };

    validViews.forEach(view => {
        const pillEl = pillMap[view];
        if (pillEl) {
            pillEl.classList.toggle("active", collectorLiveSubView === view);
        }
    });

    const nearbySection = document.getElementById("collector-nearby-section");
    const tripsSection = document.getElementById("collector-trips-section");

    if (nearbySection) {
        nearbySection.style.display = collectorLiveSubView === "trips" ? "none" : "block";
    }
    if (tripsSection) {
        tripsSection.style.display = collectorLiveSubView === "nearby" ? "none" : "block";
    }

}


function setCollectorLiveSubView(view) {

    const session = requireCollectorSession();
    if (!session) return;

    collectorLiveSubView = ["all", "nearby", "trips"].includes(view) ? view : "all";
    applyCollectorLiveSubViewUi();

}


function getEligibleIncomingPopupRequest(requestsInput, collectorId) {

    if (!collectorOnline) return null;

    const currentCollectorId = collectorId || getActiveCollectorId();
    if (!currentCollectorId) return null;

    const activeBase = collectorBase || loadCollectorBase(currentCollectorId);
    if (!getValidCoordinates(activeBase)) return null;

    const requests = Array.isArray(requestsInput) ? requestsInput : getRequests();
    const currentLoad = getAcceptedLoad(requests, currentCollectorId);
    const hasUnweighedActive = hasActiveUnweighedPickup(requests, currentCollectorId);

    const eligible = requests
        .filter(req => {
            if (!req || req.status !== "pending" || req.collectorId) return false;
            if (handledIncomingPopupIds.has(req.id)) return false;
            if (isRejectedByCollector(req, currentCollectorId)) return false;
            const radiusCheck = verifyWithinServiceRadius(req, activeBase);
            if (!radiusCheck.ok) return false;
            if (isUnweighedRequest(req)) {
                return !hasUnweighedActive && currentLoad < MAX_CAPACITY_KG;
            }
            const reqWeight = getRequestTotalWeight(req);
            return roundWeight(currentLoad + reqWeight) <= MAX_CAPACITY_KG;
        })
        .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));

    return eligible[0] || null;

}


function syncIncomingRequestPopup(requestsInput, collectorId) {

    const popupEl = document.getElementById("incoming-request-popup");
    if (!popupEl) return;

    const authSession = readTabAuthSession();
    if (!authSession || authSession.role !== "collector" || !authSession.collectorId) {
        popupEl.style.display = "none";
        popupEl.innerHTML = "";
        return;
    }

    const req = getEligibleIncomingPopupRequest(requestsInput, collectorId || authSession.collectorId);
    if (!req) {
        popupEl.style.display = "none";
        popupEl.innerHTML = "";
        return;
    }

    const languageText = getLanguageText();
    const safeId = escapeHtml(req.id);
    const items = getRequestItems(req);
    const totalWeight = getRequestTotalWeight(req);
    const totalPrice = getRequestTotalPrice(req);
    const radiusCheck = verifyWithinServiceRadius(req, collectorBase);
    const distanceText = radiusCheck && Number.isFinite(radiusCheck.distanceKm)
        ? `${radiusCheck.distanceKm.toFixed(2)} ${languageText.kmAwayLabel}`
        : "";
    const materialLabel = items.length === 1
        ? getMaterialDisplayName(items[0].material, languageText)
        : languageText.mixedScrapLabel;
    const titleText = totalWeight > 0
        ? `${materialLabel} (${totalWeight} ${languageText.kgUnit})`
        : `${materialLabel} (${languageText.weightPendingPickupLabel || "Weight pending – measured at pickup"})`;
    const priceSnippet = totalWeight > 0 && totalPrice > 0
        ? ` • ${escapeHtml(languageText.estPrefix)} ₹${escapeHtml(totalPrice)}`
        : "";

    const sampleBadgeHtml = req.isDemoSample
        ? `<span class="demo-sample-badge">${escapeHtml(languageText.demoSampleBadge || "SAMPLE")}</span>`
        : "";

    popupEl.innerHTML = `
        <div class="incoming-popup-top">
            <div class="incoming-popup-title-row">
                <span class="incoming-popup-tag">${escapeHtml(languageText.incomingPopupTag || "NEW NEARBY REQUEST")}</span>
                ${sampleBadgeHtml}
            </div>
            ${distanceText ? `<span class="distance-badge">${escapeHtml(distanceText)}</span>` : ""}
        </div>
        <div class="incoming-popup-body">
            <h3>${escapeHtml(titleText)}</h3>
            <p class="incoming-popup-meta">🔒 ${escapeHtml(languageText.addressHiddenPlaceholder)}${priceSnippet}</p>
        </div>
        <div class="incoming-popup-actions">
            <button type="button" class="action-btn accept-btn" onclick="acceptRequest('${safeId}')">${escapeHtml(languageText.acceptBtn)}</button>
            <button type="button" class="action-btn reject-btn" onclick="rejectRequest('${safeId}')">${escapeHtml(languageText.rejectBtn)}</button>
            <button type="button" class="action-btn clear-pool-btn" onclick="goToLiveFromPopup('${safeId}')">${escapeHtml(languageText.incomingPopupViewBtn || "View in Go Online")}</button>
            <button type="button" class="action-btn clear-pool-btn" onclick="dismissIncomingRequestPopup('${safeId}')">${escapeHtml(languageText.incomingPopupDismissBtn || "Dismiss")}</button>
        </div>
    `;
    popupEl.style.display = "block";

}


function dismissIncomingRequestPopup(id) {

    const session = requireCollectorSession();
    if (!session) return;

    if (id) {
        handledIncomingPopupIds.add(id);
    }
    syncIncomingRequestPopup();

}


function goToLiveFromPopup(id) {

    const session = requireCollectorSession();
    if (!session) return;

    collectorLiveSubView = "nearby";
    switchCollectorSection("live");

}


function createMaterialRowHtml(languageText) {

    return `
        <div class="material-row">
            <select class="material-select" aria-label="${escapeHtml(languageText.materialSelectAria)}" data-i18n-aria-label="materialSelectAria">
                <option value="" data-i18n="chooseMaterial">${escapeHtml(languageText.chooseMaterial)}</option>
                <option value="Paper" data-i18n="paper">${escapeHtml(languageText.paper)}</option>
                <option value="Cardboard" data-i18n="cardboard">${escapeHtml(languageText.cardboard)}</option>
                <option value="Plastic" data-i18n="plastic">${escapeHtml(languageText.plastic)}</option>
                <option value="Iron" data-i18n="iron">${escapeHtml(languageText.iron)}</option>
                <option value="Metal" data-i18n="otherMetal">${escapeHtml(languageText.otherMetal)}</option>
            </select>
            <span class="row-estimate">—</span>
            <button type="button" class="remove-row-btn" onclick="removeMaterialRow(this)" title="${escapeHtml(languageText.removeMaterialTitle)}" data-i18n-title="removeMaterialTitle">✕</button>
        </div>
    `;

}


function syncMaterialRowButtons() {

    const rows = document.querySelectorAll("#material-rows .material-row");
    const disableRemove = rows.length <= 1;

    rows.forEach(row => {
        const btn = row.querySelector(".remove-row-btn");
        if (btn) btn.disabled = disableRemove;
    });

}


function addMaterialRow() {

    if (!requireCustomerSession()) return;

    const container = document.getElementById("material-rows");
    if (!container) return;

    const languageText = getLanguageText();
    container.insertAdjacentHTML("beforeend", createMaterialRowHtml(languageText));
    syncMaterialRowButtons();
    updatePayoutPreview();

}


function removeMaterialRow(button) {

    if (!requireCustomerSession()) return;

    const container = document.getElementById("material-rows");
    if (!container) return;

    const rows = container.querySelectorAll(".material-row");
    if (rows.length <= 1) return;

    const row = button.closest(".material-row");
    if (row) row.remove();

    syncMaterialRowButtons();
    updatePayoutPreview();

}


function resetMaterialRows() {

    const container = document.getElementById("material-rows");
    if (!container) return;

    const languageText = getLanguageText();
    container.innerHTML = createMaterialRowHtml(languageText);
    syncMaterialRowButtons();
    updatePayoutPreview();

}


function collectRowEntries() {

    const rows = Array.from(document.querySelectorAll("#material-rows .material-row"));
    const mergedMap = new Map();
    const languageText = getLanguageText();
    let hasIncompleteRow = rows.length === 0;

    rows.forEach(row => {
        const select = row.querySelector(".material-select");
        const estimateBadge = row.querySelector(".row-estimate");

        const material = select ? select.value : "";
        const unitPrice = SCRAP_PRICES[material];

        if (!material || !unitPrice) {
            hasIncompleteRow = true;
            if (estimateBadge) estimateBadge.textContent = "—";
            return;
        }

        if (estimateBadge) {
            estimateBadge.textContent = `₹${unitPrice}/${languageText.kgUnit}`;
        }

        if (!mergedMap.has(material)) {
            mergedMap.set(material, {
                material,
                weight: 0,
                unitPrice,
                estimatedPrice: 0
            });
        }
    });

    const mergedItems = Array.from(mergedMap.values());

    return {
        hasIncompleteRow,
        mergedItems,
        totalWeight: 0,
        totalEstimatedPrice: 0
    };

}


function updatePayoutPreview() {

    const amountEl = document.getElementById("payout-amount");
    const breakdownEl = document.getElementById("payout-breakdown");
    const capacityNoteEl = document.getElementById("payout-capacity-note");

    if (!amountEl || !breakdownEl) return;

    const languageText = getLanguageText();
    const { mergedItems } = collectRowEntries();

    amountEl.textContent = languageText.weighedAtPickupBadge || "Weighed at Pickup";

    if (mergedItems.length === 0) {
        breakdownEl.textContent = languageText.weighingNoticePrompt;
        if (capacityNoteEl) capacityNoteEl.textContent = "";
        return;
    }

    const itemSummaries = mergedItems.map(
        item => `${getMaterialDisplayName(item.material, languageText)} (₹${item.unitPrice}/${languageText.kgUnit})`
    );
    breakdownEl.textContent = `${itemSummaries.join(" • ")} — ${languageText.weightPendingPickupLabel}`;

    if (capacityNoteEl) {
        capacityNoteEl.textContent = "";
    }

}


function syncCustomerAddressFieldsLock() {

    const hasCoords = Boolean(getValidCoordinates(pendingCustomerCoords));
    const locationInput = document.getElementById("location");
    const landmarkInput = document.getElementById("landmark");
    const confirmCheckbox = document.getElementById("customer-address-confirm");
    const lockNote = document.getElementById("customer-address-lock-note");
    const languageText = getLanguageText();

    if (locationInput) locationInput.disabled = !hasCoords;
    if (landmarkInput) landmarkInput.disabled = !hasCoords;
    if (confirmCheckbox) confirmCheckbox.disabled = !hasCoords;

    if (lockNote) {
        lockNote.classList.toggle("unlocked", hasCoords);
        lockNote.textContent = hasCoords
            ? (languageText.addressUnlockedHint || "GPS location captured — you can now enter your pickup address and landmark.")
            : (languageText.addressLockedHint || "Capture your current GPS location above first to unlock address and landmark fields.");
    }

}


function getCustomerStatusHint(req, languageText, options) {

    const opts = options || {};

    if (req.status === "unmatched") {
        if (req.matchReason === "noSavedCollectorBase") {
            return languageText.statusHintUnmatchedNoBase;
        }
        if (req.matchReason === "noOnlineCollectors") {
            return languageText.statusHintUnmatchedNoOnline;
        }
        return languageText.statusHintUnmatchedNoEligible;
    }

    if (req.status === "pending" && opts.allEligibleDeclined) {
        return languageText.statusHintPendingAllDeclined;
    }

    if (req.status === "accepted") {
        const collectorName = !req.tripId && req.collectorId ? getCollectorNameById(req.collectorId) : "";
        const collectorTag = collectorName ? `${languageText.assignedCollectorLabel}: ${collectorName}` : "";
        if (isPickupStarted(req)) {
            return collectorTag
                ? `${languageText.statusHintAccepted} (${collectorTag} • ${languageText.pickupStartedLabel})`
                : `${languageText.statusHintAccepted} (${languageText.pickupStartedLabel})`;
        }
        return collectorTag
            ? `${languageText.statusHintAccepted} (${collectorTag}). ${languageText.cancelAcceptedHint}`
            : `${languageText.statusHintAccepted} ${languageText.cancelAcceptedHint}`;
    }

    const hints = {
        pending: languageText.statusHintPending,
        completed: languageText.statusHintCompleted,
        rejected: languageText.statusHintRejected,
        cancelled: languageText.statusHintCancelled
    };

    return hints[req.status] || "";

}


function formatRequestMessageText(state, totalWeight, estimatedPrice, distanceKm, languageText) {

    const vars = {
        totalWeight: totalWeight || "0",
        est: estimatedPrice || "0",
        estPrefix: languageText.estPrefix,
        kgUnit: languageText.kgUnit,
        maxRadius: MAX_RADIUS_KM,
        kmUnit: languageText.kmUnit,
        distance: distanceKm || ""
    };

    const hasWeight = Number(totalWeight) > 0;
    const hasPrice = Number(estimatedPrice) > 0;

    if (state === "success") {
        return hasWeight && hasPrice
            ? `${languageText.success} (${totalWeight} ${languageText.kgUnit} • ${languageText.estPrefix} ₹${estimatedPrice} — ${languageText.estimateSubjectNote})`
            : (languageText.successUnweighed || languageText.success);
    }
    if (state === "unmatchedNoBase") {
        return formatTemplate(
            hasWeight ? languageText.unmatchedSavedNoBase : languageText.unmatchedSavedNoBaseUnweighed,
            vars
        );
    }
    if (state === "unmatchedNoOnline") {
        return formatTemplate(
            hasWeight ? languageText.unmatchedSavedNoOnline : languageText.unmatchedSavedNoOnlineUnweighed,
            vars
        );
    }
    if (state === "unmatchedNoEligible") {
        return formatTemplate(
            hasWeight ? languageText.unmatchedSavedNoEligible : languageText.unmatchedSavedNoEligibleUnweighed,
            vars
        );
    }
    if (state === "error") {
        return languageText.error;
    }
    if (state === "invalidCoords") {
        return languageText.invalidCoordsError;
    }
    if (state === "addressConfirmRequired") {
        return languageText.addressConfirmRequiredError;
    }
    if (state === "noCollectorBase") {
        return languageText.serviceBaseUnavailableError;
    }
    if (state === "outOfRadius") {
        return formatTemplate(languageText.outOfRadiusError, vars);
    }
    if (state === "duplicate") {
        return languageText.duplicateError;
    }
    if (state === "cancelled") {
        return languageText.cancelSuccess;
    }
    if (state === "cutoff") {
        return languageText.cutoffBlockedMsg;
    }
    if (state === "ownershipError") {
        return languageText.authOwnershipError;
    }
    if (state === "roleGuardError") {
        return languageText.authRoleGuardError;
    }

    return "";

}


function syncGpsOrBaseStatusLanguage(el, languageText) {

    if (!el || !el.dataset.state) return;

    const map = {
        locating: languageText.gpsLocating,
        captured: languageText.gpsSuccess,
        denied: languageText.gpsDenied,
        unavailable: languageText.gpsUnavailable,
        unsupported: languageText.gpsUnsupported,
        saved: languageText.baseSavedMessage,
        invalid: languageText.baseInvalidMessage,
        invalidGps: languageText.baseGpsRequiredMessage
    };

    if (map[el.dataset.state]) {
        el.textContent = map[el.dataset.state];
    }

}


function changeLanguage() {

    const languageSelect = document.getElementById("language");
    const selectValue = languageSelect ? languageSelect.value : "";
    const selectedLanguage = (selectValue && Object.prototype.hasOwnProperty.call(translations, selectValue))
        ? selectValue
        : (getSavedLanguagePreference() || DEFAULT_LANGUAGE);

    if (languageSelect && languageSelect.value !== selectedLanguage) {
        languageSelect.value = selectedLanguage;
    }

    const languageText = getLanguageText();

    document.documentElement.lang = selectedLanguage;
    if (languageText.pageTitle) {
        document.title = languageText.pageTitle;
    }

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (languageText[key]) {
            element.textContent = languageText[key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.getAttribute("data-i18n-placeholder");
        if (languageText[key]) {
            element.placeholder = languageText[key];
        }
    });

    document.querySelectorAll("[data-i18n-title]").forEach(element => {
        const key = element.getAttribute("data-i18n-title");
        if (languageText[key]) {
            element.title = languageText[key];
        }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
        const key = element.getAttribute("data-i18n-aria-label");
        if (languageText[key]) {
            element.setAttribute("aria-label", languageText[key]);
        }
    });

    const requestMessage = document.getElementById("request-message");
    if (requestMessage && requestMessage.dataset.state) {
        const formatted = formatRequestMessageText(
            requestMessage.dataset.state,
            requestMessage.dataset.lastTotalWeight,
            requestMessage.dataset.lastEstimatedPrice,
            requestMessage.dataset.distanceKm,
            languageText
        );
        if (formatted) {
            requestMessage.textContent = formatted;
        }
    }

    syncGpsOrBaseStatusLanguage(document.getElementById("customer-gps-status"), languageText);
    syncGpsOrBaseStatusLanguage(document.getElementById("collector-base-status"), languageText);
    renderCollectorFeedback(languageText);
    syncAuthLanguage();

    updatePayoutPreview();
    syncCustomerAddressFieldsLock();
    refreshAllDashboards();
    syncCompleteModalLabels();

}


// =====================================
// DASHBOARD NAVIGATION
// =====================================

function showRole(role) {

    const authSession = readTabAuthSession();
    if (!authSession || authSession.role !== role) {
        syncViewWithSession();
        return;
    }

    syncViewWithSession();
    refreshAllDashboards();

}


function goHome() {

    const authSession = readTabAuthSession();
    if (authSession) {
        syncViewWithSession();
        return;
    }

    syncViewWithSession();

}


// =====================================
// CUSTOMER PICKUP REQUEST
// =====================================

function captureBrowserGps(statusElId, onCapture) {

    const statusEl = document.getElementById(statusElId);
    const languageText = getLanguageText();

    if (!navigator.geolocation) {
        onCapture(null);
        if (statusEl) {
            statusEl.style.color = "#B23A32";
            statusEl.dataset.state = "unsupported";
            statusEl.textContent = languageText.gpsUnsupported;
        }
        return;
    }

    if (statusEl) {
        statusEl.style.color = "#477B55";
        statusEl.dataset.state = "locating";
        statusEl.textContent = languageText.gpsLocating;
    }

    navigator.geolocation.getCurrentPosition(
        position => {
            const coords = parseCoordinates(
                position.coords.latitude.toFixed(6),
                position.coords.longitude.toFixed(6)
            );
            onCapture(coords);
            if (!coords) {
                if (statusEl) {
                    statusEl.style.color = "#B23A32";
                    statusEl.dataset.state = "unavailable";
                    statusEl.textContent = languageText.gpsUnavailable;
                }
                return;
            }
            if (statusEl) {
                statusEl.style.color = "#176B3A";
                statusEl.dataset.state = "captured";
                statusEl.textContent = languageText.gpsSuccess;
            }
        },
        error => {
            onCapture(null);
            if (!statusEl) return;
            statusEl.style.color = "#B23A32";
            if (error && error.code === 1) {
                statusEl.dataset.state = "denied";
                statusEl.textContent = languageText.gpsDenied;
            } else {
                statusEl.dataset.state = "unavailable";
                statusEl.textContent = languageText.gpsUnavailable;
            }
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );

}


function captureCustomerGps() {

    if (!requireCustomerSession()) return;

    const retryBtn = document.getElementById("customer-gps-retry-btn");
    if (retryBtn) retryBtn.style.display = "none";

    captureBrowserGps("customer-gps-status", coords => {
        pendingCustomerCoords = coords;
        syncCustomerAddressFieldsLock();
        if (retryBtn) {
            retryBtn.style.display = coords ? "none" : "inline-flex";
        }
        if (coords) {
            const locationInput = document.getElementById("location");
            if (locationInput && !locationInput.value.trim()) {
                locationInput.focus();
            }
        }
    });

}


function captureCollectorGps() {

    if (!requireCollectorSession()) return;

    captureBrowserGps("collector-base-status", coords => {
        pendingCollectorCoords = coords;
    });

}


function submitRequest() {

    const session = requireCustomerSession();
    if (!session) return;

    if (isSubmittingRequest) return;

    const locationInput = document.getElementById("location");
    const landmarkInput = document.getElementById("landmark");
    const gpsStatusEl = document.getElementById("customer-gps-status");
    const addressConfirmCheckbox = document.getElementById("customer-address-confirm");
    const submitBtn = document.getElementById("submit-request-btn");
    const message = document.getElementById("request-message");

    const location = locationInput.value.trim();
    const landmark = landmarkInput.value.trim();
    const coords = getValidCoordinates(pendingCustomerCoords);

    const languageText = getLanguageText();
    const { hasIncompleteRow, mergedItems, totalWeight, totalEstimatedPrice } = collectRowEntries();

    if (hasIncompleteRow || mergedItems.length === 0) {

        message.style.color = "#B23A32";
        message.dataset.state = "error";
        delete message.dataset.lastEstimatedPrice;
        delete message.dataset.lastTotalWeight;
        delete message.dataset.distanceKm;
        message.textContent = languageText.error;

        return;
    }

    if (!coords) {

        message.style.color = "#B23A32";
        message.dataset.state = "invalidCoords";
        delete message.dataset.lastEstimatedPrice;
        delete message.dataset.lastTotalWeight;
        delete message.dataset.distanceKm;
        message.textContent = languageText.invalidCoordsError;

        return;
    }

    if (!location || !landmark) {

        message.style.color = "#B23A32";
        message.dataset.state = "error";
        delete message.dataset.lastEstimatedPrice;
        delete message.dataset.lastTotalWeight;
        delete message.dataset.distanceKm;
        message.textContent = languageText.error;

        return;
    }

    if (!addressConfirmCheckbox || !addressConfirmCheckbox.checked) {

        message.style.color = "#B23A32";
        message.dataset.state = "addressConfirmRequired";
        delete message.dataset.lastEstimatedPrice;
        delete message.dataset.lastTotalWeight;
        delete message.dataset.distanceKm;
        message.textContent = languageText.addressConfirmRequiredError;

        return;
    }

    const existingRequests = getRequests();
    const newSignature = getRequestSignature(mergedItems, location, landmark, coords.lat, coords.lng);

    const isDuplicateActive = existingRequests.some(req =>
        (req.status === "pending" || req.status === "unmatched") &&
        normalizePhoneNumber(req.customerPhone) === session.phone &&
        getRequestSignature(
            getRequestItems(req),
            req.location || "",
            req.landmark || "",
            req.lat,
            req.lng
        ) === newSignature
    );

    if (isDuplicateActive) {

        message.style.color = "#B23A32";
        message.dataset.state = "duplicate";
        delete message.dataset.lastEstimatedPrice;
        delete message.dataset.lastTotalWeight;
        delete message.dataset.distanceKm;
        message.textContent = languageText.duplicateError;

        return;
    }

    isSubmittingRequest = true;
    if (submitBtn) submitBtn.disabled = true;

    const matchResult = evaluateCustomerRequestMatching(coords, totalWeight, existingRequests, null);

    const newRequest = {
        id: "req_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        customerPhone: session.phone,
        items: mergedItems,
        weightPendingAtPickup: true,
        totalWeight: 0,
        totalEstimatedPrice: 0,
        location,
        landmark,
        lat: coords.lat,
        lng: coords.lng,
        addressConfirmedByCustomer: true,
        status: matchResult.matched ? "pending" : "unmatched",
        matchReason: matchResult.reason,
        pickupStarted: false,
        tripId: null,
        tripOrder: null,
        createdAtMs: Date.now(),
        createdAtLabel: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    existingRequests.push(newRequest);
    saveRequests(existingRequests);

    resetMaterialRows();
    locationInput.value = "";
    landmarkInput.value = "";
    pendingCustomerCoords = null;
    if (addressConfirmCheckbox) {
        addressConfirmCheckbox.checked = false;
    }
    if (gpsStatusEl) {
        gpsStatusEl.textContent = "";
        delete gpsStatusEl.dataset.state;
    }
    const retryBtn = document.getElementById("customer-gps-retry-btn");
    if (retryBtn) {
        retryBtn.style.display = "none";
    }
    syncCustomerAddressFieldsLock();

    const unmatchedStateMap = {
        noSavedCollectorBase: "unmatchedNoBase",
        noOnlineCollectors: "unmatchedNoOnline",
        noEligibleNearbyCollector: "unmatchedNoEligible"
    };
    const nextState = matchResult.matched
        ? "success"
        : (unmatchedStateMap[matchResult.reason] || "unmatchedNoEligible");

    message.style.color = matchResult.matched ? "#176B3A" : "#8A5A00";
    message.dataset.state = nextState;
    message.dataset.lastEstimatedPrice = String(totalEstimatedPrice);
    message.dataset.lastTotalWeight = String(totalWeight);
    delete message.dataset.distanceKm;
    message.textContent = formatRequestMessageText(nextState, totalWeight, totalEstimatedPrice, "", languageText);

    refreshAllDashboards();

    setTimeout(() => {
        isSubmittingRequest = false;
        if (submitBtn) submitBtn.disabled = false;
    }, 800);

}


// =====================================
// COLLECTOR SERVICE-BASE & POOLING HELPERS
// =====================================

function syncCollectorBaseUi() {

    const baseDisplay = document.getElementById("collector-base-display");
    const savedView = document.getElementById("collector-base-saved-view");
    const savedSummary = document.getElementById("collector-base-summary");
    const baseForm = document.getElementById("collector-base-form");
    const cancelBtn = document.getElementById("cancel-base-edit-btn");
    const liveBaseChip = document.getElementById("collector-live-base-chip");
    const languageText = getLanguageText();

    const validBase = getValidCoordinates(collectorBase) ? collectorBase : null;
    const baseLabelText = validBase ? getCollectorBaseDisplayLabel(validBase, languageText) : "";

    if (baseDisplay) {
        baseDisplay.textContent = validBase ? baseLabelText : languageText.baseNotSetShort;
    }

    if (liveBaseChip) {
        liveBaseChip.textContent = validBase
            ? `📍 ${baseLabelText}`
            : `📍 ${languageText.baseNotSetShort}`;
    }

    if (validBase && !isEditingCollectorBase) {
        if (savedView) savedView.style.display = "flex";
        if (savedSummary) {
            savedSummary.textContent = `📍 ${baseLabelText}`;
        }
        if (baseForm) baseForm.style.display = "none";
    } else {
        if (savedView) savedView.style.display = "none";
        if (baseForm) baseForm.style.display = "block";
        if (cancelBtn) cancelBtn.style.display = validBase ? "inline-block" : "none";
    }

}


function saveCollectorBaseLocation() {

    const session = requireCollectorSession();
    if (!session) return;

    const labelInput = document.getElementById("collector-base-label");
    const statusEl = document.getElementById("collector-base-status");
    const languageText = getLanguageText();

    const label = String(labelInput ? labelInput.value : "").trim();
    const coords = getValidCoordinates(pendingCollectorCoords);

    if (!coords) {
        if (statusEl) {
            statusEl.style.color = "#B23A32";
            statusEl.dataset.state = "invalidGps";
            statusEl.textContent = languageText.baseGpsRequiredMessage || languageText.baseInvalidMessage;
        }
        return;
    }

    collectorBase = {
        label,
        lat: coords.lat,
        lng: coords.lng
    };
    pendingCollectorCoords = null;
    isEditingCollectorBase = false;
    saveCollectorBase(collectorBase);
    recheckUnmatchedRequests();

    if (statusEl) {
        statusEl.style.color = "#176B3A";
        statusEl.dataset.state = "saved";
        statusEl.textContent = languageText.baseSavedMessage;
    }

    refreshAllDashboards();

}


function editCollectorBase() {

    if (!requireCollectorSession()) return;

    isEditingCollectorBase = true;
    pendingCollectorCoords = getValidCoordinates(collectorBase);

    const labelInput = document.getElementById("collector-base-label");
    const statusEl = document.getElementById("collector-base-status");

    if (collectorBase && labelInput) {
        labelInput.value = collectorBase.label || "";
    }

    if (statusEl) {
        statusEl.textContent = "";
        delete statusEl.dataset.state;
    }

    syncCollectorBaseUi();

}


function cancelEditCollectorBase() {

    if (!requireCollectorSession()) return;

    isEditingCollectorBase = false;
    pendingCollectorCoords = null;

    const statusEl = document.getElementById("collector-base-status");
    if (statusEl) {
        statusEl.textContent = "";
        delete statusEl.dataset.state;
    }

    syncCollectorBaseUi();

}


function pruneSelectedPoolIds(requests) {

    const currentCollectorId = getActiveCollectorId();
    const validIds = new Set(
        requests
            .filter(
                req =>
                    req.status === "pending" &&
                    !req.collectorId &&
                    !isRejectedByCollector(req, currentCollectorId) &&
                    isWithinRadius(req)
            )
            .map(req => req.id)
    );

    Array.from(selectedPoolIds).forEach(id => {
        if (!validIds.has(id)) {
            selectedPoolIds.delete(id);
        }
    });

}


function togglePoolSelection(id) {

    if (!requireCollectorSession()) return;

    if (selectedPoolIds.has(id)) {
        selectedPoolIds.delete(id);
    } else {
        selectedPoolIds.add(id);
    }

    renderCollectorRequests();

}


function clearPoolSelection() {

    if (!requireCollectorSession()) return;

    selectedPoolIds.clear();
    renderCollectorRequests();

}


function renderPooledTripBar(requests) {

    const bar = document.getElementById("pooled-trip-bar");
    const summaryEl = document.getElementById("pooled-trip-summary");
    const statusEl = document.getElementById("pooled-trip-status");
    const acceptBtn = document.getElementById("accept-pooled-btn");

    if (!bar || !summaryEl || !statusEl || !acceptBtn) return;

    const languageText = getLanguageText();
    const currentCollectorId = getActiveCollectorId();
    const byId = new Map(requests.map(req => [req.id, req]));
    const selectedRequests = Array.from(selectedPoolIds)
        .map(id => byId.get(id))
        .filter(
            req =>
                req &&
                req.status === "pending" &&
                !req.collectorId &&
                !isRejectedByCollector(req, currentCollectorId) &&
                isWithinRadius(req)
        );

    if (selectedRequests.length === 0) {
        bar.style.display = "none";
        return;
    }

    bar.style.display = "flex";

    const batchWeight = roundWeight(
        selectedRequests.reduce((sum, req) => sum + getRequestTotalWeight(req), 0)
    );
    const selectedUnweighedCount = selectedRequests.filter(isUnweighedRequest).length;
    const hasUnweighedConflict =
        selectedUnweighedCount > 1 ||
        (selectedUnweighedCount >= 1 && hasActiveUnweighedPickup(requests, currentCollectorId));
    const currentLoad = getAcceptedLoad(requests, currentCollectorId);
    const projectedLoad = roundWeight(currentLoad + batchWeight);
    const capacityOk = selectedUnweighedCount >= 1
        ? !hasUnweighedConflict && projectedLoad < MAX_CAPACITY_KG
        : projectedLoad <= MAX_CAPACITY_KG;

    if (selectedUnweighedCount > 0 && batchWeight === 0) {
        summaryEl.textContent = `${selectedRequests.length} ${languageText.selectedCountLabel} • ${languageText.weightPendingPickupLabel} (${languageText.activeLoadLabel}: ${currentLoad} / ${MAX_CAPACITY_KG} ${languageText.kgUnit})`;
    } else {
        summaryEl.textContent = `${selectedRequests.length} ${languageText.selectedCountLabel} • ${batchWeight} ${languageText.kgUnit} (${languageText.projectedLoadLabel}: ${projectedLoad} / ${MAX_CAPACITY_KG} ${languageText.kgUnit})`;
    }

    if (hasUnweighedConflict) {
        statusEl.style.color = "#B23A32";
        statusEl.textContent = languageText.pooledUnweighedLimitError;
    } else if (!capacityOk) {
        statusEl.style.color = "#B23A32";
        statusEl.textContent = projectedLoad >= MAX_CAPACITY_KG && selectedUnweighedCount >= 1
            ? formatTemplate(languageText.feedbackCapacityFullUnweighed, {
                currentLoad: projectedLoad,
                max: MAX_CAPACITY_KG,
                kgUnit: languageText.kgUnit
            })
            : formatTemplate(languageText.projectedCapacityError, {
                projected: projectedLoad,
                max: MAX_CAPACITY_KG,
                kgUnit: languageText.kgUnit
            });
    } else {
        statusEl.style.color = "";
        statusEl.textContent = languageText.pooledBatchNote;
    }

    acceptBtn.disabled = !capacityOk;

}


// =====================================
// RENDER REQUEST LISTS
// =====================================

function getRequestDisplayLocation(req, languageText) {

    if (req && req.demoLocationKey && languageText && languageText[req.demoLocationKey]) {
        return languageText[req.demoLocationKey];
    }
    return req ? req.location : "";

}


function getRequestDisplayLandmark(req, languageText) {

    if (req && req.demoLandmarkKey && languageText && languageText[req.demoLandmarkKey]) {
        return languageText[req.demoLandmarkKey];
    }
    return req ? req.landmark : "";

}


function getRequestSampleBadgeHtml(req, languageText) {

    if (!req || !req.isDemoSample) return "";
    const label = (languageText && languageText.demoSampleBadge) || "SAMPLE";
    return `<span class="demo-sample-badge">${escapeHtml(label)}</span>`;

}


function renderRequestCardHtml(req, actionsHtml, options) {

    const opts = options || {};
    const languageText = getLanguageText();
    const isVerifiedCompleted = isVerifiedCompletedPickup(req);
    const isUnweighed = isUnweighedRequest(req);
    const items = getRequestItems(req);
    const totalWeight = getRequestTotalWeight(req);
    const totalPrice = getRequestTotalPrice(req);
    const displayWeight = isVerifiedCompleted && totalWeight <= 0
        ? getRequestActualWeight(req)
        : totalWeight;

    const titleText = isUnweighed
        ? (items.length === 1
            ? `${getMaterialDisplayName(items[0].material, languageText)} (${languageText.weightPendingPickupLabel})`
            : `${languageText.mixedScrapLabel} (${languageText.weightPendingPickupLabel})`)
        : (items.length === 1
            ? `${getMaterialDisplayName(items[0].material, languageText)} (${displayWeight} ${languageText.kgUnit})`
            : `${languageText.mixedScrapLabel} (${displayWeight} ${languageText.kgUnit})`);

    const breakdownHtml = items.length > 1
        ? (isUnweighed
            ? `<p class="request-items-breakdown">📦 ${items.map(item => `${escapeHtml(getMaterialDisplayName(item.material, languageText))} (₹${escapeHtml(item.unitPrice)}/${escapeHtml(languageText.kgUnit)})`).join(" • ")}</p>`
            : `<p class="request-items-breakdown">📦 ${items.map(item => `${escapeHtml(getMaterialDisplayName(item.material, languageText))}: ${escapeHtml(item.weight)} ${escapeHtml(languageText.kgUnit)} (₹${escapeHtml(item.estimatedPrice)})`).join(" • ")}</p>`)
        : "";

    const sampleBadgeHtml = getRequestSampleBadgeHtml(req, languageText);
    const tripBadgeHtml = opts.tripBadge
        ? `<span class="trip-status-badge trip-status-planned">🚚 ${escapeHtml(opts.tripBadge)}</span>`
        : "";
    const distanceBadgeHtml = typeof opts.distanceKm === "number"
        ? `<span class="distance-badge">📍 ${escapeHtml(opts.distanceKm.toFixed(2))} ${escapeHtml(languageText.kmAwayLabel)}</span>`
        : "";

    let paymentBadgeHtml = "";
    let actualSummaryHtml = "";
    if (req.status === "completed") {
        if (isVerifiedCompleted) {
            const pStatus = getRequestPaymentStatus(req);
            const pLabel = pStatus === "paid" ? languageText.paymentPaid : languageText.paymentPending;
            const actualWeight = getRequestActualWeight(req);
            const finalAmount = getRequestFinalAmount(req);
            paymentBadgeHtml = `<span class="payment-badge payment-${escapeHtml(pStatus)}">${escapeHtml(pLabel)}</span>`;
            actualSummaryHtml = `<p class="request-items-breakdown">⚖️ ${escapeHtml(languageText.actualWeightLabel)}: ${escapeHtml(actualWeight)} ${escapeHtml(languageText.kgUnit)} • ${escapeHtml(languageText.finalAmountBadgeLabel)}: ₹${escapeHtml(finalAmount)}</p>`;
        } else {
            paymentBadgeHtml = `<span class="payment-badge payment-legacy">${escapeHtml(languageText.historicalEstimateBadge)}</span>`;
        }
    }

    const suffix = opts.priceSuffix ? ` (${escapeHtml(opts.priceSuffix)})` : "";
    const priceText = !isUnweighed && totalPrice > 0
        ? ` • ${escapeHtml(languageText.estPrefix)} ₹${escapeHtml(totalPrice)}${suffix}`
        : "";
    const displayLocation = getRequestDisplayLocation(req, languageText);
    const displayLandmark = getRequestDisplayLandmark(req, languageText);
    const metaHtml = opts.hideAddress
        ? `<p class="request-item-meta request-address-hidden">🔒 ${escapeHtml(languageText.addressHiddenPlaceholder)}${priceText}</p>`
        : `<p class="request-item-meta">📍 ${escapeHtml(displayLocation)} • ${escapeHtml(languageText.nearLabel)} ${escapeHtml(displayLandmark)}${priceText}</p>`;
    const etaHtml = opts.etaNote
        ? `<p class="eta-note">🕒 ${escapeHtml(opts.etaNote)}</p>`
        : "";
    const hintHtml = opts.statusHint
        ? `<p class="request-item-hint">${escapeHtml(opts.statusHint)}</p>`
        : "";

    return `
        <div class="request-item">
            <div class="request-item-info">
                <div class="request-item-header">
                    <h4>${escapeHtml(titleText)}</h4>
                    ${sampleBadgeHtml}
                    <span class="status-badge status-${escapeHtml(req.status)}">${escapeHtml(formatStatusLabel(req.status))}</span>
                    ${paymentBadgeHtml}
                    ${tripBadgeHtml}
                    ${distanceBadgeHtml}
                </div>
                ${breakdownHtml}
                ${actualSummaryHtml}
                ${metaHtml}
                <p class="request-item-time">${escapeHtml(languageText.requestedAtLabel)} ${escapeHtml(req.createdAtLabel || languageText.justNowLabel)}</p>
                ${etaHtml}
                ${hintHtml}
            </div>
            ${actionsHtml ? `<div class="request-item-actions">${actionsHtml}</div>` : ""}
        </div>
    `;

}


function renderCustomerRequests() {

    const container = document.getElementById("customer-requests");
    if (!container) return;

    const authSession = readTabAuthSession();
    if (!authSession || authSession.role !== "customer" || !authSession.phone) {
        container.innerHTML = "";
        return;
    }

    const languageText = getLanguageText();
    const allRequests = getRequests();
    const trips = getTrips();
    const tripById = new Map(trips.map(trip => [trip.id, trip]));

    const tripStopsMap = new Map();
    allRequests.forEach(req => {
        if (req.tripId && (req.status === "accepted" || req.status === "completed")) {
            if (!tripStopsMap.has(req.tripId)) {
                tripStopsMap.set(req.tripId, []);
            }
            tripStopsMap.get(req.tripId).push(req);
        }
    });
    tripStopsMap.forEach(stops => {
        stops.sort((a, b) => (a.tripOrder || 9999) - (b.tripOrder || 9999) || (a.createdAtMs || 0) - (b.createdAtMs || 0));
    });

    const requests = allRequests
        .filter(req => normalizePhoneNumber(req.customerPhone) === authSession.phone)
        .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));

    if (requests.length === 0) {
        container.innerHTML = `
            <div class="empty-requests">
                <span>📭</span>
                <h3 data-i18n="noRequests">${escapeHtml(languageText.noRequests)}</h3>
                <p data-i18n="customerNoRequests">${escapeHtml(languageText.customerNoRequests)}</p>
            </div>
        `;
        return;
    }

    const cardsHtml = requests.map(req => {
        const safeId = escapeHtml(req.id);
        let actionsHtml = "";

        if (
            req.status === "unmatched" ||
            req.status === "pending" ||
            (req.status === "accepted" && !isPickupStarted(req))
        ) {
            actionsHtml = `<button class="action-btn cancel-btn" onclick="cancelRequest('${safeId}')">${escapeHtml(languageText.cancelBtn)}</button>`;
        } else if (req.status === "accepted" && isPickupStarted(req)) {
            actionsHtml = `<span class="trip-status-badge trip-status-in_progress">${escapeHtml(languageText.pickupStartedLabel)}</span>`;
        }

        let tripBadge = "";
        let etaNote = "";
        if (req.tripId && (req.status === "accepted" || req.status === "completed") && tripById.has(req.tripId)) {
            const trip = tripById.get(req.tripId);
            const stops = tripStopsMap.get(req.tripId) || [];
            const stopIndex = stops.findIndex(s => s.id === req.id);
            const stopPos = stopIndex >= 0 ? stopIndex + 1 : (req.tripOrder || 1);
            const collectorName = getCollectorNameById(trip.collectorId || req.collectorId || DEFAULT_COLLECTOR_ID);
            const tripTitle = collectorName
                ? `${formatTripLabel(trip, languageText)} • ${collectorName}`
                : formatTripLabel(trip, languageText);
            tripBadge = `${tripTitle} • ${languageText.stopLabel} ${stopPos} ${languageText.ofLabel} ${stops.length}`;
            if (req.status === "accepted") {
                etaNote = languageText.etaPendingNote;
            }
        }

        let allEligibleDeclined = false;
        if (req.status === "pending" && Array.isArray(req.rejectedBy) && req.rejectedBy.length > 0) {
            const reqWeight = getRequestTotalWeight(req);
            const withoutRejections = evaluateCustomerRequestMatching(req, reqWeight, allRequests, null);
            const withRejections = evaluateCustomerRequestMatching(req, reqWeight, allRequests, req);
            allEligibleDeclined = Boolean(withoutRejections.matched && !withRejections.matched);
        }

        return renderRequestCardHtml(req, actionsHtml, {
            priceSuffix: languageText.estimateSubjectNote,
            statusHint: getCustomerStatusHint(req, languageText, { allEligibleDeclined }),
            tripBadge,
            etaNote,
            hideAddress: false
        });
    }).join("");

    container.innerHTML = `<div class="requests-list">${cardsHtml}</div>`;

}


function renderCollectorTrips(requests) {

    const container = document.getElementById("collector-trips");
    if (!container) return;

    const authSession = readTabAuthSession();
    if (!authSession || authSession.role !== "collector" || !authSession.collectorId) {
        container.innerHTML = "";
        return;
    }

    const languageText = getLanguageText();
    const currentCollectorId = authSession.collectorId;
    const trips = getTrips().filter(trip => isExplicitlyAssignedToCollector(trip, currentCollectorId));

    const activeTripsWithStops = trips
        .map(trip => {
            const stops = requests
                .filter(
                    req =>
                        req.tripId === trip.id &&
                        (req.status === "accepted" || req.status === "completed") &&
                        isExplicitlyAssignedToCollector(req, currentCollectorId)
                )
                .sort((a, b) => (a.tripOrder || 9999) - (b.tripOrder || 9999) || (a.createdAtMs || 0) - (b.createdAtMs || 0));
            return { trip, stops };
        })
        .filter(entry => entry.stops.length > 0)
        .sort((a, b) => {
            const doneA = a.trip.status === "completed" ? 1 : 0;
            const doneB = b.trip.status === "completed" ? 1 : 0;
            if (doneA !== doneB) return doneA - doneB;
            return (b.trip.createdAtMs || 0) - (a.trip.createdAtMs || 0);
        });

    if (activeTripsWithStops.length === 0) {
        container.innerHTML = `
            <div class="empty-requests">
                <p data-i18n="noPlannedTrips">${escapeHtml(languageText.noPlannedTrips)}</p>
            </div>
        `;
        return;
    }

    const tripsHtml = activeTripsWithStops.map(({ trip, stops }) => {
        const activeWeight = roundWeight(
            stops.reduce((sum, stop) => (stop.status === "accepted" ? sum + getRequestTotalWeight(stop) : sum), 0)
        );
        const totalWeight = roundWeight(
            stops.reduce((sum, stop) => {
                const w = stop.status === "completed" && isVerifiedCompletedPickup(stop)
                    ? (getRequestTotalWeight(stop) > 0 ? getRequestTotalWeight(stop) : getRequestActualWeight(stop))
                    : getRequestTotalWeight(stop);
                return sum + w;
            }, 0)
        );
        const hasPendingUnweighedStop = stops.some(stop => stop.status === "accepted" && isUnweighedRequest(stop));

        const stopsHtml = stops.map((stop, index) => {
            const safeId = escapeHtml(stop.id);
            const items = getRequestItems(stop);
            const isStopVerified = isVerifiedCompletedPickup(stop);
            const isStopUnweighed = isUnweighedRequest(stop);
            const rawWeight = getRequestTotalWeight(stop);
            const displayWeight = isStopVerified && rawWeight <= 0 ? getRequestActualWeight(stop) : rawWeight;
            const titleText = isStopUnweighed
                ? (items.length === 1
                    ? `${getMaterialDisplayName(items[0].material, languageText)} (${languageText.weightPendingPickupLabel})`
                    : `${languageText.mixedScrapLabel} (${languageText.weightPendingPickupLabel})`)
                : (items.length === 1
                    ? `${getMaterialDisplayName(items[0].material, languageText)} (${displayWeight} ${languageText.kgUnit})`
                    : `${languageText.mixedScrapLabel} (${displayWeight} ${languageText.kgUnit})`);

            const breakdownHtml = items.length > 1
                ? (isStopUnweighed
                    ? `<p class="request-items-breakdown">📦 ${items.map(item => `${escapeHtml(getMaterialDisplayName(item.material, languageText))} (₹${escapeHtml(item.unitPrice)}/${escapeHtml(languageText.kgUnit)})`).join(" • ")}</p>`
                    : `<p class="request-items-breakdown">📦 ${items.map(item => `${escapeHtml(getMaterialDisplayName(item.material, languageText))}: ${escapeHtml(item.weight)} ${escapeHtml(languageText.kgUnit)} (₹${escapeHtml(item.estimatedPrice)})`).join(" • ")}</p>`)
                : "";

            const started = isPickupStarted(stop);
            const canReorderSelf = stop.status === "accepted" && !started;
            const prevStop = index > 0 ? stops[index - 1] : null;
            const nextStop = index < stops.length - 1 ? stops[index + 1] : null;
            const canMoveUp = canReorderSelf && prevStop && prevStop.status === "accepted" && !isPickupStarted(prevStop);
            const canMoveDown = canReorderSelf && nextStop && nextStop.status === "accepted" && !isPickupStarted(nextStop);

            let stopActions = "";
            if (stop.status === "accepted") {
                const startOrStartedHtml = !started
                    ? `<button type="button" class="action-btn start-pickup-btn" onclick="startPickup('${safeId}')">${escapeHtml(languageText.startPickupBtn)}</button>`
                    : `<span class="trip-status-badge trip-status-in_progress">${escapeHtml(languageText.pickupStartedLabel)}</span>`;

                stopActions = `
                    <button type="button" class="action-btn reorder-btn" onclick="moveTripStop('${safeId}', -1)" ${canMoveUp ? "" : "disabled"} title="${escapeHtml(languageText.moveUpLabel)}">↑</button>
                    <button type="button" class="action-btn reorder-btn" onclick="moveTripStop('${safeId}', 1)" ${canMoveDown ? "" : "disabled"} title="${escapeHtml(languageText.moveDownLabel)}">↓</button>
                    ${startOrStartedHtml}
                    <button type="button" class="action-btn complete-btn" onclick="completeRequest('${safeId}')">${escapeHtml(languageText.completeBtn)}</button>
                    <button type="button" class="action-btn release-btn" onclick="releaseRequest('${safeId}')">${escapeHtml(languageText.releaseBtn)}</button>
                `;
            }

            const distanceKm = getDistanceFromCollectorBase(stop);
            const stopDistanceHtml = typeof distanceKm === "number"
                ? `<span class="distance-badge">📍 ${escapeHtml(distanceKm.toFixed(2))} ${escapeHtml(languageText.kmAwayLabel)}</span>`
                : "";
            const stopMetaHtml = isAddressVisibleToCollector(stop, currentCollectorId)
                ? `<p class="request-item-meta">📍 ${escapeHtml(stop.location)} • ${escapeHtml(languageText.nearLabel)} ${escapeHtml(stop.landmark)}</p>`
                : `<p class="request-item-meta request-address-hidden">🔒 ${escapeHtml(languageText.addressHiddenPlaceholder)}</p>`;

            return `
                <div class="trip-stop-row">
                    <div class="request-item-info">
                        <div class="request-item-header">
                            <span class="stop-order-badge">${escapeHtml(languageText.stopLabel)} ${index + 1} ${escapeHtml(languageText.ofLabel)} ${stops.length}</span>
                            <h4>${escapeHtml(titleText)}</h4>
                            <span class="status-badge status-${escapeHtml(stop.status)}">${escapeHtml(formatStatusLabel(stop.status))}</span>
                            ${stopDistanceHtml}
                        </div>
                        ${breakdownHtml}
                        ${stopMetaHtml}
                        ${stop.status === "accepted" ? `<p class="eta-note">🕒 ${escapeHtml(languageText.etaPendingNote)}</p>` : ""}
                    </div>
                    ${stopActions ? `<div class="request-item-actions">${stopActions}</div>` : ""}
                </div>
            `;
        }).join("");

        const tripMetaText = hasPendingUnweighedStop && activeWeight === 0 && totalWeight === 0
            ? `${stops.length} ${languageText.stopsUnit} • ${languageText.weightPendingPickupLabel}`
            : `${stops.length} ${languageText.stopsUnit} • ${languageText.activeLoadLabel}: ${activeWeight} ${languageText.kgUnit}${hasPendingUnweighedStop ? ` (${languageText.unweighedActiveLoadNote})` : ""} (${languageText.totalLabel}: ${totalWeight} ${languageText.kgUnit})`;

        return `
            <div class="trip-card">
                <div class="trip-card-header">
                    <div class="trip-card-title">
                        <h4>🚚 ${escapeHtml(formatTripLabel(trip, languageText))}</h4>
                        <span class="trip-status-badge trip-status-${escapeHtml(trip.status || "planned")}">${escapeHtml(formatTripStatusLabel(trip.status))}</span>
                    </div>
                    <span class="trip-card-meta">${escapeHtml(tripMetaText)}</span>
                </div>
                <div class="trip-stops-list">${stopsHtml}</div>
            </div>
        `;
    }).join("");

    container.innerHTML = `<div class="trips-list">${tripsHtml}</div>`;

}


function renderCollectorRequests() {

    const container = document.getElementById("collector-requests");
    const countEl = document.getElementById("request-count");
    const capacityEl = document.getElementById("capacity-status");
    const liveBadgeEl = document.getElementById("collector-live-badge");
    const liveLoadChip = document.getElementById("collector-live-load-chip");

    const authSession = readTabAuthSession();
    if (!authSession || authSession.role !== "collector" || !authSession.collectorId) {
        if (container) container.innerHTML = "";
        if (liveBadgeEl) liveBadgeEl.textContent = "";
        if (liveLoadChip) liveLoadChip.textContent = "";
        syncIncomingRequestPopup([]);
        return;
    }

    const languageText = getLanguageText();
    const requests = getRequests();
    const currentCollectorId = authSession.collectorId;
    collectorBase = loadCollectorBase(currentCollectorId);

    syncCollectorBaseUi();
    pruneSelectedPoolIds(requests);

    // Capacity is computed per collector across their active accepted requests (trips + standalone)
    const acceptedLoad = getAcceptedLoad(requests, currentCollectorId);
    const unweighedActive = hasActiveUnweighedPickup(requests, currentCollectorId);
    const unweighedSuffix = unweighedActive && languageText.unweighedActiveLoadNote
        ? ` (${languageText.unweighedActiveLoadNote})`
        : "";
    if (capacityEl) {
        capacityEl.textContent = `${acceptedLoad} ${languageText.kgUnit} / ${MAX_CAPACITY_KG} ${languageText.kgUnit} ${languageText.loadedCountLabel}${unweighedSuffix}`;
        capacityEl.style.color = acceptedLoad >= MAX_CAPACITY_KG ? "#B23A32" : "";
    }
    if (liveLoadChip) {
        liveLoadChip.textContent = `⚖️ ${acceptedLoad} ${languageText.kgUnit} / ${MAX_CAPACITY_KG} ${languageText.kgUnit}${unweighedSuffix}`;
    }

    renderCollectorTrips(requests);

    const hasSavedBase = Boolean(getValidCoordinates(collectorBase));
    if (!hasSavedBase) {
        if (countEl) {
            countEl.textContent = `0 ${languageText.availableCountLabel}`;
        }
        if (liveBadgeEl) {
            liveBadgeEl.textContent = "";
        }
        renderPooledTripBar(requests);
        syncIncomingRequestPopup(requests, currentCollectorId);
        if (container) {
            container.innerHTML = `
                <div class="empty-requests">
                    <span>📍</span>
                    <h3 data-i18n="serviceBaseTitle">${escapeHtml(languageText.serviceBaseTitle)}</h3>
                    <p data-i18n="baseRequiredMessage">${escapeHtml(languageText.baseRequiredMessage)}</p>
                </div>
            `;
        }
        return;
    }

    const statusOrder = { pending: 0, accepted: 1 };
    const hideDemoPendingOffline = isDemoModeActive() && !collectorOnline;
    const collectorEntries = requests
        .filter(req => {
            if (!hideDemoPendingOffline && req.status === "pending" && !req.collectorId && !isRejectedByCollector(req, currentCollectorId)) {
                return true;
            }
            if (req.status === "accepted" && !req.tripId && isExplicitlyAssignedToCollector(req, currentCollectorId)) {
                return true;
            }
            return false;
        })
        .map(req => ({ req, distanceKm: getDistanceFromCollectorBase(req) }))
        .filter(entry => entry.req.status === "accepted" || (entry.distanceKm !== null && entry.distanceKm <= MAX_RADIUS_KM))
        .sort((a, b) => {
            const orderDiff = (statusOrder[a.req.status] ?? 9) - (statusOrder[b.req.status] ?? 9);
            if (orderDiff !== 0) return orderDiff;
            const distDiff = (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999);
            if (Math.abs(distDiff) > 1e-6) return distDiff;
            return (b.req.createdAtMs || 0) - (a.req.createdAtMs || 0);
        });

    const matchingPendingCount = collectorEntries.filter(entry => entry.req.status === "pending").length;
    if (countEl) {
        countEl.textContent = `${matchingPendingCount} ${languageText.availableCountLabel}`;
    }
    if (liveBadgeEl) {
        liveBadgeEl.textContent = matchingPendingCount > 0 ? String(matchingPendingCount) : "";
    }

    renderPooledTripBar(requests);
    syncIncomingRequestPopup(requests, currentCollectorId);

    if (!container) return;

    if (collectorEntries.length === 0) {
        if (hideDemoPendingOffline) {
            container.innerHTML = `
                <div class="empty-requests">
                    <span>📡</span>
                    <h3>${escapeHtml(languageText.collectorOfflineBtn)}</h3>
                    <p>${escapeHtml(languageText.demoGoOnlinePrompt)}</p>
                </div>
            `;
            return;
        }
        container.innerHTML = `
            <div class="empty-requests">
                <span>📭</span>
                <h3 data-i18n="noRequests">${escapeHtml(languageText.noRequests)}</h3>
                <p data-i18n="noNearbyWithinRadius">${escapeHtml(languageText.noNearbyWithinRadius)}</p>
            </div>
        `;
        return;
    }

    const cardsHtml = collectorEntries.map(({ req, distanceKm }) => {
        const safeId = escapeHtml(req.id);
        let actionsHtml = "";

        if (req.status === "pending") {
            actionsHtml = `
                <label class="pool-select-label"><input type="checkbox" ${selectedPoolIds.has(req.id) ? "checked" : ""} onchange="togglePoolSelection('${safeId}')"><span>${escapeHtml(languageText.selectForPool)}</span></label>
                <button class="action-btn accept-btn" onclick="acceptRequest('${safeId}')">${escapeHtml(languageText.acceptBtn)}</button>
                <button class="action-btn reject-btn" onclick="rejectRequest('${safeId}')">${escapeHtml(languageText.rejectBtn)}</button>
            `;
        } else if (req.status === "accepted") {
            const startOrStartedHtml = !isPickupStarted(req)
                ? `<button class="action-btn start-pickup-btn" onclick="startPickup('${safeId}')">${escapeHtml(languageText.startPickupBtn)}</button>`
                : `<span class="trip-status-badge trip-status-in_progress">${escapeHtml(languageText.pickupStartedLabel)}</span>`;

            actionsHtml = `
                ${startOrStartedHtml}
                <button class="action-btn complete-btn" onclick="completeRequest('${safeId}')">${escapeHtml(languageText.completeBtn)}</button>
                <button class="action-btn release-btn" onclick="releaseRequest('${safeId}')">${escapeHtml(languageText.releaseBtn)}</button>
            `;
        }

        return renderRequestCardHtml(req, actionsHtml, {
            distanceKm,
            hideAddress: !isAddressVisibleToCollector(req, currentCollectorId)
        });
    }).join("");

    container.innerHTML = `<div class="requests-list">${cardsHtml}</div>`;

}


function renderCollectorEarnings(requestsInput) {

    const authSession = readTabAuthSession();
    if (!authSession || authSession.role !== "collector" || !authSession.collectorId) return;

    const requests = Array.isArray(requestsInput) ? requestsInput : getRequests();
    const languageText = getLanguageText();
    const stats = calculateCollectorEarningsStats(requests, authSession.collectorId);

    const totalEl = document.getElementById("earnings-total");
    const paidEl = document.getElementById("earnings-paid");
    const pendingEl = document.getElementById("earnings-pending");
    const todayEl = document.getElementById("earnings-today");
    const weightEl = document.getElementById("earnings-weight");
    const countEl = document.getElementById("earnings-count");
    const legacyNoteEl = document.getElementById("earnings-legacy-note");

    if (totalEl) totalEl.textContent = `₹${stats.totalEarnings}`;
    if (paidEl) paidEl.textContent = `₹${stats.paidAmount}`;
    if (pendingEl) pendingEl.textContent = `₹${stats.pendingAmount}`;
    if (todayEl) todayEl.textContent = `₹${stats.todaysEarnings}`;
    if (weightEl) weightEl.textContent = `${stats.totalScrapCollected} ${languageText.kgUnit}`;
    if (countEl) countEl.textContent = String(stats.totalCompletedCount);
    if (legacyNoteEl) {
        legacyNoteEl.textContent = stats.unverifiedCount > 0
            ? formatTemplate(languageText.earningsLegacyCountNote, { count: stats.unverifiedCount })
            : "";
    }

}


function renderCollectorHistory(requestsInput) {

    const container = document.getElementById("collector-history");
    const historyBadgeEl = document.getElementById("collector-history-badge");
    if (!container) return;

    const authSession = readTabAuthSession();
    if (!authSession || authSession.role !== "collector" || !authSession.collectorId) {
        container.innerHTML = "";
        if (historyBadgeEl) historyBadgeEl.textContent = "";
        return;
    }

    const languageText = getLanguageText();
    const requests = Array.isArray(requestsInput) ? requestsInput : getRequests();
    const currentCollectorId = authSession.collectorId;
    const filterEl = document.getElementById("history-payment-filter");
    const filterValue = filterEl ? filterEl.value : "all";

    const allCollectorCompleted = requests
        .filter(req => req.status === "completed" && isExplicitlyAssignedToCollector(req, currentCollectorId));

    if (historyBadgeEl) {
        historyBadgeEl.textContent = allCollectorCompleted.length > 0 ? String(allCollectorCompleted.length) : "";
    }

    const completedList = allCollectorCompleted
        .filter(req => {
            const verified = isVerifiedCompletedPickup(req);
            if (filterValue === "paid") return verified && getRequestPaymentStatus(req) === "paid";
            if (filterValue === "pending") return verified && getRequestPaymentStatus(req) === "pending";
            if (filterValue === "legacy") return !verified;
            return true;
        })
        .sort((a, b) => {
            const diff = getRequestCompletedAtMs(b) - getRequestCompletedAtMs(a);
            if (diff !== 0) return diff;
            return (b.createdAtMs || 0) - (a.createdAtMs || 0);
        });

    if (completedList.length === 0) {
        container.innerHTML = `
            <div class="empty-requests">
                <p data-i18n="noCollectionHistory">${escapeHtml(languageText.noCollectionHistory)}</p>
            </div>
        `;
        return;
    }

    const cardsHtml = completedList.map(req => {
        const safeId = escapeHtml(req.id);
        const verified = isVerifiedCompletedPickup(req);
        const showHistoryAddress = isAddressVisibleToCollector(req, currentCollectorId);

        if (!verified) {
            const items = getRequestItems(req);
            const estWeight = getRequestTotalWeight(req);
            const estPrice = getRequestTotalPrice(req);
            const titleText = items.length === 1
                ? `${getMaterialDisplayName(items[0].material, languageText)} (${estWeight} ${languageText.kgUnit})`
                : `${languageText.mixedScrapLabel} (${estWeight} ${languageText.kgUnit})`;
            const breakdownHtml = items.length > 1
                ? `<p class="request-items-breakdown">📦 ${items.map(item => `${escapeHtml(getMaterialDisplayName(item.material, languageText))}: ${escapeHtml(item.weight)} ${escapeHtml(languageText.kgUnit)} (₹${escapeHtml(item.estimatedPrice)})`).join(" • ")}</p>`
                : "";
            const legacyMetaHtml = showHistoryAddress
                ? `<p class="request-item-meta">📍 ${escapeHtml(req.location)} • ${escapeHtml(languageText.nearLabel)} ${escapeHtml(req.landmark)} • ${escapeHtml(languageText.estPrefix)} ₹${escapeHtml(estPrice)}</p>`
                : `<p class="request-item-meta request-address-hidden">🔒 ${escapeHtml(languageText.addressHiddenPlaceholder)} • ${escapeHtml(languageText.estPrefix)} ₹${escapeHtml(estPrice)}</p>`;

            return `
                <div class="request-item">
                    <div class="request-item-info">
                        <div class="request-item-header">
                            <h4>${escapeHtml(titleText)}</h4>
                            <span class="status-badge status-completed">${escapeHtml(formatStatusLabel("completed"))}</span>
                            <span class="payment-badge payment-legacy">${escapeHtml(languageText.historicalEstimateBadge)}</span>
                        </div>
                        ${breakdownHtml}
                        ${legacyMetaHtml}
                        <p class="request-item-time">${escapeHtml(languageText.requestedAtLabel)} ${escapeHtml(req.createdAtLabel || languageText.justNowLabel)}</p>
                        <p class="request-item-hint">${escapeHtml(languageText.historicalEstimateNote)}</p>
                    </div>
                </div>
            `;
        }

        const actualItems = getRequestActualItems(req);
        const actualWeight = getRequestActualWeight(req);
        const estWeight = getRequestTotalWeight(req);
        const finalAmount = getRequestFinalAmount(req);
        const paymentStatus = getRequestPaymentStatus(req);
        const titleText = actualItems.length === 1
            ? `${getMaterialDisplayName(actualItems[0].material, languageText)} (${actualWeight} ${languageText.kgUnit})`
            : `${languageText.mixedScrapLabel} (${actualWeight} ${languageText.kgUnit})`;
        const breakdownHtml = actualItems.length > 0
            ? `<p class="request-items-breakdown">⚖️ ${actualItems.map(item => `${escapeHtml(getMaterialDisplayName(item.material, languageText))}: ${escapeHtml(item.actualWeight)} ${escapeHtml(languageText.kgUnit)} (₹${escapeHtml(item.finalPrice)})`).join(" • ")}</p>`
            : "";
        const paymentBadgeText = paymentStatus === "paid" ? languageText.paymentPaid : languageText.paymentPending;
        const markPaidHtml = paymentStatus === "pending"
            ? `<div class="request-item-actions"><button type="button" class="action-btn mark-paid-btn" onclick="markRequestPaid('${safeId}')">${escapeHtml(languageText.markPaidBtn)}</button></div>`
            : "";
        const estWeightSuffix = estWeight > 0
            ? ` (${escapeHtml(languageText.estimatedWeightShortLabel)}: ${escapeHtml(estWeight)} ${escapeHtml(languageText.kgUnit)})`
            : "";
        const sampleBadgeHtml = getRequestSampleBadgeHtml(req, languageText);
        const displayLocation = getRequestDisplayLocation(req, languageText);
        const displayLandmark = getRequestDisplayLandmark(req, languageText);
        const verifiedMetaHtml = showHistoryAddress
            ? `<p class="request-item-meta">📍 ${escapeHtml(displayLocation)} • ${escapeHtml(languageText.nearLabel)} ${escapeHtml(displayLandmark)} • ${escapeHtml(languageText.finalAmountBadgeLabel)}: ₹${escapeHtml(finalAmount)}${estWeightSuffix}</p>`
            : `<p class="request-item-meta request-address-hidden">🔒 ${escapeHtml(languageText.addressHiddenPlaceholder)} • ${escapeHtml(languageText.finalAmountBadgeLabel)}: ₹${escapeHtml(finalAmount)}${estWeightSuffix}</p>`;

        return `
            <div class="request-item">
                <div class="request-item-info">
                    <div class="request-item-header">
                        <h4>${escapeHtml(titleText)}</h4>
                        ${sampleBadgeHtml}
                        <span class="status-badge status-completed">${escapeHtml(formatStatusLabel("completed"))}</span>
                        <span class="payment-badge payment-${escapeHtml(paymentStatus)}">${escapeHtml(paymentBadgeText)}</span>
                    </div>
                    ${breakdownHtml}
                    ${verifiedMetaHtml}
                    <p class="request-item-time">${escapeHtml(languageText.completedAtLabel)}: ${escapeHtml(req.completedAtLabel || req.createdAtLabel || languageText.justNowLabel)}</p>
                </div>
                ${markPaidHtml}
            </div>
        `;
    }).join("");

    container.innerHTML = `<div class="requests-list">${cardsHtml}</div>`;

}


function refreshAllDashboards() {

    const authSession = readTabAuthSession();
    syncSessionBadges();
    syncDemoModeUi();

    if (authSession && authSession.role === "customer") {
        const popupEl = document.getElementById("incoming-request-popup");
        if (popupEl) {
            popupEl.style.display = "none";
            popupEl.innerHTML = "";
        }
        syncMaterialRowButtons();
        updatePayoutPreview();
        renderCustomerRequests();
        return;
    }

    if (authSession && authSession.role === "collector") {
        syncCollectorSectionUi();
        applyCollectorLiveSubViewUi();
        syncAvailabilityButton();
        syncCollectorBaseUi();
        renderCollectorRequests();
        renderCollectorEarnings();
        renderCollectorHistory();
        return;
    }

    const customerReqEl = document.getElementById("customer-requests");
    if (customerReqEl) customerReqEl.innerHTML = "";
    const collectorReqEl = document.getElementById("collector-requests");
    if (collectorReqEl) collectorReqEl.innerHTML = "";
    const collectorTripsEl = document.getElementById("collector-trips");
    if (collectorTripsEl) collectorTripsEl.innerHTML = "";
    const collectorHistoryEl = document.getElementById("collector-history");
    if (collectorHistoryEl) collectorHistoryEl.innerHTML = "";
    const liveBadgeEl = document.getElementById("collector-live-badge");
    if (liveBadgeEl) liveBadgeEl.textContent = "";
    const historyBadgeEl = document.getElementById("collector-history-badge");
    if (historyBadgeEl) historyBadgeEl.textContent = "";
    const liveBaseChip = document.getElementById("collector-live-base-chip");
    if (liveBaseChip) liveBaseChip.textContent = "";
    const liveLoadChip = document.getElementById("collector-live-load-chip");
    if (liveLoadChip) liveLoadChip.textContent = "";
    const popupEl = document.getElementById("incoming-request-popup");
    if (popupEl) {
        popupEl.style.display = "none";
        popupEl.innerHTML = "";
    }

}


// =====================================
// REQUEST STATUS ACTIONS
// =====================================

function acceptRequest(id) {

    const session = requireCollectorSession();
    if (!session) return;

    const currentCollectorId = session.collectorId;

    if (!collectorOnline) {
        setCollectorFeedbackState("feedbackOnlineFirstAccept", null, true);
        return;
    }

    collectorBase = loadCollectorBase(currentCollectorId);
    if (!collectorBase || !getValidCoordinates(collectorBase)) {
        setCollectorFeedbackState("feedbackLocationVerificationRequired", null, true);
        refreshAllDashboards();
        return;
    }

    const requests = getRequests();
    const existing = requests.find(req => req.id === id);

    if (!existing) {
        selectedPoolIds.delete(id);
        refreshAllDashboards();
        return;
    }

    if (existing.status !== "pending" || existing.collectorId) {
        selectedPoolIds.delete(id);
        if (existing.collectorId && existing.collectorId !== currentCollectorId) {
            setCollectorFeedbackState("assignedToOtherError", null, true);
        }
        refreshAllDashboards();
        return;
    }

    if (isRejectedByCollector(existing, currentCollectorId)) {
        selectedPoolIds.delete(id);
        setCollectorFeedbackState("feedbackAlreadyRejected", null, true);
        refreshAllDashboards();
        return;
    }

    const target = existing;
    const radiusCheck = verifyWithinServiceRadius(target, collectorBase);
    if (!radiusCheck.ok) {
        selectedPoolIds.delete(id);
        if (radiusCheck.reason === "missingCustomerCoords") {
            setCollectorFeedbackState("feedbackRequestCoordsMissing", null, true);
        } else if (radiusCheck.reason === "noCollectorBase") {
            setCollectorFeedbackState("feedbackLocationVerificationRequired", null, true);
        } else {
            setCollectorFeedbackState("feedbackOutsideRadius", null, true);
        }
        refreshAllDashboards();
        return;
    }

    const targetIsUnweighed = isUnweighedRequest(target);
    const reqWeight = getRequestTotalWeight(target);
    const currentLoad = getAcceptedLoad(requests, currentCollectorId);
    const nextLoad = roundWeight(currentLoad + reqWeight);

    if (targetIsUnweighed) {
        if (hasActiveUnweighedPickup(requests, currentCollectorId)) {
            setCollectorFeedbackState("feedbackActiveUnweighedLimit", null, true);
            return;
        }
        if (currentLoad >= MAX_CAPACITY_KG) {
            setCollectorFeedbackState(
                "feedbackCapacityFullUnweighed",
                { currentLoad, max: MAX_CAPACITY_KG },
                true
            );
            return;
        }
    } else if (nextLoad > MAX_CAPACITY_KG) {
        setCollectorFeedbackState(
            "feedbackCapacityExceededSingle",
            { reqWeight, max: MAX_CAPACITY_KG, currentLoad },
            true
        );
        return;
    }

    target.status = "accepted";
    target.collectorId = currentCollectorId;
    target.pickupStarted = false;
    target.tripId = null;
    target.tripOrder = null;
    selectedPoolIds.delete(id);
    handledIncomingPopupIds.add(id);
    saveRequests(requests);
    if (targetIsUnweighed) {
        setCollectorFeedbackState("feedbackAcceptedUnweighed", null, false);
    } else {
        setCollectorFeedbackState(
            "feedbackAcceptedSingle",
            { nextLoad, max: MAX_CAPACITY_KG },
            false
        );
    }
    refreshAllDashboards();

}


function acceptPooledRequests() {

    const session = requireCollectorSession();
    if (!session) return;

    const currentCollectorId = session.collectorId;

    if (!collectorOnline) {
        setCollectorFeedbackState("feedbackOnlineFirstTrip", null, true);
        return;
    }

    collectorBase = loadCollectorBase(currentCollectorId);
    if (!collectorBase || !getValidCoordinates(collectorBase)) {
        setCollectorFeedbackState("feedbackLocationVerificationRequired", null, true);
        refreshAllDashboards();
        return;
    }

    const uniqueIds = Array.from(selectedPoolIds);
    if (uniqueIds.length === 0) {
        refreshAllDashboards();
        return;
    }

    const requests = getRequests();
    const byId = new Map(requests.map(req => [req.id, req]));
    const targets = [];

    for (const id of uniqueIds) {
        const req = byId.get(id);
        if (!req || req.status !== "pending" || req.collectorId || isRejectedByCollector(req, currentCollectorId)) {
            pruneSelectedPoolIds(requests);
            setCollectorFeedbackState("feedbackTripCancelledUnavailable", null, true);
            refreshAllDashboards();
            return;
        }
        const radiusCheck = verifyWithinServiceRadius(req, collectorBase);
        if (!radiusCheck.ok) {
            pruneSelectedPoolIds(requests);
            if (radiusCheck.reason === "missingCustomerCoords") {
                setCollectorFeedbackState("feedbackRequestCoordsMissing", null, true);
            } else if (radiusCheck.reason === "noCollectorBase") {
                setCollectorFeedbackState("feedbackLocationVerificationRequired", null, true);
            } else {
                setCollectorFeedbackState("feedbackTripCancelledUnavailable", null, true);
            }
            refreshAllDashboards();
            return;
        }
        targets.push(req);
    }

    const unweighedTargetsCount = targets.filter(isUnweighedRequest).length;
    if (unweighedTargetsCount > 1 || (unweighedTargetsCount >= 1 && hasActiveUnweighedPickup(requests, currentCollectorId))) {
        setCollectorFeedbackState("pooledUnweighedLimitError", null, true);
        return;
    }

    const batchWeight = roundWeight(targets.reduce((sum, req) => sum + getRequestTotalWeight(req), 0));
    const currentLoad = getAcceptedLoad(requests, currentCollectorId);
    const nextLoad = roundWeight(currentLoad + batchWeight);

    if (unweighedTargetsCount >= 1 && nextLoad >= MAX_CAPACITY_KG) {
        setCollectorFeedbackState(
            "feedbackCapacityFullUnweighed",
            { currentLoad: nextLoad, max: MAX_CAPACITY_KG },
            true
        );
        return;
    }

    if (nextLoad > MAX_CAPACITY_KG) {
        setCollectorFeedbackState(
            "feedbackTripCancelledCapacity",
            { batchWeight, max: MAX_CAPACITY_KG, currentLoad },
            true
        );
        return;
    }

    const trips = getTrips();
    const collectorTrips = trips.filter(trip => getAssignedCollectorId(trip) === currentCollectorId);
    const nextTripNumber = collectorTrips.reduce((max, trip) => {
        const parsed = Number(trip.tripNumber) || Number(String(trip.label || "").replace(/\D+/g, "")) || 0;
        return parsed > max ? parsed : max;
    }, 0) + 1;

    const newTrip = {
        id: "trip_" + Date.now() + "_" + Math.random().toString(36).slice(2, 5),
        collectorId: currentCollectorId,
        tripNumber: nextTripNumber,
        label: `Trip #${nextTripNumber}`,
        status: "planned",
        createdAtMs: Date.now()
    };

    targets.forEach((req, index) => {
        req.status = "accepted";
        req.collectorId = currentCollectorId;
        req.pickupStarted = false;
        req.tripId = newTrip.id;
        req.tripOrder = index + 1;
        handledIncomingPopupIds.add(req.id);
    });

    trips.push(newTrip);
    saveTrips(trips);
    saveRequests(requests);
    selectedPoolIds.clear();
    if (unweighedTargetsCount >= 1 && batchWeight === 0) {
        setCollectorFeedbackState("feedbackAcceptedUnweighed", null, false);
    } else {
        setCollectorFeedbackState(
            "feedbackTripCreated",
            {
                tripNumber: nextTripNumber,
                count: targets.length,
                batchWeight,
                nextLoad,
                max: MAX_CAPACITY_KG
            },
            false
        );
    }
    refreshAllDashboards();

}


function startPickup(id) {

    const session = requireCollectorSession();
    if (!session) return;

    const requests = getRequests();
    const currentCollectorId = session.collectorId;
    const target = requests.find(
        req => req.id === id && req.status === "accepted" && getAssignedCollectorId(req) === currentCollectorId
    );

    if (!target) {
        setCollectorFeedbackState("feedbackAssignedOther", null, true);
        refreshAllDashboards();
        return;
    }

    target.pickupStarted = true;
    syncTripsWithRequests(requests);
    saveRequests(requests);
    setCollectorFeedbackState("feedbackPickupStarted", null, false);
    refreshAllDashboards();

}


function releaseRequest(id) {

    const session = requireCollectorSession();
    if (!session) return;

    const requests = getRequests();
    const currentCollectorId = session.collectorId;
    const target = requests.find(
        req => req.id === id && req.status === "accepted" && getAssignedCollectorId(req) === currentCollectorId
    );

    if (!target) {
        setCollectorFeedbackState("feedbackAssignedOther", null, true);
        refreshAllDashboards();
        return;
    }

    target.status = "pending";
    target.collectorId = null;
    target.tripId = null;
    target.tripOrder = null;
    target.pickupStarted = false;

    syncTripsWithRequests(requests);
    saveRequests(requests);
    recheckUnmatchedRequests(requests);
    setCollectorFeedbackState("feedbackReleasedToPending", null, false);
    refreshAllDashboards();

}


function moveTripStop(id, direction) {

    const session = requireCollectorSession();
    if (!session) return;

    const requests = getRequests();
    const currentCollectorId = session.collectorId;
    const target = requests.find(
        req =>
            req.id === id &&
            req.status === "accepted" &&
            req.tripId &&
            !isPickupStarted(req) &&
            getAssignedCollectorId(req) === currentCollectorId
    );

    if (!target) {
        refreshAllDashboards();
        return;
    }

    const stops = requests
        .filter(
            req =>
                req.tripId === target.tripId &&
                (req.status === "accepted" || req.status === "completed") &&
                getAssignedCollectorId(req) === currentCollectorId
        )
        .sort((a, b) => (a.tripOrder || 9999) - (b.tripOrder || 9999) || (a.createdAtMs || 0) - (b.createdAtMs || 0));

    const currentIndex = stops.findIndex(stop => stop.id === id);
    const swapIndex = currentIndex + direction;

    if (currentIndex < 0 || swapIndex < 0 || swapIndex >= stops.length) {
        return;
    }

    const swapTarget = stops[swapIndex];
    if (!swapTarget || swapTarget.status !== "accepted" || isPickupStarted(swapTarget)) {
        return;
    }

    stops[currentIndex] = swapTarget;
    stops[swapIndex] = target;
    stops.forEach((stop, index) => {
        stop.tripOrder = index + 1;
    });

    syncTripsWithRequests(requests);
    saveRequests(requests);
    setCollectorFeedbackState("feedbackTripOrderUpdated", null, false);
    refreshAllDashboards();

}


function rejectRequest(id) {

    const session = requireCollectorSession();
    if (!session) return;

    const requests = getRequests();
    const currentCollectorId = session.collectorId;
    const target = requests.find(req => req.id === id && req.status === "pending" && !req.collectorId);

    if (!target) {
        selectedPoolIds.delete(id);
        refreshAllDashboards();
        return;
    }

    if (!Array.isArray(target.rejectedBy)) {
        target.rejectedBy = [];
    }
    if (!target.rejectedBy.includes(currentCollectorId)) {
        target.rejectedBy.push(currentCollectorId);
    }

    selectedPoolIds.delete(id);
    handledIncomingPopupIds.add(id);
    saveRequests(requests);
    setCollectorFeedbackState("feedbackRequestRejected", null, false);
    refreshAllDashboards();

}


function getCompletionErrorText(stateKey, languageText, errorEl) {

    const map = {
        weight: languageText.completeWeightInvalidError,
        amount: languageText.completeFinalAmountInvalidError,
        payment: languageText.completePaymentStatusError,
        capacity: formatTemplate(languageText.completeCapacityExceededError, {
            projected: errorEl && errorEl.dataset.projectedWeight ? errorEl.dataset.projectedWeight : "",
            max: MAX_CAPACITY_KG,
            kgUnit: languageText.kgUnit
        })
    };

    return map[stateKey] || "";

}


function syncCompleteModalLabels() {

    if (!completingRequestId) return;

    const modal = document.getElementById("complete-pickup-modal");
    if (!modal || modal.style.display === "none") return;

    const requests = getRequests();
    const currentCollectorId = getActiveCollectorId();
    const target = requests.find(
        req => req.id === completingRequestId && req.status === "accepted" && isAddressVisibleToCollector(req, currentCollectorId)
    );
    if (!target) {
        closeCompletePickupModal();
        return;
    }

    const languageText = getLanguageText();
    const summaryEl = document.getElementById("complete-modal-summary");
    if (summaryEl) {
        const estWeight = getRequestTotalWeight(target);
        const estPrice = getRequestTotalPrice(target);
        const locationSummary = isAddressVisibleToCollector(target, currentCollectorId)
            ? `📍 ${target.location} • ${languageText.nearLabel} ${target.landmark}`
            : `🔒 ${languageText.addressHiddenPlaceholder}`;
        summaryEl.textContent = isUnweighedRequest(target)
            ? `${locationSummary} • ${languageText.weightPendingPickupLabel}`
            : `${locationSummary} • ${languageText.customerEstLabel}: ${estWeight} ${languageText.kgUnit} (₹${estPrice})`;
    }

    document.querySelectorAll("#complete-modal-items .complete-item-row").forEach(row => {
        const material = row.dataset.material || "";
        const unitPrice = Number(row.dataset.unitPrice) || 0;
        const estWeight = Number(row.dataset.estWeight) || 0;
        const nameEl = row.querySelector(".complete-item-name");
        const hintEl = row.querySelector(".complete-item-hint");
        const inputEl = row.querySelector(".complete-weight-input");
        const displayName = getMaterialDisplayName(material, languageText);

        if (nameEl) nameEl.textContent = displayName;
        if (hintEl) {
            hintEl.textContent = estWeight > 0
                ? `${languageText.completeModalEstPrefix}: ${estWeight} ${languageText.kgUnit} • ₹${unitPrice}/${languageText.kgUnit}`
                : `₹${unitPrice}/${languageText.kgUnit}`;
        }
        if (inputEl) {
            inputEl.setAttribute("aria-label", `${displayName} (${languageText.actualWeightLabel})`);
        }
    });

    const errorEl = document.getElementById("complete-modal-error");
    if (errorEl && errorEl.dataset.state) {
        errorEl.textContent = getCompletionErrorText(errorEl.dataset.state, languageText, errorEl);
    }

    updateCompletionModalTotals();

}


function updateCompletionModalTotals() {

    const rows = Array.from(document.querySelectorAll("#complete-modal-items .complete-item-row"));
    const totalEl = document.getElementById("complete-actual-total");
    const calcEl = document.getElementById("complete-calculated-amount");
    const finalInput = document.getElementById("complete-final-amount");
    const languageText = getLanguageText();

    let totalWeight = 0;
    let totalAmount = 0;
    let hasAnyPositive = false;

    rows.forEach(row => {
        const unitPrice = Number(row.dataset.unitPrice) || 0;
        const inputEl = row.querySelector(".complete-weight-input");
        const rowEstEl = row.querySelector(".row-estimate");
        const raw = inputEl ? inputEl.value.trim() : "";
        const hasBad = Boolean(inputEl && inputEl.validity && inputEl.validity.badInput);
        const weight = raw === "" || hasBad ? NaN : Number(raw);

        if (!Number.isFinite(weight) || weight <= 0) {
            if (rowEstEl) rowEstEl.textContent = "—";
            return;
        }

        hasAnyPositive = true;
        const cleanWeight = roundWeight(weight);
        const rowAmount = round2(cleanWeight * unitPrice);
        totalWeight = roundWeight(totalWeight + cleanWeight);
        totalAmount = round2(totalAmount + rowAmount);
        if (rowEstEl) rowEstEl.textContent = `₹${rowAmount}`;
    });

    if (totalEl) totalEl.textContent = `${totalWeight} ${languageText.kgUnit}`;
    if (calcEl) calcEl.textContent = `₹${totalAmount}`;
    if (finalInput && !isFinalAmountManuallyEdited) {
        finalInput.value = hasAnyPositive ? String(totalAmount) : "";
    }

}


function openCompletePickupModal(id) {

    const session = requireCollectorSession();
    if (!session) return;

    const modal = document.getElementById("complete-pickup-modal");
    const itemsEl = document.getElementById("complete-modal-items");
    const finalInput = document.getElementById("complete-final-amount");
    const paymentSelect = document.getElementById("complete-payment-status");
    const errorEl = document.getElementById("complete-modal-error");

    if (!modal || !itemsEl) return;

    const requests = getRequests();
    const currentCollectorId = session.collectorId;
    const target = requests.find(
        req => req.id === id && req.status === "accepted" && isAddressVisibleToCollector(req, currentCollectorId)
    );
    if (!target) {
        setCollectorFeedbackState("feedbackAssignedOther", null, true);
        refreshAllDashboards();
        return;
    }

    const languageText = getLanguageText();
    const items = getRequestItems(target);
    completingRequestId = id;
    isFinalAmountManuallyEdited = false;

    itemsEl.innerHTML = items.map(item => {
        const displayName = getMaterialDisplayName(item.material, languageText);
        const hintText = Number(item.weight) > 0
            ? `${escapeHtml(languageText.completeModalEstPrefix)}: ${escapeHtml(item.weight)} ${escapeHtml(languageText.kgUnit)} • ₹${escapeHtml(item.unitPrice)}/${escapeHtml(languageText.kgUnit)}`
            : `₹${escapeHtml(item.unitPrice)}/${escapeHtml(languageText.kgUnit)}`;
        return `
            <div class="complete-item-row" data-material="${escapeHtml(item.material)}" data-unit-price="${escapeHtml(item.unitPrice)}" data-est-weight="${escapeHtml(item.weight)}">
                <div class="complete-item-info">
                    <strong class="complete-item-name">${escapeHtml(displayName)}</strong>
                    <small class="complete-item-hint">${hintText}</small>
                </div>
                <input type="number" class="weight-input complete-weight-input" step="any" inputmode="decimal"
                    placeholder="${escapeHtml(languageText.weightPlaceholder)}"
                    data-i18n-placeholder="weightPlaceholder"
                    aria-label="${escapeHtml(displayName)} (${escapeHtml(languageText.actualWeightLabel)})">
                <span class="row-estimate">—</span>
            </div>
        `;
    }).join("");

    if (finalInput) finalInput.value = "";
    if (paymentSelect) paymentSelect.value = "";
    if (errorEl) {
        errorEl.textContent = "";
        delete errorEl.dataset.state;
        delete errorEl.dataset.projectedWeight;
    }

    modal.style.display = "flex";
    syncCompleteModalLabels();

}


function closeCompletePickupModal() {

    const modal = document.getElementById("complete-pickup-modal");
    const itemsEl = document.getElementById("complete-modal-items");
    const errorEl = document.getElementById("complete-modal-error");

    completingRequestId = null;
    isFinalAmountManuallyEdited = false;
    if (itemsEl) itemsEl.innerHTML = "";
    if (errorEl) {
        errorEl.textContent = "";
        delete errorEl.dataset.state;
        delete errorEl.dataset.projectedWeight;
    }
    if (modal) modal.style.display = "none";

}


function submitCompletedPickup() {

    const session = requireCollectorSession();
    if (!session) {
        closeCompletePickupModal();
        return;
    }

    if (!completingRequestId) {
        closeCompletePickupModal();
        return;
    }

    const errorEl = document.getElementById("complete-modal-error");
    const finalInput = document.getElementById("complete-final-amount");
    const paymentSelect = document.getElementById("complete-payment-status");
    const languageText = getLanguageText();

    const rows = Array.from(document.querySelectorAll("#complete-modal-items .complete-item-row"));
    const actualItems = [];
    let hasInvalidWeight = rows.length === 0;
    let actualTotalWeight = 0;
    let calculatedAmount = 0;

    rows.forEach(row => {
        const material = row.dataset.material || "";
        const unitPrice = Number(row.dataset.unitPrice) || SCRAP_PRICES[material] || 0;
        const estimatedWeight = roundWeight(row.dataset.estWeight || 0);
        const inputEl = row.querySelector(".complete-weight-input");
        const raw = inputEl ? inputEl.value.trim() : "";
        const hasBad = Boolean(inputEl && inputEl.validity && inputEl.validity.badInput);
        const weight = raw === "" || hasBad ? NaN : Number(raw);

        if (!material || !Number.isFinite(weight) || weight <= 0) {
            hasInvalidWeight = true;
            return;
        }

        const cleanWeight = roundWeight(weight);
        const finalPrice = round2(cleanWeight * unitPrice);
        actualTotalWeight = roundWeight(actualTotalWeight + cleanWeight);
        calculatedAmount = round2(calculatedAmount + finalPrice);
        actualItems.push({
            material,
            estimatedWeight,
            actualWeight: cleanWeight,
            unitPrice,
            finalPrice
        });
    });

    if (hasInvalidWeight || actualItems.length === 0 || actualTotalWeight <= 0) {
        if (errorEl) {
            errorEl.dataset.state = "weight";
            errorEl.textContent = languageText.completeWeightInvalidError;
        }
        return;
    }

    const rawFinal = finalInput ? finalInput.value.trim() : "";
    const hasBadFinal = Boolean(finalInput && finalInput.validity && finalInput.validity.badInput);
    const parsedFinal = rawFinal === "" || hasBadFinal ? NaN : Number(rawFinal);

    if (!Number.isFinite(parsedFinal) || parsedFinal < 0) {
        if (errorEl) {
            errorEl.dataset.state = "amount";
            errorEl.textContent = languageText.completeFinalAmountInvalidError;
        }
        return;
    }

    const paymentStatus = paymentSelect ? paymentSelect.value : "";
    if (paymentStatus !== "paid" && paymentStatus !== "pending") {
        if (errorEl) {
            errorEl.dataset.state = "payment";
            errorEl.textContent = languageText.completePaymentStatusError;
        }
        return;
    }

    const requests = getRequests();
    const currentCollectorId = getActiveCollectorId();
    const target = requests.find(
        req => req.id === completingRequestId && req.status === "accepted" && isAddressVisibleToCollector(req, currentCollectorId)
    );
    if (!target) {
        closeCompletePickupModal();
        setCollectorFeedbackState("feedbackAssignedOther", null, true);
        refreshAllDashboards();
        return;
    }

    const otherAcceptedLoad = roundWeight(
        requests.reduce((sum, req) => {
            if (
                req &&
                req.id !== target.id &&
                req.status === "accepted" &&
                getAssignedCollectorId(req) === currentCollectorId
            ) {
                return sum + getRequestTotalWeight(req);
            }
            return sum;
        }, 0)
    );
    const sameTripCompletedLoad = target.tripId
        ? roundWeight(
            requests.reduce((sum, req) => {
                if (
                    req &&
                    req.id !== target.id &&
                    req.tripId === target.tripId &&
                    req.status === "completed" &&
                    getAssignedCollectorId(req) === currentCollectorId
                ) {
                    const stopWeight = isVerifiedCompletedPickup(req)
                        ? getRequestActualWeight(req)
                        : getRequestTotalWeight(req);
                    return sum + stopWeight;
                }
                return sum;
            }, 0)
        )
        : 0;
    const projectedCompletedLoad = roundWeight(otherAcceptedLoad + sameTripCompletedLoad + actualTotalWeight);

    if (projectedCompletedLoad > MAX_CAPACITY_KG) {
        if (errorEl) {
            errorEl.dataset.state = "capacity";
            errorEl.dataset.projectedWeight = String(projectedCompletedLoad);
            errorEl.textContent = formatTemplate(languageText.completeCapacityExceededError, {
                projected: projectedCompletedLoad,
                max: MAX_CAPACITY_KG,
                kgUnit: languageText.kgUnit
            });
        }
        return;
    }

    const nowMs = Date.now();
    target.status = "completed";
    target.pickupStarted = true;
    target.completedAtMs = nowMs;
    target.completedAtLabel = new Date(nowMs).toLocaleString([], {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
    target.collectionVerified = true;
    target.actualItems = actualItems;
    target.actualTotalWeight = actualTotalWeight;
    target.calculatedAmount = calculatedAmount;
    target.finalAmount = round2(parsedFinal);
    target.paymentStatus = paymentStatus;
    target.paidAtMs = paymentStatus === "paid" ? nowMs : null;

    syncTripsWithRequests(requests);
    saveRequests(requests);
    recheckUnmatchedRequests(requests);
    closeCompletePickupModal();
    setCollectorFeedbackState("feedbackRequestCompleted", null, false);
    refreshAllDashboards();

}


function completeRequest(id) {

    const session = requireCollectorSession();
    if (!session) return;

    openCompletePickupModal(id);

}


function markRequestPaid(id) {

    const session = requireCollectorSession();
    if (!session) return;

    const requests = getRequests();
    const currentCollectorId = session.collectorId;
    const target = requests.find(
        req =>
            req.id === id &&
            isVerifiedCompletedPickup(req) &&
            getRequestPaymentStatus(req) === "pending" &&
            isExplicitlyAssignedToCollector(req, currentCollectorId)
    );

    if (!target) {
        setCollectorFeedbackState("feedbackAssignedOther", null, true);
        refreshAllDashboards();
        return;
    }

    target.paymentStatus = "paid";
    target.paidAtMs = Date.now();

    saveRequests(requests);
    setCollectorFeedbackState("feedbackPaymentMarkedPaid", null, false);
    refreshAllDashboards();

}


function cancelRequest(id) {

    const session = requireCustomerSession();
    if (!session) return;

    const requests = getRequests();
    const target = requests.find(req => req.id === id);

    const message = document.getElementById("request-message");
    const languageText = getLanguageText();

    if (!target) {
        refreshAllDashboards();
        return;
    }

    if (normalizePhoneNumber(target.customerPhone) !== session.phone) {
        if (message) {
            message.style.color = "#B23A32";
            message.dataset.state = "ownershipError";
            delete message.dataset.lastEstimatedPrice;
            delete message.dataset.lastTotalWeight;
            message.textContent = languageText.authOwnershipError;
        }
        refreshAllDashboards();
        return;
    }

    if (target.status !== "unmatched" && target.status !== "pending" && target.status !== "accepted") {
        refreshAllDashboards();
        return;
    }

    if (target.status === "accepted" && isPickupStarted(target)) {
        if (message) {
            message.style.color = "#B23A32";
            message.dataset.state = "cutoff";
            delete message.dataset.lastEstimatedPrice;
            delete message.dataset.lastTotalWeight;
            message.textContent = languageText.cutoffBlockedMsg;
        }
        refreshAllDashboards();
        return;
    }

    target.status = "cancelled";
    target.collectorId = null;
    target.tripId = null;
    target.tripOrder = null;
    target.pickupStarted = false;
    selectedPoolIds.delete(id);

    syncTripsWithRequests(requests);
    saveRequests(requests);
    recheckUnmatchedRequests(requests);

    if (message) {
        message.style.color = "#176B3A";
        message.dataset.state = "cancelled";
        delete message.dataset.lastEstimatedPrice;
        delete message.dataset.lastTotalWeight;
        message.textContent = languageText.cancelSuccess;
    }

    refreshAllDashboards();

}


// =====================================
// COLLECTOR AVAILABILITY
// =====================================

function toggleAvailability() {

    const session = requireCollectorSession();
    if (!session) return;

    collectorOnline = !collectorOnline;
    if (isDemoModeActive() && collectorOnline) {
        ensureDemoSessionSeeded();
    }
    saveCollectorOnline(collectorOnline);
    recheckUnmatchedRequests();
    syncAvailabilityButton();

    if (collectorOnline) {
        setCollectorFeedbackState("feedbackCollectorOnline", null, false);
    } else {
        setCollectorFeedbackState("feedbackCollectorOffline", null, false);
    }

    refreshAllDashboards();

}


// =====================================
// CROSS-TAB SYNC & INITIAL LOAD
// =====================================

window.addEventListener("storage", event => {

    if (isDemoModeActive()) return;

    if (
        event.key === STORAGE_KEY ||
        event.key === TRIPS_KEY ||
        event.key === COLLECTORS_KEY ||
        event.key === ONLINE_KEY ||
        event.key === BASE_LOCATION_KEY ||
        event.key === null
    ) {
        const prevBase = collectorBase;
        if (
            event.key === STORAGE_KEY ||
            event.key === TRIPS_KEY ||
            event.key === COLLECTORS_KEY ||
            event.key === null
        ) {
            lastMigratedRequestsRaw = null;
            lastMigratedTripsRaw = null;
        }
        ensureCollectorsMigrated(true);
        const authSession = readTabAuthSession();
        if (authSession && authSession.role === "collector") {
            const collectors = getCollectors();
            const matched = collectors.find(col => col.id === authSession.collectorId);
            if (matched) {
                setActiveCollectorId(matched.id);
                if (event.key === null || JSON.stringify(prevBase) !== JSON.stringify(collectorBase)) {
                    isEditingCollectorBase = false;
                }
            } else {
                clearTabAuthSession();
                activeCollectorId = "";
                collectorOnline = false;
                collectorBase = null;
                isEditingCollectorBase = false;
            }
        } else {
            activeCollectorId = "";
            collectorOnline = false;
            collectorBase = null;
            isEditingCollectorBase = false;
        }
        recheckUnmatchedRequests();
        syncViewWithSession();
        refreshAllDashboards();
    }

});


function resolveTabStartupMode() {

    let hasDemoFlag = false;
    let rawHasDemoAuth = false;

    try {
        hasDemoFlag = sessionStorage.getItem(DEMO_MODE_KEY) === "true";
        const rawAuth = sessionStorage.getItem(AUTH_SESSION_KEY);
        if (rawAuth) {
            const parsed = JSON.parse(rawAuth);
            rawHasDemoAuth = Boolean(parsed && typeof parsed === "object" && parsed.isDemo === true);
        }
    } catch {
        hasDemoFlag = false;
        rawHasDemoAuth = false;
    }

    if (hasDemoFlag !== rawHasDemoAuth) {
        clearDemoSessionStorage();
        clearTabAuthSession();
        demoLoginEnabled = false;
        return { isDemo: false, authSession: null };
    }

    const authSession = readTabAuthSession();
    if (hasDemoFlag && (!authSession || authSession.isDemo !== true)) {
        clearDemoSessionStorage();
        clearTabAuthSession();
        demoLoginEnabled = false;
        return { isDemo: false, authSession: null };
    }

    if (hasDemoFlag && authSession && authSession.isDemo === true) {
        clearPendingOtpStorage();
        stopDemoOtpCountdown();
        demoLoginEnabled = false;
        ensureDemoSessionSeeded();
        return { isDemo: true, authSession };
    }

    return { isDemo: false, authSession };

}


function initializeApp() {

    const languageSelect = document.getElementById("language");
    if (languageSelect) {
        languageSelect.addEventListener("change", handleLanguageSelectionChange);
    }
    initializeLanguagePreference();

    const authPhoneInput = document.getElementById("auth-phone-input");
    if (authPhoneInput) {
        authPhoneInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                event.preventDefault();
                sendDemoOtp();
            }
        });
    }

    const authOtpInput = document.getElementById("auth-otp-input");
    if (authOtpInput) {
        authOtpInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                event.preventDefault();
                verifyDemoOtp();
            }
        });
    }

    const materialRowsContainer = document.getElementById("material-rows");
    if (materialRowsContainer) {
        materialRowsContainer.addEventListener("change", updatePayoutPreview);
        materialRowsContainer.addEventListener("input", updatePayoutPreview);
    }

    const completeModalItems = document.getElementById("complete-modal-items");
    if (completeModalItems) {
        completeModalItems.addEventListener("input", updateCompletionModalTotals);
    }

    const completeFinalAmountInput = document.getElementById("complete-final-amount");
    if (completeFinalAmountInput) {
        completeFinalAmountInput.addEventListener("input", () => {
            isFinalAmountManuallyEdited = true;
        });
    }

    const startupState = resolveTabStartupMode();
    if (startupState.isDemo && startupState.authSession) {
        const demoSession = startupState.authSession;
        if (demoSession.role === "collector") {
            const collectors = getDemoCollectors();
            const matched = collectors.find(col => col.id === demoSession.collectorId) || collectors[0];
            if (matched) {
                setActiveCollectorId(matched.id);
            } else {
                clearDemoSessionStorage();
                clearTabAuthSession();
                activeCollectorId = "";
                collectorOnline = false;
                collectorBase = null;
            }
        } else {
            activeCollectorId = "";
            collectorOnline = false;
            collectorBase = null;
        }
    } else {
        ensureCollectorsMigrated(true);
        const authSession = startupState.authSession;
        if (authSession && authSession.role === "customer") {
            clearPendingOtpStorage();
            stopDemoOtpCountdown();
            activeCollectorId = "";
            collectorOnline = false;
            collectorBase = null;
            migrateLegacyCustomerOwnership(authSession.phone);
        } else if (authSession && authSession.role === "collector") {
            clearPendingOtpStorage();
            stopDemoOtpCountdown();
            const collectors = getCollectors();
            const matched = collectors.find(col => col.id === authSession.collectorId);
            if (matched) {
                setActiveCollectorId(matched.id);
            } else {
                clearTabAuthSession();
                activeCollectorId = "";
                collectorOnline = false;
                collectorBase = null;
            }
        } else {
            activeCollectorId = "";
            collectorOnline = false;
            collectorBase = null;
        }
    }

    recheckUnmatchedRequests();
    syncMaterialRowButtons();
    changeLanguage();
    syncViewWithSession();
    if (!isDemoModeActive() && !readTabAuthSession()) {
        restorePendingDemoOtpUi();
    }

}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeApp);
} else {
    initializeApp();
}

