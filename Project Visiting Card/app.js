/* ==========================================================================
   கற்பகம் boutique — BILINGUAL (EN / தமிழ்), FULL-SCALE DOLL, RACK & TIMELINE
   ========================================================================== */

// ==================== PRIVACY-PROTECTED CONTACT & PREFERENCES ENGINE ====================
const PRIVACY_STORAGE_KEY = "katpagam_privacy_v1";
const DEFAULT_PRIVACY = {
  acknowledged: false,
  rememberPrefs: true,
  saveMemories: true,
  confirmExternal: false,
  allowClipboard: false
};

let privacySettings = { ...DEFAULT_PRIVACY };
try {
  const rawPriv = localStorage.getItem(PRIVACY_STORAGE_KEY);
  if (rawPriv) privacySettings = { ...DEFAULT_PRIVACY, ...JSON.parse(rawPriv) };
} catch {
  privacySettings = { ...DEFAULT_PRIVACY };
}

function persistPrivacySettings() {
  try {
    localStorage.setItem(PRIVACY_STORAGE_KEY, JSON.stringify(privacySettings));
  } catch {
    // Ignore storage quota issues
  }
}

// Bot-resistant runtime contact resolvers (no raw boutique phone number printed in HTML/DOM)
const _waQrToken = ["W54B", "E5J3", "2V6IP1"].join("");
const _smsBytes = [43, 57, 52, 55, 54, 53, 52, 50, 53, 56, 56, 57];

function resolveProtectedPhone() {
  return String.fromCharCode(..._smsBytes);
}

function maybeCopyToClipboard(text) {
  if (privacySettings.allowClipboard && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
}

function confirmExternalAction(channelLabel) {
  if (!privacySettings.confirmExternal) return true;
  return window.confirm(t("priv_confirm_prompt").replace("{channel}", channelLabel));
}

function openWhatsAppInquiry(messageText) {
  if (!confirmExternalAction("WhatsApp")) return null;
  const url = `https://wa.me/qr/${_waQrToken}?text=${encodeURIComponent(messageText)}`;
  maybeCopyToClipboard(messageText);
  window.open(url, "_blank", "noopener,noreferrer");
  return url;
}

function openSmsInquiry(messageText) {
  if (!confirmExternalAction("SMS")) return null;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const sep = isIOS ? "&" : "?";
  const url = `sms:${resolveProtectedPhone()}${sep}body=${encodeURIComponent(messageText)}`;
  maybeCopyToClipboard(messageText);
  window.location.href = url;
  return url;
}

function openPrivateCall() {
  if (!confirmExternalAction(t("priv_channel_call"))) return;
  window.location.href = `tel:${resolveProtectedPhone()}`;
}

// ==================== 1. BILINGUAL I18N DICTIONARY (EN + தமிழ்) ====================
const I18N = {
  en: {
    page_title: "கற்பகம் boutique — Timeless Indian Sarees",
    nav_boutique: "Boutique",
    nav_collections: "Collections",
    nav_story: "Our Story",
    nav_contact: "Contact",
    btn_saved: "Saved",
    btn_book_styling: "Book Styling",
    hero_eyebrow: "HERITAGE & EVERYDAY GRACE · EST. 2024",
    hero_title: "Woven silk,<br /><em>draped in grace</em>",
    look_prefix: "LOOK",
    spec_fabric: "Fabric",
    spec_weave: "Weave",
    spec_origin: "Origin",
    spec_weave_craft: "Weave Craft",
    spec_origin_cluster: "Origin Cluster",
    spec_drape_feel: "Drape Feel",
    spec_blouse_pairing: "Blouse Pairing",
    spec_care_guide: "Care Guide",
    btn_inquire_drape: "Inquire About Drape",
    btn_inspect_weave: "Inspect Weave",
    stage_full_view: "Full View",
    stage_drape_zoom: "Drape Zoom",
    stage_signature_look: "Signature Look",
    stage_hint: "Move cursor for gentle 3D tilt · Swipe left or right to change saree",
    stage_hint_zoom: "Move cursor over the saree to pan & inspect weave · Click Full View to reset",
    picker_heading: "DRAPE COLLECTION",
    filter_all: "All",
    filter_silks: "Silks",
    filter_daily: "Daily",
    swipe_caption: "SWIPE OR PRESS ← / → TO DRAPE",
    scroll_explore: "Explore Rack",
    rack_eyebrow: "CURATED ARCHIVE · INTERACTIVE RACK",
    rack_title: "Six signature drapes,<br /><em>hanging on the rack</em>",
    tab_all: "All Drapes",
    tab_silk: "Bridal & Festive",
    tab_daily: "Everyday Handloom",
    rack_mode_default: "ON THE RACK · CLICK OR SWIPE ANY HANGER",
    rack_mode_inspect: "INSPECTION VIEW · FLIP TO VIEW ORNATE ZARI PALLU",
    rack_back_btn: "← Back to the rack",
    rack_front: "Front Drape",
    rack_back: "Pallu & Tassels (Back)",
    rack_takeoff: "Take Off & Turn Around",
    rack_turn_around: "Turn Saree Around ↻",
    rack_preview_doll: "Preview on Doll ↑",
    rack_macro_link: "Inspect Macro Weave →",
    rack_inquire_link: "Inquire About Drape →",
    rack_footer_caption: "CLICK ANY HANGING DRAPE OR DRAG ACROSS THE RACK",
    rack_in_prefix: "in",
    story_eyebrow: "SINCE 2024 · OUR HERITAGE",
    story_title: "Our journey,<br /><em>threaded in time</em>",
    story_lead:
      "கற்பகம் boutique began as a dream in 2024 to bring authentic Indian weaves—both celebratory bridal silks and breathable everyday drapes—under one serene roof, culminating in our grand opening in 2026.",
    pillar1_title: "Direct Loom Partnerships",
    pillar1_desc: "Sourced directly from master weaving clusters across Kanchipuram, Varanasi, and southern handloom guilds.",
    pillar2_title: "Bridal to Everyday",
    pillar2_desc: "Heirloom zari borders for sacred ceremonies alongside featherlight cottons and linens for effortless daily wear.",
    pillar3_title: "Personal Draping Salon",
    pillar3_desc: "Thoughtful blouse pairing, custom styling consultations, and our interactive digital lookbook experience.",
    frame_cap_left: "Handpicked Bridal Silks & Everyday Handlooms",
    timeline_eyebrow: "MILESTONES · MOVE CURSOR ACROSS TIME",
    timeline_heading: "From Loom Research to Grand Opening",
    timeline_hover_hint: "Hover any year to explore memories",
    node_2024: "The Vision",
    node_2025: "First Collection",
    node_2026: "Grand Opening",
    memories_note: "Hover a memory frame to lift · Click any slot to upload your boutique photo",
    memory_add_later: "+ Add Photo Later",
    memory_upload_hover: "Upload Memory",
    memory_view_hover: "View Memory",
    upload_year_tpl: "Upload {year} Memory Photo",
    memory_badge_tpl: "{year} MEMORY · {date}",
    contact_eyebrow: "VISIT OR WRITE TO US",
    contact_title: "Let's find your<br /><em>next drape</em>",
    contact_lead:
      "Whether you are preparing for a wedding ceremony or refreshing your everyday saree wardrobe, our boutique stylists are delighted to assist you in person, over WhatsApp, or via normal message.",
    salon_hours_badge: "Open Daily · 8:00 AM – 6:00 PM",
    salon_private_line: "Private Direct Call",
    detail_boutique: "Boutique",
    detail_address: "Address",
    detail_address_val: "No 14/1, Dewala Street, Badulla",
    detail_contact_no: "Direct Line",
    detail_contact_protected: "Protected · Tap to Call →",
    detail_hours: "Opening Hours",
    detail_hours_val: "8:00 AM – 6:00 PM",
    detail_collections: "Collections",
    detail_collections_val: "All type Saree items",
    detail_whatsapp: "WhatsApp",
    detail_whatsapp_cta: "Direct WhatsApp Inquiry →",
    detail_sms: "Normal Message",
    detail_sms_cta: "Send Private SMS →",
    detail_email: "Email",
    wa_quick_label: "WhatsApp",
    form_heading: "Private Styling & Inquiry",
    form_sub: "Send your inquiry directly via WhatsApp or Normal Message (SMS). Your details are never stored on our servers.",
    form_name: "Full Name",
    form_name_ph: "Your name",
    form_phone: "Your Contact Number (Optional)",
    form_phone_ph: "Optional — for callback only",
    form_interest: "Occasion / Interest",
    opt_silk: "Special Occasion & Bridal Silk",
    opt_daily: "Day-to-Day Cotton & Linen Sarees",
    opt_visit: "Store Visit & Styling Appointment",
    opt_video: "WhatsApp / Message Consultation",
    form_drape: "Selected Drape",
    opt_any_drape: "Open to Recommendations",
    form_message: "Message & Preferences",
    form_message_ph: "Share your preferred colors, fabrics, wedding date, or blouse styling notes...",
    privacy_form_consent: "My inquiry is sent directly from my device to கற்பகம் boutique and is not stored on external servers.",
    form_submit_wa: "Send via WhatsApp",
    form_submit_sms: "Normal Message (SMS)",
    inquiry_dual_note: "Boutique phone numbers are kept hidden for privacy.",
    btn_privacy_settings: "Privacy Settings",
    privacy_eyebrow: "PRIVACY & PROTECTION",
    privacy_title: "Privacy Settings",
    privacy_intro: "கற்பகம் boutique respects your privacy. No analytics trackers, no third-party ad cookies, and boutique phone numbers stay hidden from public scraping.",
    priv_essential_title: "Essential Protection & Hidden Numbers",
    priv_essential_desc: "Zero tracking scripts, no-referrer links, and bot-protected boutique phone routing.",
    priv_always_on: "Always On",
    priv_prefs_title: "Remember Language Preference",
    priv_prefs_desc: "Saves your Tamil / English choice locally in this browser only.",
    priv_memories_title: "Save Timeline Memory Uploads Locally",
    priv_memories_desc: "Keep uploaded timeline photos on this device (turn off for session-only previews).",
    priv_confirm_title: "Confirm Before Opening Call / SMS / WhatsApp",
    priv_confirm_desc: "Ask for confirmation before launching external phone or messaging apps.",
    priv_clipboard_title: "Allow Clipboard Copy on Inquiry",
    priv_clipboard_desc: "Off by default. Enable only if you want your inquiry text copied as a backup.",
    priv_clear_btn: "Clear All Local Data",
    priv_save_btn: "Save Preferences",
    priv_saved_msg: "Your privacy preferences have been saved locally.",
    priv_cleared_msg: "All local browser data (language, saved shortlist & uploaded previews) has been cleared.",
    priv_confirm_prompt: "Open {channel} to connect directly with கற்பகம் boutique?",
    priv_channel_call: "Phone Call",
    privacy_banner_text: "Zero tracking · Hidden phone numbers · Your data stays strictly on your device.",
    privacy_banner_ok: "Got It",
    footer_meta_line: "All type Saree items · 8:00 AM – 6:00 PM",
    footer_copy: "© 2026 கற்பகம் boutique. Crafted with heritage & grace.",
    modal_loupe_badge: "MACRO WEAVE & ZARI BORDER",
    modal_inquire: "Inquire About This Saree",
    modal_preview_doll: "Preview on Doll",
    drawer_eyebrow: "YOUR CURATION",
    drawer_title: "Saved Drapes",
    drawer_inquire: "Inquire About Saved Drapes",
    drawer_empty_1: "You haven't saved any drapes yet.",
    drawer_empty_2: "Tap the heart icon on any saree to build your personal shortlist.",
    drawer_view_btn: "View",
    lightbox_replace: "Replace Photo",
    lightbox_reset: "Reset Slot",
    inquire_msg_tpl: "Hello கற்பகம் boutique, I am interested in the {name} ({fabric}). Please share availability and styling details.",
    wishlist_msg_tpl: "I would love to view and inquire about my saved கற்பகம் boutique drapes: {list}.",
    form_success_tpl: "<strong>WhatsApp opened for {name}!</strong><br/>Your inquiry for <em>{drape}</em> ({interest}) is ready to send to கற்பகம் boutique. <a href=\"{url}\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"detail-link\">Click here if WhatsApp did not open &rarr;</a>",
    form_sms_success_tpl: "<strong>Private SMS ready for {name}!</strong><br/>Your inquiry for <em>{drape}</em> is ready to send via your Messages app. <a href=\"{url}\" class=\"detail-link\">Tap here to open SMS app &rarr;</a>"
  },
  ta: {
    page_title: "கற்பகம் boutique — காலத்தால் அழியாத இந்தியப் புடவைகள்",
    nav_boutique: "கடையகம்",
    nav_collections: "சேகரிப்பு",
    nav_story: "எமது பயணம்",
    nav_contact: "தொடர்பு",
    btn_saved: "சேமிப்பு",
    btn_book_styling: "முன்பதிவு",
    hero_eyebrow: "பாரம்பரியம் & அன்றாட நளினம் · 2024 முதல்",
    hero_title: "நெய்த பட்டு,<br /><em>நளினத்தின் அழகு</em>",
    look_prefix: "தோற்றம்",
    spec_fabric: "துணி வகை",
    spec_weave: "நெசவு",
    spec_origin: "பிறப்பிடம்",
    spec_weave_craft: "நெசவு கலை",
    spec_origin_cluster: "நெசவு ஊர்",
    spec_drape_feel: "அணியும் உணர்வு",
    spec_blouse_pairing: "ரவிக்கை இணைப்பு",
    spec_care_guide: "பராமரிப்பு",
    btn_inquire_drape: "விசாரிக்கவும்",
    btn_inspect_weave: "நெசவு காண்க",
    stage_full_view: "முழு தோற்றம்",
    stage_drape_zoom: "நெருக்கப் பார்வை",
    stage_signature_look: "அசல் தோற்றம்",
    stage_hint: "3D சாய்விற்கு மவுஸை நகர்த்தவும் · புடவை மாற்ற இழுக்கவும்",
    stage_hint_zoom: "சேலையை நெருக்கமாக காண மவுஸை நகர்த்தவும் · மீள முழு தோற்றம் கிளிக் செய்க",
    picker_heading: "புடவை சேகரிப்பு",
    filter_all: "அனைத்தும்",
    filter_silks: "பட்டு",
    filter_daily: "தினசரி",
    swipe_caption: "புடவை மாற்ற இழுக்கவும் அல்லது ← / → அழுத்தவும்",
    scroll_explore: "ரேக் காண்க",
    rack_eyebrow: "தேர்ந்தெடுத்த சேகரிப்பு · ஊடாடும் ரேக்",
    rack_title: "ஆறு தனித்துவ புடவைகள்,<br /><em>ரேக்கில் அழகாகத் தொங்கும்</em>",
    tab_all: "அனைத்து புடவைகள்",
    tab_silk: "விழாப் பட்டு",
    tab_daily: "தினசரி கைத்தறி",
    rack_mode_default: "ரேக்கில் உள்ளது · எந்தப் புடவையையும் கிளிக் செய்யவும்",
    rack_mode_inspect: "நெருக்கப் பார்வை · பின்புற முந்தானையைத் திருப்பிப் பார்க்கவும்",
    rack_back_btn: "← மீண்டும் ரேக்கிற்கு",
    rack_front: "முன்புற மடிப்பு",
    rack_back: "முந்தானை (பின்புறம்)",
    rack_takeoff: "எடுத்து திருப்பிப் பார்க்க",
    rack_turn_around: "புடவையைத் திருப்புக ↻",
    rack_preview_doll: "பொம்மையில் காண்க ↑",
    rack_macro_link: "நுண் நெசவு காண்க →",
    rack_inquire_link: "விசாரிக்கவும் →",
    rack_footer_caption: "ரேக்கில் உள்ள புடவையை கிளிக் செய்யவும் அல்லது இழுக்கவும்",
    rack_in_prefix: "வகை:",
    story_eyebrow: "2024 முதல் · எமது பாரம்பரியம்",
    story_title: "எமது பயணம்,<br /><em>காலத்தில் நெய்யப்பட்டது</em>",
    story_lead:
      "திருமணப் பட்டுப் புடவைகள் மற்றும் அன்றாட காற்றோட்டமான கைத்தறிப் புடவைகள் இரண்டையும் ஒரே அமைதியான கூரையின் கீழ் கொண்டு வரும் கனவாக 2024-இல் தொடங்கிய கற்பகம் boutique, 2026-இல் பிரம்மாண்டமாகத் திறக்கப்பட்டது.",
    pillar1_title: "நேரடி நெசவாளர் கூட்டாண்மை",
    pillar1_desc: "காஞ்சிபுரம், வாரணாசி மற்றும் தென்னிந்திய பாரம்பரிய நெசவாளர்களிடமிருந்து நேரடியாகத் தேர்ந்தெடுக்கப்பட்டவை.",
    pillar2_title: "திருமணம் முதல் தினசரி வரை",
    pillar2_desc: "விழாக்களுக்கான பரம்பரை சரிகைப் பட்டுகள் மற்றும் தினசரி அணிய எளிதான மென்மையான பருத்தி, லினன் புடவைகள்.",
    pillar3_title: "தனிப்பட்ட அலங்கார ஆலோசனை",
    pillar3_desc: "பொருத்தமான ரவிக்கை தேர்வு, தனிப்பட்ட அலங்கார ஆலோசனை மற்றும் நவீன டிஜிட்டல் புடவைப் பார்வை.",
    frame_cap_left: "அனைத்து வகையான புடவை வகைகளும்",
    timeline_eyebrow: "மைல்கற்கள் · காலவரிசையில் மவுஸை நகர்த்தவும்",
    timeline_heading: "நெசவு ஆராய்ச்சி முதல் பிரம்மாண்ட திறப்பு வரை",
    timeline_hover_hint: "நினைவுகளைக் காண ஆண்டின் மேல் மவுஸை வைக்கவும்",
    node_2024: "தொலைநோக்கு",
    node_2025: "முதல் சேகரிப்பு",
    node_2026: "பிரம்மாண்ட திறப்பு",
    memories_note: "படத்தை உயர்த்திப் பார்க்க மவுஸை வைக்கவும் · உங்கள் புகைப்படம் சேர்க்க கிளிக் செய்யவும்",
    memory_add_later: "+ படம் சேர்க்க",
    memory_upload_hover: "படம் பதிவேற்றுக",
    memory_view_hover: "படத்தைக் காண்க",
    upload_year_tpl: "{year} நினைவுப் படம் பதிவேற்ற",
    memory_badge_tpl: "{year} நினைவு · {date}",
    contact_eyebrow: "நேரில் வாருங்கள் அல்லது எழுதுங்கள்",
    contact_title: "உங்களுக்கான அடுத்த<br /><em>புடவையைத் தேர்ந்தெடுப்போம்</em>",
    contact_lead:
      "திருமண விழாவிற்குத் தயாராகிறீர்களா அல்லது அன்றாடப் புடவைத் தொகுப்பைப் புதுப்பிக்க விரும்புகிறீர்களா? நேரில், வாட்ஸ்அப் அல்லது சாதாரண குறுஞ்செய்தி மூலம் எங்கள் குழு உதவக் காத்திருக்கிறது.",
    salon_hours_badge: "திறப்பு நேரம் · காலை 8:00 – மாலை 6:00",
    salon_private_line: "தனிப்பட்ட நேரடி அழைப்பு",
    detail_boutique: "கடையகம்",
    detail_address: "முகவரி",
    detail_address_val: "இல. 14/1, தேவாலய வீதி, பதுளை",
    detail_contact_no: "நேரடி தொடர்பு",
    detail_contact_protected: "பாதுகாக்கப்பட்டது · அழைக்க தட்டவும் →",
    detail_hours: "திறப்பு நேரம்",
    detail_hours_val: "காலை 8:00 – மாலை 6:00",
    detail_collections: "சேகரிப்புகள்",
    detail_collections_val: "அனைத்து வகையான புடவை வகைகளும்",
    detail_whatsapp: "வாட்ஸ்அப்",
    detail_whatsapp_cta: "நேரடி வாட்ஸ்அப் விசாரணை →",
    detail_sms: "சாதாரண செய்தி",
    detail_sms_cta: "தனிப்பட்ட SMS அனுப்புக →",
    detail_email: "மின்னஞ்சல்",
    wa_quick_label: "வாட்ஸ்அப்",
    form_heading: "தனிப்பட்ட ஆலோசனை & விசாரணை",
    form_sub: "வாட்ஸ்அப் அல்லது சாதாரண குறுஞ்செய்தி (SMS) மூலம் நேரடியாக அனுப்புங்கள். உங்கள் விவரங்கள் எந்த சேவையகத்திலும் சேமிக்கப்படாது.",
    form_name: "முழுப் பெயர்",
    form_name_ph: "உங்கள் பெயர்",
    form_phone: "உங்கள் எண் (விருப்பத்திற்குரியது)",
    form_phone_ph: "விருப்பம் — திரும்ப அழைக்க மட்டும்",
    form_interest: "விழா / விருப்பம்",
    opt_silk: "விசேட விழா & திருமணப் பட்டு",
    opt_daily: "அன்றாடப் பருத்தி & லினன் புடவைகள்",
    opt_visit: "நேரடி வருகை & அலங்கார முன்பதிவு",
    opt_video: "வாட்ஸ்அப் / குறுஞ்செய்தி ஆலோசனை",
    form_drape: "தேர்ந்தெடுத்த புடவை",
    opt_any_drape: "பரிந்துரைகளுக்குத் திறந்திருக்கிறேன்",
    form_message: "செய்தி & விருப்பங்கள்",
    form_message_ph: "விரும்பும் நிறங்கள், துணி வகை, திருமணத் தேதி அல்லது ரவிக்கை குறிப்புகளைப் பகிருங்கள்...",
    privacy_form_consent: "எனது விசாரணை எனது சாதனத்திலிருந்து நேரடியாக கற்பகம் boutique-க்கு அனுப்பப்படும்; வெளி சேவையகங்களில் சேமிக்கப்படாது.",
    form_submit_wa: "வாட்ஸ்அப் மூலம் அனுப்புக",
    form_submit_sms: "சாதாரண செய்தி (SMS)",
    inquiry_dual_note: "தனியுரிமைக்காக தொலைபேசி எண்கள் மறைக்கப்பட்டுள்ளன.",
    btn_privacy_settings: "தனியுரிமை அமைப்புகள்",
    privacy_eyebrow: "தனியுரிமை & பாதுகாப்பு",
    privacy_title: "தனியுரிமை அமைப்புகள்",
    privacy_intro: "கற்பகம் boutique உங்கள் தனியுரிமையை மதிக்கிறது. எவ்வித கண்காணிப்பு குக்கீகளும் இல்லை; தொலைபேசி எண்கள் பொதுப் பார்வையிலிருந்து பாதுகாக்கப்படுகின்றன.",
    priv_essential_title: "அடிப்படைப் பாதுகாப்பு & எண் மறைப்பு",
    priv_essential_desc: "கண்காணிப்பு ஸ்கிரிப்ட்கள் இல்லை, no-referrer பாதுகாப்பு மற்றும் மறைக்கப்பட்ட நேரடித் தொடர்பு.",
    priv_always_on: "எப்போதும் செயலில்",
    priv_prefs_title: "மொழித் தேர்வை நினைவில் வை",
    priv_prefs_desc: "உங்கள் தமிழ் / ஆங்கில மொழித் தேர்வை இந்த உலாவியில் மட்டும் சேமிக்கும்.",
    priv_memories_title: "நினைவுப் படங்களை சாதனத்தில் சேமி",
    priv_memories_desc: "பதிவேற்றிய காலவரிசைப் படங்களை இச்சாதனத்தில் வைத்திருக்க (முடக்கினால் தற்காலிகப் பார்வை மட்டும்).",
    priv_confirm_title: "அழைப்பு / SMS / வாட்ஸ்அப் திறப்பதற்கு முன் உறுதிசெய்க",
    priv_confirm_desc: "வெளி அழைப்பு அல்லது செய்தி செயலியைத் திறப்பதற்கு முன் அனுமதி கேட்கும்.",
    priv_clipboard_title: "விசாரணை நகலெடுப்பு அனுமதி (Clipboard)",
    priv_clipboard_desc: "இயல்பாக முடக்கப்பட்டுள்ளது. தேவைப்பட்டால் மட்டும் இயக்கவும்.",
    priv_clear_btn: "அனைத்து தரவையும் அழிக்க",
    priv_save_btn: "அமைப்புகளைச் சேமி",
    priv_saved_msg: "உங்கள் தனியுரிமை அமைப்புகள் வெற்றிகரமாகச் சேமிக்கப்பட்டன.",
    priv_cleared_msg: "இந்த உலாவியில் சேமிக்கப்பட்ட அனைத்து தரவுகளும் அழிக்கப்பட்டன.",
    priv_confirm_prompt: "கற்பகம் boutique-உடன் தொடர்பு கொள்ள {channel} திறக்கவா?",
    priv_channel_call: "தொலைபேசி அழைப்பு",
    privacy_banner_text: "கண்காணிப்பு இல்லை · மறைக்கப்பட்ட தொலைபேசி எண்கள் · உங்கள் தரவு உங்கள் சாதனத்தில் மட்டுமே.",
    privacy_banner_ok: "புரிந்தது",
    footer_meta_line: "அனைத்து வகையான புடவை வகைகளும் · காலை 8:00 – மாலை 6:00",
    footer_copy: "© 2026 கற்பகம் boutique. பாரம்பரியமும் நளினமும் இணைந்த படைப்பு.",
    modal_loupe_badge: "நுண் நெசவு & சரிகைக் கரை",
    modal_inquire: "இந்தப் புடவையை விசாரிக்க",
    modal_preview_doll: "பொம்மையில் காண்க",
    drawer_eyebrow: "உங்கள் தேர்வு",
    drawer_title: "சேமித்த புடவைகள்",
    drawer_inquire: "சேமித்த புடவைகளை விசாரிக்க",
    drawer_empty_1: "நீங்கள் இன்னும் எந்தப் புடவையையும் சேமிக்கவில்லை.",
    drawer_empty_2: "பிடித்த புடவைகளைத் தொகுக்க இதயச் சின்னத்தை அழுத்தவும்.",
    drawer_view_btn: "காண்க",
    lightbox_replace: "படத்தை மாற்றுக",
    lightbox_reset: "நீக்குக",
    inquire_msg_tpl: "வணக்கம் கற்பகம் boutique, {name} ({fabric}) புடவை குறித்து அறிந்து கொள்ள விரும்புகிறேன். இருப்பு மற்றும் ஆலோசனை விவரங்களைப் பகிரவும்.",
    wishlist_msg_tpl: "நான் சேமித்துள்ள கற்பகம் boutique புடவைகள் குறித்து விசாரிக்க விரும்புகிறேன்: {list}.",
    form_success_tpl: "<strong>{name}, வாட்ஸ்அப் திறக்கப்பட்டது!</strong><br/><em>{drape}</em> ({interest}) குறித்த உங்கள் விசாரணை கற்பகம் boutique-க்கு அனுப்பத் தயாராக உள்ளது. <a href=\"{url}\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"detail-link\">வாட்ஸ்அப் திறக்கவில்லையெனில் இங்கே கிளிக் செய்க &rarr;</a>",
    form_sms_success_tpl: "<strong>{name}, தனிப்பட்ட SMS தயாரானது!</strong><br/><em>{drape}</em> குறித்த விசாரணை உங்கள் செய்திச் செயலியில் தயாராக உள்ளது. <a href=\"{url}\" class=\"detail-link\">SMS செயலியைத் திறக்க இங்கே தட்டவும் &rarr;</a>"
  }
};

let currentLang = "ta";
try {
  const savedLang = localStorage.getItem("katpagam_lang");
  if (savedLang === "ta" || savedLang === "en") currentLang = savedLang;
} catch {
  currentLang = "ta";
}

function t(key) {
  return I18N[currentLang][key] ?? I18N.en[key] ?? key;
}

// ==================== 2. BILINGUAL SAREE COLLECTION DATA ====================
const SAREES = [
  {
    id: 1,
    number: "01",
    category: "silk",
    baseColor: "#8E1B2C",
    secondaryColor: "#6B1120",
    borderColor: "#DFB563",
    accentThread: "#F6DDA0",
    auraRgba: "rgba(142, 27, 44, 0.14)",
    pattern: "zari_dots",
    en: {
      name: "Kanchipuram Crimson",
      subtitle: "Bridal Silk · Gold Zari",
      occasion: "Special Occasion",
      desc: "Rich bridal mulberry silk woven with traditional temple zari borders and delicate gold buttis, tailored for weddings and grand festive occasions.",
      fabric: "Pure Mulberry Silk",
      weave: "Korvai Temple Zari",
      origin: "Kanchipuram",
      weight: "Heirloom Bridal Weight",
      blouseNote: "Deep wine silk with woven gold cuff border",
      care: "Dry clean only; store wrapped in unbleached muslin"
    },
    ta: {
      name: "காஞ்சிபுரம் அரக்குப் பட்டு",
      subtitle: "திருமணப் பட்டு · தங்க சரிகை",
      occasion: "விசேட நிகழ்வு",
      desc: "பாரம்பரிய கோவில் கோபுர சரிகைக் கரையும் நுணுக்கமான தங்க புட்டாக்களும் நெய்யப்பட்ட தூய திருமண மல்பெரி பட்டுப் புடவை.",
      fabric: "தூய மல்பெரி பட்டு",
      weave: "கோர்வை கோவில் சரிகை",
      origin: "காஞ்சிபுரம்",
      weight: "பாரம்பரிய திருமண எடை",
      blouseNote: "தங்க சரிகைக் கரையுடன் ஆழ்ந்த அரக்குப் பட்டு ரவிக்கை",
      care: "உலர் சலவை மட்டும்; மஸ்லின் துணியில் சுற்றிப் பாதுகாக்கவும்"
    }
  },
  {
    id: 2,
    number: "02",
    category: "silk",
    baseColor: "#145A64",
    secondaryColor: "#0C3D45",
    borderColor: "#D6AE60",
    accentThread: "#F3D79B",
    auraRgba: "rgba(20, 90, 100, 0.15)",
    pattern: "checks",
    en: {
      name: "Royal Peacock Silk",
      subtitle: "Festive Weave · Checks",
      occasion: "Special Occasion",
      desc: "Deep peacock teal paired with antique gold kattam checks, crafted to catch candlelight and shimmer gracefully across evening receptions.",
      fabric: "Pure Kanchipuram Silk",
      weave: "Antique Gold Kattam",
      origin: "Kanchipuram",
      weight: "Medium Festive Drape",
      blouseNote: "Midnight peacock silk with antique zari trim",
      care: "Dry clean only; refold periodically along opposite creases"
    },
    ta: {
      name: "மயில் நீல அரசப் பட்டு",
      subtitle: "விழா நெசவு · கட்டம்",
      occasion: "விசேட நிகழ்வு",
      desc: "ஆழ்ந்த மயில் நீல நிறத்தில் பழமை வாய்ந்த தங்கக் கட்டம் நெய்யப்பட்ட, மாலை வரவேற்பு ஒளியில் மின்னும் அழகிய பட்டுப் புடவை.",
      fabric: "தூய காஞ்சிபுரம் பட்டு",
      weave: "பழைய தங்கக் கட்டம்",
      origin: "காஞ்சிபுரம்",
      weight: "மிதமான விழா மடிப்பு",
      blouseNote: "தங்க சரிகை விளிம்புடன் ஆழ்ந்த மயில் நீல ரவிக்கை",
      care: "உலர் சலவை மட்டும்; அடிக்கடி மடிப்பு மாற்றி வைக்கவும்"
    }
  },
  {
    id: 3,
    number: "03",
    category: "daily",
    baseColor: "#D17A22",
    secondaryColor: "#B35E14",
    borderColor: "#5C2018",
    accentThread: "#E6B65C",
    auraRgba: "rgba(209, 122, 34, 0.14)",
    pattern: "temple_stripes",
    en: {
      name: "Saffron Temple Cotton",
      subtitle: "Handloom · Daily Comfort",
      occasion: "Day-to-Day Wear",
      desc: "Breathable pure handloom cotton draped in warm saffron marigold tones with crisp maroon gopuram temple motifs for effortless daily grace.",
      fabric: "100% Handloom Cotton",
      weave: "Gopuram Temple Border",
      origin: "Coimbatore & Chettinad",
      weight: "Airy Breathable Drape",
      blouseNote: "Contrast maroon cotton with subtle saffron piping",
      care: "Gentle cold hand wash separately; shade dry"
    },
    ta: {
      name: "குங்குமப் பூ கோவில் பருத்தி",
      subtitle: "கைத்தறி · அன்றாட சுகம்",
      occasion: "தினசரி அணிதல்",
      desc: "இனிமையான குங்குமப் பூ நிறத்தில் அரக்கு கோபுரக் கரையுடன் நெய்யப்பட்ட, அன்றாட அணிதலுக்கு ஏற்ற காற்றோட்டமான தூய கைத்தறிப் பருத்திப் புடவை.",
      fabric: "100% கைத்தறிப் பருத்தி",
      weave: "கோபுரக் கரை நெசவு",
      origin: "கோவை & செட்டிநாடு",
      weight: "காற்றோட்டமான இலகு மடிப்பு",
      blouseNote: "மெல்லிய காவி விளிம்புடன் அரக்குப் பருத்தி ரவிக்கை",
      care: "குளிர் நீரில் தனியாக மென்மையாகத் துவைத்து நிழலில் உலர்த்தவும்"
    }
  },
  {
    id: 4,
    number: "04",
    category: "silk",
    baseColor: "#185C3B",
    secondaryColor: "#0E3C26",
    borderColor: "#E1BB6C",
    accentThread: "#F8E2A8",
    auraRgba: "rgba(24, 92, 59, 0.14)",
    pattern: "floral",
    en: {
      name: "Emerald Banarasi",
      subtitle: "Brocade · Floral Buttis",
      occasion: "Special Occasion",
      desc: "Jewel-toned emerald katan silk adorned with woven floral buttis and a luminous golden pallu designed for timeless celebrations.",
      fabric: "Katan Banarasi Silk",
      weave: "Kadwa Floral Brocade",
      origin: "Varanasi",
      weight: "Lustrous Occasion Drape",
      blouseNote: "Deep emerald brocade with delicate gold zari sleeve",
      care: "Dry clean only; steam lightly from reverse side"
    },
    ta: {
      name: "மரகதப் பச்சை பனாரசி",
      subtitle: "ப்ரோகேட் · மலர் புட்டா",
      occasion: "விசேட நிகழ்வு",
      desc: "ரத்தினப் பச்சை கதான் பட்டில் மலர் புட்டாக்களும் ஒளிரும் தங்க முந்தானையும் கொண்ட காலத்தால் அழியாத கொண்டாட்டப் புடவை.",
      fabric: "கதான் பனாரசிப் பட்டு",
      weave: "கட்வா மலர் ப்ரோகேட்",
      origin: "வாரணாசி",
      weight: "மினுமினுப்பான விழா மடிப்பு",
      blouseNote: "தங்க சரிகைக் கையுடன் ஆழ்ந்த மரகத ரவிக்கை",
      care: "உலர் சலவை மட்டும்; உள்பக்கமாக நீராவி அயர்ன் செய்யவும்"
    }
  },
  {
    id: 5,
    number: "05",
    category: "daily",
    baseColor: "#C06C7A",
    secondaryColor: "#A05360",
    borderColor: "#E8D2A6",
    accentThread: "#F7EBCE",
    auraRgba: "rgba(192, 108, 122, 0.14)",
    pattern: "minimal_stripes",
    en: {
      name: "Rosewater Linen",
      subtitle: "Soft Linen · Minimal Border",
      occasion: "Day-to-Day Wear",
      desc: "Featherlight dusty rose pure linen finished with fine champagne-gold selvedge lines, curated for serene workdays and daytime gatherings.",
      fabric: "Pure Handwoven Linen",
      weave: "Minimal Zari Selvedge",
      origin: "Bhagalpur Artisans",
      weight: "Featherlight Everyday",
      blouseNote: "Dusty rose textured linen with slender gold edging",
      care: "Gentle hand wash in mild detergent; steam iron damp"
    },
    ta: {
      name: "பன்னீர் ரோஜா லினன்",
      subtitle: "மென் லினன் · மெல்லிய கரை",
      occasion: "தினசரி அணிதல்",
      desc: "மென்மையான ரோஜா நிற தூய லினனில் நுட்பமான தங்கக் கோடுகளுடன் உருவாக்கப்பட்ட, அலுவலக மற்றும் பகல் நேர நிகழ்வுகளுக்கான இலகுரகப் புடவை.",
      fabric: "தூய கைத்தறி லினன்",
      weave: "மெல்லிய சரிகை விளிம்பு",
      origin: "பாகல்பூர் கைத்தறி",
      weight: "மிக இலகுவான தினசரி அணிதல்",
      blouseNote: "மெல்லிய தங்க விளிம்புடன் ரோஜா லினன் ரவிக்கை",
      care: "மென்மையான சோப்பில் கையால் துவைத்து ஈரப்பதத்துடன் அயர்ன் செய்யவும்"
    }
  },
  {
    id: 6,
    number: "06",
    category: "daily",
    baseColor: "#F2ECE0",
    secondaryColor: "#E4DAC7",
    borderColor: "#C99B3B",
    accentThread: "#F2D48A",
    auraRgba: "rgba(201, 155, 59, 0.16)",
    pattern: "kasavu",
    en: {
      name: "Ivory Kasavu Gold",
      subtitle: "Heritage Cotton · Zari",
      occasion: "Festive & Daily",
      desc: "Classic unbleached ivory drape elevated with broad woven gold kasavu borders—an enduring South Indian symbol of serenity and heritage.",
      fabric: "Handloom Tissue Cotton",
      weave: "Traditional Kasavu Zari",
      origin: "Balaramapuram",
      weight: "Crisp Heritage Drape",
      blouseNote: "Tissue gold zari blouse or serene ivory handloom",
      care: "Gentle wash in cold water or dry clean to preserve luster"
    },
    ta: {
      name: "தந்த நிற கசவு தங்கம்",
      subtitle: "பாரம்பரிய பருத்தி · கசவு சரிகை",
      occasion: "விழா & தினசரி",
      desc: "அமைதியான தந்த வெள்ளை நிறத்தில் அகன்ற தங்கக் கசவு கரையுடன் நெய்யப்பட்ட தென்னிந்தியப் பாரம்பரியத்தின் அடையாளப் புடவை.",
      fabric: "கைத்தறி டிஷ்யூ பருத்தி",
      weave: "பாரம்பரிய கசவு சரிகை",
      origin: "பலராமபுரம்",
      weight: "நேர்த்தியான பாரம்பரிய மடிப்பு",
      blouseNote: "தங்க டிஷ்யூ சரிகை அல்லது தந்த வெள்ளை ரவிக்கை",
      care: "சரிகை பளபளப்பு நீடிக்க குளிர் நீரில் அல்லது உலர் சலவை செய்யவும்"
    }
  }
];

function sareeText(saree) {
  return saree[currentLang] || saree.en;
}

let currentIndex = 0;
let showingOriginalLook = false;
let isZoomed = false;
let pickerFilter = "all";
let galleryFilter = "all";
const savedIds = new Set();

// ==================== 3. LIGHTWEIGHT TEXTILE SWATCH PAINTER (CACHED ONCE) ====================
const swatchCache = new Map();

function getSareeSwatchCanvas(saree, size = 440) {
  const key = `${saree.id}-${size}`;
  if (swatchCache.has(key)) return swatchCache.get(key);

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const s = size / 512;

  const baseGrad = ctx.createLinearGradient(0, 0, size, size);
  baseGrad.addColorStop(0, saree.baseColor);
  baseGrad.addColorStop(0.55, saree.secondaryColor);
  baseGrad.addColorStop(1, saree.baseColor);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < size; i += Math.max(3, Math.round(4 * s))) {
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.032)" : "rgba(0,0,0,0.035)";
    ctx.fillRect(0, i, size, 1.5 * s);
  }

  function drawDiamondButti(cx, cy, r) {
    ctx.fillStyle = saree.borderColor;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r * 0.78, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r * 0.78, cy);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = saree.accentThread;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.28, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawFloralButti(cx, cy, r) {
    ctx.fillStyle = saree.borderColor;
    for (let a = 0; a < 6; a++) {
      const ang = (a / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(
        cx + Math.cos(ang) * r * 0.72,
        cy + Math.sin(ang) * r * 0.72,
        r * 0.44,
        r * 0.26,
        ang,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    ctx.fillStyle = saree.accentThread;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.25, 0, Math.PI * 2);
    ctx.fill();
  }

  const borderTopY = 398 * s;

  if (saree.pattern === "zari_dots") {
    for (let row = 0; row < 8; row++) {
      const y = (36 + row * 48) * s;
      if (y > borderTopY - 16 * s) break;
      const offsetX = row % 2 === 0 ? 0 : 28 * s;
      for (let x = 28 * s; x < size; x += 56 * s) {
        drawDiamondButti(x + offsetX, y, 7.5 * s);
      }
    }
  } else if (saree.pattern === "checks") {
    ctx.strokeStyle = saree.borderColor;
    ctx.lineWidth = 2.2 * s;
    ctx.globalAlpha = 0.65;
    for (let i = 0; i < size; i += 44 * s) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, borderTopY);
      ctx.stroke();
      if (i < borderTopY) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(size, i);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    for (let y = 22 * s; y < borderTopY - 16 * s; y += 88 * s) {
      for (let x = 22 * s; x < size; x += 88 * s) {
        drawDiamondButti(x, y, 5.2 * s);
      }
    }
  } else if (saree.pattern === "temple_stripes") {
    for (let y = 60 * s; y < borderTopY - 46 * s; y += 72 * s) {
      for (let x = 34 * s; x < size; x += 68 * s) {
        drawDiamondButti(x, y, 4.2 * s);
      }
    }
    ctx.fillStyle = saree.borderColor;
    for (let x = 0; x < size; x += 28 * s) {
      ctx.beginPath();
      ctx.moveTo(x, borderTopY + 2 * s);
      ctx.lineTo(x + 14 * s, borderTopY - 34 * s);
      ctx.lineTo(x + 28 * s, borderTopY + 2 * s);
      ctx.closePath();
      ctx.fill();
    }
  } else if (saree.pattern === "floral") {
    for (let row = 0; row < 6; row++) {
      const y = (46 + row * 64) * s;
      if (y > borderTopY - 22 * s) break;
      const offsetX = row % 2 === 0 ? 0 : 34 * s;
      for (let x = 34 * s; x < size; x += 68 * s) {
        drawFloralButti(x + offsetX, y, 10.5 * s);
      }
    }
  } else if (saree.pattern === "minimal_stripes") {
    ctx.fillStyle = saree.borderColor;
    ctx.globalAlpha = 0.72;
    for (let y = 62 * s; y < borderTopY - 20 * s; y += 68 * s) {
      ctx.fillRect(0, y, size, 2.5 * s);
      ctx.fillRect(0, y + 6 * s, size, 1 * s);
    }
    ctx.globalAlpha = 1;
  } else if (saree.pattern === "kasavu") {
    ctx.fillStyle = "rgba(201, 155, 59, 0.16)";
    for (let y = 40 * s; y < borderTopY - 32 * s; y += 48 * s) {
      ctx.fillRect(0, y, size, 1.4 * s);
    }
    ctx.fillStyle = "#1E563B";
    ctx.fillRect(0, borderTopY - 14 * s, size, 4 * s);
    ctx.fillStyle = saree.borderColor;
    ctx.fillRect(0, borderTopY - 8 * s, size, 4 * s);
  }

  const borderGrad = ctx.createLinearGradient(0, borderTopY, 0, size);
  borderGrad.addColorStop(0, saree.borderColor);
  borderGrad.addColorStop(0.45, saree.accentThread);
  borderGrad.addColorStop(0.85, saree.borderColor);
  borderGrad.addColorStop(1, saree.secondaryColor);
  ctx.fillStyle = borderGrad;
  ctx.fillRect(0, borderTopY, size, size - borderTopY);

  ctx.fillStyle = saree.secondaryColor;
  ctx.fillRect(0, borderTopY + 12 * s, size, 6 * s);
  ctx.fillRect(0, borderTopY + 22 * s, size, 2.5 * s);
  ctx.fillRect(0, borderTopY + 86 * s, size, 5 * s);

  for (let x = 14 * s; x < size; x += 28 * s) {
    const cy = borderTopY + 54 * s;
    ctx.fillStyle = saree.secondaryColor;
    ctx.beginPath();
    ctx.moveTo(x, cy - 13 * s);
    ctx.lineTo(x + 10 * s, cy);
    ctx.lineTo(x, cy + 13 * s);
    ctx.lineTo(x - 10 * s, cy);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = saree.accentThread;
    ctx.beginPath();
    ctx.arc(x, cy, 4 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  const foldGrad = ctx.createLinearGradient(0, 0, size, size * 0.55);
  foldGrad.addColorStop(0.0, "rgba(0,0,0,0.20)");
  foldGrad.addColorStop(0.20, "rgba(255,255,255,0.14)");
  foldGrad.addColorStop(0.38, "rgba(0,0,0,0.14)");
  foldGrad.addColorStop(0.56, "rgba(255,255,255,0.16)");
  foldGrad.addColorStop(0.76, "rgba(0,0,0,0.12)");
  foldGrad.addColorStop(1.0, "rgba(0,0,0,0.18)");
  ctx.fillStyle = foldGrad;
  ctx.fillRect(0, 0, size, size);

  swatchCache.set(key, canvas);
  return canvas;
}

// ==================== 4. FULL-SCALE DOLL PARALLAX, FULL VIEW & FIXED DRAPE ZOOM ====================
const dollStage = document.getElementById("doll-stage");
const dollFrame = document.getElementById("doll-showcase-frame");
const dollZoomLayer = document.getElementById("doll-zoom-layer");
const dollTiltRig = document.getElementById("doll-tilt-rig");
const dollImages = document.querySelectorAll(".doll-img");
const stageHintEl = document.getElementById("stage-hint");

let targetTiltY = 0;
let targetTiltX = 0;
let currentTiltY = 0;
let currentTiltX = 0;
let tiltRafId = null;
let heroInView = true;

function runTiltFrame() {
  if (!heroInView || isZoomed) {
    tiltRafId = null;
    return;
  }

  const diffY = targetTiltY - currentTiltY;
  const diffX = targetTiltX - currentTiltX;

  if (Math.abs(diffY) > 0.02 || Math.abs(diffX) > 0.02) {
    currentTiltY += diffY * 0.1;
    currentTiltX += diffX * 0.1;
    dollTiltRig.style.transform = `rotateY(${currentTiltY.toFixed(2)}deg) rotateX(${currentTiltX.toFixed(2)}deg)`;
    tiltRafId = requestAnimationFrame(runTiltFrame);
  } else {
    currentTiltY = targetTiltY;
    currentTiltX = targetTiltX;
    dollTiltRig.style.transform = `rotateY(${currentTiltY.toFixed(2)}deg) rotateX(${currentTiltX.toFixed(2)}deg)`;
    tiltRafId = null;
  }
}

function wakeTiltLoop() {
  if (!tiltRafId && heroInView && !isZoomed) {
    dollTiltRig.classList.add("live-tilt");
    tiltRafId = requestAnimationFrame(runTiltFrame);
  }
}

window.addEventListener(
  "pointermove",
  (e) => {
    if (!heroInView || e.pointerType === "touch") return;
    if (isZoomed) return;
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = (e.clientY / window.innerHeight) * 2 - 1;
    targetTiltY = normX * 11;
    targetTiltX = -normY * 4.5;
    wakeTiltLoop();
  },
  { passive: true }
);

// Interactive smooth pan while in Drape Zoom mode
dollFrame.addEventListener(
  "pointermove",
  (e) => {
    if (!isZoomed || e.pointerType === "touch") return;
    const rect = dollFrame.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1..1
    const panX = (-nx * 36).toFixed(1);
    const panY = (-48 - ny * 48).toFixed(1);
    dollZoomLayer.style.setProperty("--zoom-pan-x", `${panX}px`);
    dollZoomLayer.style.setProperty("--zoom-pan-y", `${panY}px`);
  },
  { passive: true }
);

dollFrame.addEventListener("pointerleave", () => {
  if (isZoomed) {
    dollZoomLayer.style.setProperty("--zoom-pan-x", "0px");
    dollZoomLayer.style.setProperty("--zoom-pan-y", "-48px");
  }
});

const heroVisibilityObserver = new IntersectionObserver(
  (entries) => {
    heroInView = entries[0].isIntersecting;
    if (!heroInView && tiltRafId) {
      cancelAnimationFrame(tiltRafId);
      tiltRafId = null;
    }
  },
  { threshold: 0.05 }
);
heroVisibilityObserver.observe(document.getElementById("atelier"));

// Swipe Left / Right on Full-Scale Doll Stage
let swipeStartX = 0;
let isSwiping = false;

dollStage.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".stage-toolbar")) return;
  swipeStartX = e.clientX;
  isSwiping = true;
});

dollStage.addEventListener("pointerup", (e) => {
  if (!isSwiping) return;
  isSwiping = false;
  const deltaX = e.clientX - swipeStartX;
  if (Math.abs(deltaX) > 45) {
    if (deltaX < 0) selectSaree(currentIndex + 1);
    else selectSaree(currentIndex - 1);
  }
});

// Stage Toolbar Controls (Full View / Drape Zoom / Signature Look)
const viewFullBtn = document.getElementById("view-full-btn");
const viewZoomBtn = document.getElementById("view-zoom-btn");
const viewOriginalBtn = document.getElementById("view-original-btn");

function setZoomState(zoomed) {
  isZoomed = Boolean(zoomed);
  dollFrame.classList.toggle("zoomed", isZoomed);
  viewFullBtn.classList.toggle("active", !isZoomed);
  viewZoomBtn.classList.toggle("active", isZoomed);

  if (isZoomed) {
    if (tiltRafId) {
      cancelAnimationFrame(tiltRafId);
      tiltRafId = null;
    }
    dollTiltRig.classList.remove("live-tilt");
    dollTiltRig.style.transform = "rotateY(0deg) rotateX(0deg)";
    dollZoomLayer.style.setProperty("--zoom-pan-x", "0px");
    dollZoomLayer.style.setProperty("--zoom-pan-y", "-48px");
  } else {
    dollZoomLayer.style.setProperty("--zoom-pan-x", "0px");
    dollZoomLayer.style.setProperty("--zoom-pan-y", "0px");
  }

  stageHintEl.textContent = isZoomed ? t("stage_hint_zoom") : t("stage_hint");
}

viewFullBtn.addEventListener("click", () => setZoomState(false));
viewZoomBtn.addEventListener("click", () => setZoomState(true));

viewOriginalBtn.addEventListener("click", () => {
  showingOriginalLook = !showingOriginalLook;
  viewOriginalBtn.classList.toggle("active", showingOriginalLook);
  viewOriginalBtn.setAttribute("aria-pressed", String(showingOriginalLook));
  syncActiveDollImage();
});

function syncActiveDollImage() {
  const targetKey = showingOriginalLook ? "original" : String(currentIndex);
  dollImages.forEach((img) => {
    img.classList.toggle("active", img.dataset.dollIdx === targetKey);
  });
}

// ==================== 5. MODERN ANIMATED DRAPE PICKER & HERO STATE ====================
const listEl = document.getElementById("saree-selector-list");
const pickerPillBg = document.getElementById("picker-filter-pill-bg");
const pickerLiveCount = document.getElementById("picker-live-count");
const watermarkEl = document.getElementById("watermark-number");
const indexEl = document.getElementById("saree-index");
const nameEl = document.getElementById("saree-name");
const descEl = document.getElementById("saree-desc");
const occasionEl = document.getElementById("saree-occasion");
const specFabricEl = document.getElementById("spec-fabric");
const specWeaveEl = document.getElementById("spec-weave");
const specOriginEl = document.getElementById("spec-origin");
const lookMetaEl = document.getElementById("look-meta");
const auraEl = document.getElementById("atelier-aura");
const scrubTrack = document.getElementById("scrub-track");
const scrubFill = document.getElementById("scrub-fill");
const scrubThumb = document.getElementById("scrub-thumb");
const btnSaveLook = document.getElementById("btn-save-look");
const wishlistCountEl = document.getElementById("wishlist-count");

function renderSelectorList() {
  listEl.innerHTML = "";
  const filtered = SAREES.filter((s) => pickerFilter === "all" || s.category === pickerFilter);

  filtered.forEach((saree, rowIdx) => {
    const idx = SAREES.findIndex((x) => x.id === saree.id);
    const copy = sareeText(saree);
    const btn = document.createElement("button");
    btn.className = `saree-item ${idx === currentIndex ? "active" : ""}`;
    btn.dataset.sareeIdx = idx;
    btn.style.setProperty("--row-delay", `${rowIdx * 45}ms`);
    btn.innerHTML = `
      <span class="swatch-dot" style="background: linear-gradient(135deg, ${saree.baseColor} 58%, ${saree.borderColor} 100%);"></span>
      <span class="saree-item-info">
        <span class="saree-item-name">${copy.name}</span>
        <span class="saree-item-sub">${copy.subtitle}</span>
      </span>
      <span class="saree-item-tail">
        <span class="saree-item-num">${saree.number}</span>
        <span class="saree-item-arrow" aria-hidden="true">&rarr;</span>
      </span>
    `;
    btn.addEventListener("click", () => selectSaree(idx));
    listEl.appendChild(btn);
  });
}

function selectSaree(index) {
  currentIndex = (index + SAREES.length) % SAREES.length;
  const saree = SAREES[currentIndex];
  const copy = sareeText(saree);

  if (showingOriginalLook) {
    showingOriginalLook = false;
    viewOriginalBtn.classList.remove("active");
    viewOriginalBtn.setAttribute("aria-pressed", "false");
  }

  syncActiveDollImage();

  lookMetaEl.classList.add("transitioning");
  requestAnimationFrame(() => {
    watermarkEl.textContent = saree.number;
    indexEl.textContent = `${t("look_prefix")} ${saree.number} / 0${SAREES.length}`;
    if (pickerLiveCount) pickerLiveCount.textContent = `${saree.number} / 0${SAREES.length}`;
    nameEl.textContent = copy.name;
    descEl.textContent = copy.desc;
    occasionEl.textContent = copy.occasion;
    specFabricEl.textContent = copy.fabric;
    specWeaveEl.textContent = copy.weave;
    specOriginEl.textContent = copy.origin;
    setTimeout(() => lookMetaEl.classList.remove("transitioning"), 90);
  });

  auraEl.style.background = `radial-gradient(circle, ${saree.auraRgba} 0%, rgba(194, 151, 75, 0.06) 46%, transparent 72%)`;

  const maxLeft = Math.max(1, scrubTrack.clientWidth - scrubThumb.clientWidth);
  const pct = currentIndex / (SAREES.length - 1);
  scrubThumb.style.left = `${pct * maxLeft}px`;
  scrubFill.style.width = `${pct * 100}%`;
  scrubTrack.setAttribute("aria-valuenow", String(currentIndex + 1));

  syncSaveButtons();
  document.querySelectorAll(".saree-item").forEach((el) => {
    el.classList.toggle("active", Number(el.dataset.sareeIdx) === currentIndex);
  });
}

function positionPickerFilterPill() {
  if (!pickerPillBg) return;
  const activeChip = document.querySelector("[data-picker-filter].active");
  if (!activeChip) return;
  pickerPillBg.style.width = `${activeChip.offsetWidth}px`;
  pickerPillBg.style.transform = `translate3d(${activeChip.offsetLeft}px, 0, 0)`;
}

document.querySelectorAll("[data-picker-filter]").forEach((chip) => {
  chip.addEventListener("click", () => {
    pickerFilter = chip.dataset.pickerFilter;
    document.querySelectorAll("[data-picker-filter]").forEach((c) => c.classList.toggle("active", c === chip));
    positionPickerFilterPill();
    renderSelectorList();
  });
});

window.addEventListener("resize", positionPickerFilterPill, { passive: true });
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(positionPickerFilterPill);
}

document.getElementById("prev-saree").addEventListener("click", () => selectSaree(currentIndex - 1));
document.getElementById("next-saree").addEventListener("click", () => selectSaree(currentIndex + 1));

scrubTrack.addEventListener("click", (e) => {
  const rect = scrubTrack.getBoundingClientRect();
  const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  selectSaree(Math.round(ratio * (SAREES.length - 1)));
});

window.addEventListener("keydown", (e) => {
  if (e.target.matches("input, textarea, select")) return;
  if (!document.getElementById("weave-modal").hidden || !document.getElementById("wishlist-drawer").hidden || !document.getElementById("memory-lightbox").hidden || !document.getElementById("privacy-modal").hidden) {
    if (e.key === "Escape") {
      closeWeaveModal();
      closeWishlistDrawer();
      closeMemoryLightbox();
      closePrivacyModal();
    }
    return;
  }
  if (e.key === "ArrowRight") selectSaree(currentIndex + 1);
  if (e.key === "ArrowLeft") selectSaree(currentIndex - 1);
});

document.getElementById("btn-inquire-look").addEventListener("click", () => inquireAboutSaree(SAREES[currentIndex]));
document.getElementById("btn-inspect-weave").addEventListener("click", () => openWeaveModal(currentIndex));
btnSaveLook.addEventListener("click", () => toggleSaveSaree(SAREES[currentIndex].id));

// ==================== 6. INTERACTIVE BOUTIQUE SAREE RACK ====================
const rackStudioEl = document.getElementById("rack-studio");
const rackViewportEl = document.getElementById("rack-viewport");
const rackHangersLayer = document.getElementById("rack-hangers-layer");
const rackDotsEl = document.getElementById("rack-dots");
const rackDetailPanel = document.getElementById("rack-detail-panel");
const rackModeLabel = document.getElementById("rack-mode-label");
const rackReturnBtn = document.getElementById("rack-return-btn");
const rackInspectBar = document.getElementById("rack-inspect-bar");
const rackSideFrontBtn = document.getElementById("rack-side-front");
const rackSideBackBtn = document.getElementById("rack-side-back");
const rackTakeoffBtn = document.getElementById("rack-takeoff-btn");
const rackFavBtn = document.getElementById("rack-fav-btn");

let rackFilteredSarees = [...SAREES];
let rackActivePos = 0;
let rackInspectMode = false;
let rackFlipped = false;

const hangerSpriteCache = new Map();

function getHangingSareeCanvas(saree, side = "front") {
  const key = `${saree.id}-${side}`;
  if (hangerSpriteCache.has(key)) return hangerSpriteCache.get(key);

  const w = 360;
  const h = 520;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const barY = 74;
  const drapeLeft = 58;
  const drapeRight = 302;
  const drapeW = drapeRight - drapeLeft;
  const drapeBottom = side === "back" ? 464 : 482;

  ctx.save();
  const hookGrad = ctx.createLinearGradient(w * 0.44, 14, w * 0.56, 60);
  hookGrad.addColorStop(0, "#EED492");
  hookGrad.addColorStop(0.5, "#B6883A");
  hookGrad.addColorStop(1, "#6C4E1F");
  ctx.strokeStyle = hookGrad;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(w * 0.5, 29, 13, Math.PI * 0.92, Math.PI * 2.25);
  ctx.lineTo(w * 0.5, 56);
  ctx.stroke();

  const woodGrad = ctx.createLinearGradient(44, 52, 316, 86);
  woodGrad.addColorStop(0, "#4B3A30");
  woodGrad.addColorStop(0.5, "#2A201B");
  woodGrad.addColorStop(1, "#4B3A30");
  ctx.strokeStyle = woodGrad;
  ctx.lineWidth = 10;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(46, barY + 6);
  ctx.quadraticCurveTo(w * 0.5, 42, 314, barY + 6);
  ctx.stroke();

  const barGrad = ctx.createLinearGradient(42, barY, 318, barY + 12);
  barGrad.addColorStop(0, "#8B6930");
  barGrad.addColorStop(0.5, "#E7CA84");
  barGrad.addColorStop(1, "#8B6930");
  ctx.strokeStyle = barGrad;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(48, barY + 5);
  ctx.lineTo(312, barY + 5);
  ctx.stroke();
  ctx.restore();

  const swatch = getSareeSwatchCanvas(saree, 440);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(drapeLeft + 10, barY + 3);
  ctx.quadraticCurveTo(w * 0.5, barY - 2, drapeRight - 10, barY + 3);
  ctx.bezierCurveTo(drapeRight + 2, 190, drapeRight + 10, 340, drapeRight + 6, drapeBottom - 8);
  const pleatCount = 6;
  const stepX = (drapeW + 12) / pleatCount;
  for (let i = pleatCount; i >= 1; i--) {
    const x1 = drapeLeft - 6 + i * stepX;
    const x0 = drapeLeft - 6 + (i - 1) * stepX;
    const xm = (x0 + x1) * 0.5;
    ctx.quadraticCurveTo(xm, drapeBottom + 6, x0, drapeBottom - 4);
  }
  ctx.bezierCurveTo(drapeLeft - 10, 340, drapeLeft - 2, 190, drapeLeft + 10, barY + 3);
  ctx.closePath();
  ctx.clip();

  if (side === "front") {
    ctx.drawImage(swatch, 0, 20, 440, 420, drapeLeft - 12, barY - 4, drapeW + 24, drapeBottom - barY + 14);
    ctx.save();
    ctx.fillStyle = saree.secondaryColor;
    ctx.beginPath();
    ctx.moveTo(drapeLeft - 4, barY);
    ctx.lineTo(drapeLeft + 74, barY);
    ctx.lineTo(drapeLeft + 44, barY + 112);
    ctx.lineTo(drapeLeft - 8, barY + 86);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = saree.borderColor;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  } else {
    ctx.drawImage(swatch, 0, 0, 440, 360, drapeLeft - 12, barY - 4, drapeW + 24, 210);
    const palluY = 232;
    const palluH = drapeBottom - palluY + 12;
    const palluGrad = ctx.createLinearGradient(0, palluY, 0, drapeBottom);
    palluGrad.addColorStop(0, saree.borderColor);
    palluGrad.addColorStop(0.28, saree.accentThread);
    palluGrad.addColorStop(0.52, saree.secondaryColor);
    palluGrad.addColorStop(0.75, saree.borderColor);
    palluGrad.addColorStop(1, saree.accentThread);
    ctx.fillStyle = palluGrad;
    ctx.fillRect(drapeLeft - 14, palluY, drapeW + 28, palluH);

    ctx.fillStyle = saree.secondaryColor;
    for (let y = palluY + 18; y < drapeBottom - 16; y += 36) {
      ctx.fillRect(drapeLeft - 14, y, drapeW + 28, 7);
    }
    for (let row = 0; row < 4; row++) {
      const cy = palluY + 38 + row * 48;
      if (cy > drapeBottom - 22) break;
      for (let x = drapeLeft + 16; x < drapeRight - 8; x += 28) {
        ctx.fillStyle = saree.baseColor;
        ctx.beginPath();
        ctx.moveTo(x, cy - 9);
        ctx.lineTo(x + 7, cy);
        ctx.lineTo(x, cy + 9);
        ctx.lineTo(x - 7, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = saree.accentThread;
        ctx.beginPath();
        ctx.arc(x, cy, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const pleatOverlay = ctx.createLinearGradient(drapeLeft, 0, drapeRight, 0);
  pleatOverlay.addColorStop(0.0, "rgba(0,0,0,0.28)");
  pleatOverlay.addColorStop(0.11, "rgba(255,255,255,0.16)");
  pleatOverlay.addColorStop(0.22, "rgba(0,0,0,0.22)");
  pleatOverlay.addColorStop(0.35, "rgba(255,255,255,0.20)");
  pleatOverlay.addColorStop(0.49, "rgba(0,0,0,0.18)");
  pleatOverlay.addColorStop(0.64, "rgba(255,255,255,0.22)");
  pleatOverlay.addColorStop(0.78, "rgba(0,0,0,0.20)");
  pleatOverlay.addColorStop(0.90, "rgba(255,255,255,0.14)");
  pleatOverlay.addColorStop(1.0, "rgba(0,0,0,0.30)");
  ctx.fillStyle = pleatOverlay;
  ctx.fillRect(drapeLeft - 14, barY - 6, drapeW + 28, drapeBottom - barY + 24);

  const topFold = ctx.createLinearGradient(0, barY - 2, 0, barY + 34);
  topFold.addColorStop(0, "rgba(255,255,255,0.28)");
  topFold.addColorStop(0.42, "rgba(0,0,0,0.16)");
  topFold.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = topFold;
  ctx.fillRect(drapeLeft - 12, barY - 2, drapeW + 24, 38);
  ctx.restore();

  if (side === "back") {
    ctx.save();
    for (let x = drapeLeft + 8; x <= drapeRight - 8; x += 18) {
      ctx.strokeStyle = saree.borderColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, drapeBottom - 4);
      ctx.lineTo(x, drapeBottom + 24);
      ctx.stroke();

      ctx.fillStyle = saree.accentThread;
      ctx.beginPath();
      ctx.arc(x, drapeBottom + 2, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = saree.baseColor;
      ctx.beginPath();
      ctx.moveTo(x - 3, drapeBottom + 24);
      ctx.lineTo(x + 3, drapeBottom + 24);
      ctx.lineTo(x, drapeBottom + 34);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  hangerSpriteCache.set(key, canvas);
  return canvas;
}

function renderSareeRack() {
  rackFilteredSarees = SAREES.filter((s) => galleryFilter === "all" || s.category === galleryFilter);
  if (rackActivePos >= rackFilteredSarees.length) rackActivePos = 0;

  rackHangersLayer.innerHTML = "";
  rackDotsEl.innerHTML = "";

  rackFilteredSarees.forEach((saree, pos) => {
    const copy = sareeText(saree);
    const slotBtn = document.createElement("button");
    slotBtn.className = "rack-hanger-slot";
    slotBtn.dataset.rackPos = pos;
    slotBtn.setAttribute("aria-label", copy.name);

    const flipper = document.createElement("div");
    flipper.className = "hanger-flipper";

    const frontFace = document.createElement("div");
    frontFace.className = "hanger-face hanger-face-front";
    const frontClone = document.createElement("canvas");
    frontClone.width = 360;
    frontClone.height = 520;
    frontClone.getContext("2d").drawImage(getHangingSareeCanvas(saree, "front"), 0, 0);
    frontFace.appendChild(frontClone);

    const backFace = document.createElement("div");
    backFace.className = "hanger-face hanger-face-back";
    const backClone = document.createElement("canvas");
    backClone.width = 360;
    backClone.height = 520;
    backClone.getContext("2d").drawImage(getHangingSareeCanvas(saree, "back"), 0, 0);
    backFace.appendChild(backClone);

    flipper.appendChild(frontFace);
    flipper.appendChild(backFace);
    slotBtn.appendChild(flipper);

    slotBtn.addEventListener("click", () => {
      if (rackInspectMode) setRackFlip(!rackFlipped);
      else if (pos === rackActivePos) enterRackInspectMode();
      else selectRackPosition(pos);
    });

    rackHangersLayer.appendChild(slotBtn);

    const dot = document.createElement("button");
    dot.className = `rack-dot ${pos === rackActivePos ? "active" : ""}`;
    dot.setAttribute("aria-label", copy.name);
    dot.addEventListener("click", () => {
      if (rackInspectMode) exitRackInspectMode();
      selectRackPosition(pos);
    });
    rackDotsEl.appendChild(dot);
  });

  layoutRackHangers();
  updateRackDetailsPanel();
}

function layoutRackHangers() {
  const slots = rackHangersLayer.querySelectorAll(".rack-hanger-slot");
  const total = rackFilteredSarees.length;
  const vw = window.innerWidth;
  const isPhone = vw <= 480;
  const isCompact = vw <= 768;
  const stepX = isPhone ? 24 : isCompact ? 34 : 54;
  const stepY = isPhone ? 4.2 : isCompact ? 5.5 : 8.2;
  const frontOffsetX = isPhone ? -36 : isCompact ? -48 : -92;

  slots.forEach((slot, pos) => {
    const rel = (pos - rackActivePos + total) % total;
    const isActive = rel === 0;

    slot.classList.toggle("is-active", isActive);
    slot.classList.toggle("is-flipped", isActive && rackInspectMode && rackFlipped);

    if (rackInspectMode) {
      if (isActive) {
        slot.classList.remove("is-hidden-inspect");
        slot.style.zIndex = "25";
        slot.style.opacity = "1";
        slot.style.filter = "brightness(1)";
        slot.style.transform = `translate3d(0px, -12px, 0) scale(${isCompact ? 1.04 : 1.09})`;
      } else {
        slot.classList.add("is-hidden-inspect");
        slot.style.zIndex = String(10 - rel);
        slot.style.transform = `translate3d(${frontOffsetX + rel * stepX + 90}px, ${rel * stepY + 14}px, 0) scale(0.74)`;
      }
      return;
    }

    slot.classList.remove("is-hidden-inspect");
    const tx = frontOffsetX + rel * stepX;
    const ty = 8 + rel * stepY;
    const sc = Math.max(0.62, 1 - rel * 0.072);
    const bright = Math.max(0.7, 1 - rel * 0.065);
    const rotY = rel === 0 ? 0 : -11 - rel * 2.5;

    slot.style.zIndex = String(total - rel + 5);
    slot.style.opacity = String(Math.max(0.42, 1 - rel * 0.1));
    slot.style.filter = `brightness(${bright.toFixed(2)})`;
    slot.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${sc.toFixed(3)}) rotateY(${rotY}deg)`;
  });

  rackDotsEl.querySelectorAll(".rack-dot").forEach((d, i) => {
    d.classList.toggle("active", i === rackActivePos);
  });
}

function updateRackDetailsPanel() {
  const saree = rackFilteredSarees[rackActivePos];
  if (!saree) return;
  const copy = sareeText(saree);

  rackDetailPanel.classList.add("switching");
  requestAnimationFrame(() => {
    document.getElementById("rack-look-num").textContent = `${saree.number} / 0${SAREES.length}`;
    document.getElementById("rack-occasion-pill").textContent = copy.occasion;
    document.getElementById("rack-saree-title").textContent = copy.name;
    document.getElementById("rack-saree-sub").innerHTML = `<em>${t("rack_in_prefix")} ${copy.fabric}</em>`;
    document.getElementById("rack-saree-desc").textContent = copy.desc;
    document.getElementById("rack-spec-weave").textContent = copy.weave;
    document.getElementById("rack-spec-origin").textContent = copy.origin;
    document.getElementById("rack-spec-weight").textContent = copy.weight;
    document.getElementById("rack-spec-blouse").textContent = copy.blouseNote;
    rackFavBtn.classList.toggle("saved", savedIds.has(saree.id));
    setTimeout(() => rackDetailPanel.classList.remove("switching"), 110);
  });
}

function selectRackPosition(pos) {
  const total = rackFilteredSarees.length;
  rackActivePos = (pos + total) % total;
  layoutRackHangers();
  updateRackDetailsPanel();
}

function enterRackInspectMode() {
  rackInspectMode = true;
  rackFlipped = false;
  rackStudioEl.classList.add("inspect-mode");
  rackReturnBtn.hidden = false;
  rackInspectBar.hidden = false;
  rackModeLabel.textContent = t("rack_mode_inspect");
  rackTakeoffBtn.textContent = t("rack_turn_around");
  rackSideFrontBtn.classList.add("active");
  rackSideBackBtn.classList.remove("active");
  layoutRackHangers();
}

function exitRackInspectMode() {
  rackInspectMode = false;
  rackFlipped = false;
  rackStudioEl.classList.remove("inspect-mode");
  rackReturnBtn.hidden = true;
  rackInspectBar.hidden = true;
  rackModeLabel.textContent = t("rack_mode_default");
  rackTakeoffBtn.textContent = t("rack_takeoff");
  layoutRackHangers();
}

function setRackFlip(flipped) {
  rackFlipped = flipped;
  rackSideFrontBtn.classList.toggle("active", !flipped);
  rackSideBackBtn.classList.toggle("active", flipped);
  layoutRackHangers();
}

rackTakeoffBtn.addEventListener("click", () => {
  if (!rackInspectMode) enterRackInspectMode();
  else setRackFlip(!rackFlipped);
});

rackReturnBtn.addEventListener("click", exitRackInspectMode);
rackSideFrontBtn.addEventListener("click", () => setRackFlip(false));
rackSideBackBtn.addEventListener("click", () => setRackFlip(true));

document.getElementById("rack-prev-btn").addEventListener("click", () => {
  if (rackInspectMode) exitRackInspectMode();
  selectRackPosition(rackActivePos - 1);
});

document.getElementById("rack-next-btn").addEventListener("click", () => {
  if (rackInspectMode) exitRackInspectMode();
  selectRackPosition(rackActivePos + 1);
});

rackFavBtn.addEventListener("click", () => {
  const saree = rackFilteredSarees[rackActivePos];
  if (saree) toggleSaveSaree(saree.id);
});

document.getElementById("rack-preview-doll-btn").addEventListener("click", () => {
  const saree = rackFilteredSarees[rackActivePos];
  if (!saree) return;
  const globalIdx = SAREES.findIndex((s) => s.id === saree.id);
  selectSaree(globalIdx);
  setZoomState(false);
  document.getElementById("atelier").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("rack-loupe-btn").addEventListener("click", () => {
  const saree = rackFilteredSarees[rackActivePos];
  if (!saree) return;
  openWeaveModal(SAREES.findIndex((s) => s.id === saree.id));
});

document.getElementById("rack-inquire-btn").addEventListener("click", () => {
  const saree = rackFilteredSarees[rackActivePos];
  if (saree) inquireAboutSaree(saree);
});

let rackSwipeStartX = 0;
let rackIsDragging = false;

rackViewportEl.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".rack-inspect-bar")) return;
  rackSwipeStartX = e.clientX;
  rackIsDragging = true;
});

rackViewportEl.addEventListener("pointerup", (e) => {
  if (!rackIsDragging) return;
  rackIsDragging = false;
  const dx = e.clientX - rackSwipeStartX;
  if (Math.abs(dx) > 42) {
    if (rackInspectMode) setRackFlip(!rackFlipped);
    else if (dx < 0) selectRackPosition(rackActivePos + 1);
    else selectRackPosition(rackActivePos - 1);
  }
});

window.addEventListener("resize", layoutRackHangers, { passive: true });

document.querySelectorAll("[data-gallery-filter]").forEach((tab) => {
  tab.addEventListener("click", () => {
    galleryFilter = tab.dataset.galleryFilter;
    if (rackInspectMode) exitRackInspectMode();
    rackActivePos = 0;
    document.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
      const isAct = btn === tab;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
    renderSareeRack();
  });
});

// ==================== 7. HERITAGE SILK ARCHIVE COLLAGE ====================
function renderHeritageCollage() {
  const canvas = document.getElementById("heritage-collage-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#352620");
  bg.addColorStop(1, "#1D1512");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const stackOrder = [SAREES[5], SAREES[3], SAREES[1], SAREES[2], SAREES[0]];
  stackOrder.forEach((saree, i) => {
    const swatch = getSareeSwatchCanvas(saree, 440);
    ctx.save();
    const yOffset = 65 + i * 102;
    ctx.translate(w * 0.5, yOffset);
    ctx.rotate((i % 2 === 0 ? -1 : 1) * 0.085);
    ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 12;
    ctx.beginPath();
    ctx.roundRect(-w * 0.58, -48, w * 1.16, 122, 12);
    ctx.clip();
    ctx.drawImage(swatch, 0, 248, 440, 192, -w * 0.58, -48, w * 1.16, 122);
    ctx.restore();
  });

  const sun = ctx.createRadialGradient(w * 0.3, h * 0.18, 20, w * 0.45, h * 0.45, w * 0.9);
  sun.addColorStop(0, "rgba(255, 240, 205, 0.22)");
  sun.addColorStop(0.55, "rgba(255, 240, 205, 0.0)");
  sun.addColorStop(1, "rgba(18, 12, 9, 0.4)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h);
}

// ==================== 8. LINEAR HOVER-ANIMATED TIMELINE & MEMORIES ====================
const TIMELINE_DATA = [
  {
    year: "2024",
    railPct: 0,
    en: {
      chapter: "CHAPTER 01 · 2024",
      title: "The Vision & Beginnings",
      desc: "கற்பகம் boutique started its journey with sourcing research, visiting traditional weaving clusters, and curating an authentic vision for Indian bridal silks and everyday cotton sarees.",
      tags: ["Weaving Clusters", "Bridal Silk Vision", "Handloom Research"]
    },
    ta: {
      chapter: "அத்தியாயம் 01 · 2024",
      title: "தொலைநோக்கு & தொடக்கம்",
      desc: "பாரம்பரிய நெசவுத் தொகுப்புகளை நேரில் சென்று ஆராய்ந்து, திருமணப் பட்டுகள் மற்றும் அன்றாடப் பருத்திப் புடவைகளுக்கான உண்மையான கனவுடன் கற்பகம் boutique பயணம் தொடங்கியது.",
      tags: ["நெசவு ஆராய்ச்சி", "திருமணப் பட்டு கனவு", "கைத்தறிப் பயணம்"]
    },
    memories: [
      { id: "2024-1", file: "assets/memories/2024-1.jpg", bg: "linear-gradient(145deg, #6E1826 0%, #2C1216 100%)", en: { title: "Loom Cluster Visits", date: "EARLY 2024" }, ta: { title: "நெசவு ஊர் பயணம்", date: "ஆரம்ப 2024" } },
      { id: "2024-2", file: "assets/memories/2024-2.jpg", bg: "linear-gradient(145deg, #144F58 0%, #0B2A30 100%)", en: { title: "First Zari Swatches", date: "MID 2024" }, ta: { title: "முதல் சரிகை மாதிரிகள்", date: "மத்தி 2024" } },
      { id: "2024-3", file: "assets/memories/2024-3.jpg", bg: "linear-gradient(145deg, #8A5B24 0%, #38220D 100%)", en: { title: "Brand & Sketchbook", date: "LATE 2024" }, ta: { title: "வடிவமைப்பு குறிப்பு", date: "இறுதி 2024" } }
    ]
  },
  {
    year: "2025",
    railPct: 42,
    en: {
      chapter: "CHAPTER 02 · 2025",
      title: "Curating the First Collection",
      desc: "Finalized direct partnerships with master artisans, carefully selecting Kanchipuram zari borders, Banarasi brocades, and breathable linen and cotton drapes while preparing our boutique salon.",
      tags: ["Artisan Partnerships", "Kanchipuram & Banarasi", "Boutique Craft"]
    },
    ta: {
      chapter: "அத்தியாயம் 02 · 2025",
      title: "முதல் சேகரிப்பு உருவாக்கம்",
      desc: "தலைசிறந்த நெசவாளர்களுடன் நேரடி கூட்டாண்மை அமைத்து, காஞ்சிபுரம் சரிகை, பனாரசி ப்ரோகேட் மற்றும் மென்மையான பருத்தி, லினன் புடவைகளைத் தேர்ந்தெடுத்து கடையகத்தைத் தயார்படுத்தினோம்.",
      tags: ["நெசவாளர் கூட்டாண்மை", "காஞ்சி & பனாரசி", "கடையக வடிவமைப்பு"]
    },
    memories: [
      { id: "2025-1", file: "assets/memories/2025-1.jpg", bg: "linear-gradient(145deg, #1A5236 0%, #0C2B1B 100%)", en: { title: "Master Weaver Guilds", date: "SPRING 2025" }, ta: { title: "நெசவாளர் சந்திப்பு", date: "ஆரம்ப 2025" } },
      { id: "2025-2", file: "assets/memories/2025-2.jpg", bg: "linear-gradient(145deg, #7D2234 0%, #341118 100%)", en: { title: "Selecting Silk Trousseau", date: "MID 2025" }, ta: { title: "திருமணப் பட்டுத் தேர்வு", date: "மத்தி 2025" } },
      { id: "2025-3", file: "assets/memories/2025-3.jpg", bg: "linear-gradient(145deg, #9A6E34 0%, #3C2812 100%)", en: { title: "Preparing the Salon", date: "LATE 2025" }, ta: { title: "கடையக அலங்காரம்", date: "இறுதி 2025" } }
    ]
  },
  {
    year: "2026",
    railPct: 84,
    en: {
      chapter: "CHAPTER 03 · 2026",
      title: "Grand Opening of கற்பகம் boutique",
      desc: "Opened our doors to welcome customers—offering both special-occasion Indian sarees and comfortable day-to-day wear alongside our interactive digital boutique experience.",
      tags: ["Grand Opening", "Private Styling Salon", "Digital Experience"]
    },
    ta: {
      chapter: "அத்தியாயம் 03 · 2026",
      title: "கற்பகம் boutique பிரம்மாண்ட திறப்பு",
      desc: "வாடிக்கையாளர்களை அன்புடன் வரவேற்று எமது கதவுகளைத் திறந்தோம்—விசேட நிகழ்வுப் புடவைகள், அன்றாடப் புடவைகள் மற்றும் ஊடாடும் டிஜிட்டல் பார்வையுடன்.",
      tags: ["பிரம்மாண்ட திறப்பு", "தனிப்பட்ட அலங்காரம்", "டிஜிட்டல் பார்வை"]
    },
    memories: [
      { id: "2026-1", file: "assets/memories/2026-1.jpg", bg: "linear-gradient(145deg, #8B1E2E 0%, #3A0E16 100%)", en: { title: "Grand Opening Lamp", date: "OPENING 2026" }, ta: { title: "மங்கள விளக்கேற்றல்", date: "திறப்பு 2026" } },
      { id: "2026-2", file: "assets/memories/2026-2.jpg", bg: "linear-gradient(145deg, #195660 0%, #0D2D33 100%)", en: { title: "Our First Bridal Drape", date: "2026" }, ta: { title: "முதல் திருமண அலங்காரம்", date: "2026" } },
      { id: "2026-3", file: "assets/memories/2026-3.jpg", bg: "linear-gradient(145deg, #A36874 0%, #44232B 100%)", en: { title: "Inside கற்பகம் boutique", date: "2026" }, ta: { title: "கற்பகம் boutique உட்புறம்", date: "2026" } }
    ]
  }
];

const MEMORY_STORAGE_KEY = "katpagam_timeline_memories_v1";
let customMemories = {};
try {
  customMemories = JSON.parse(localStorage.getItem(MEMORY_STORAGE_KEY) || "{}");
} catch {
  customMemories = {};
}

const linearRailEl = document.getElementById("linear-timeline-rail");
const linearFillEl = document.getElementById("linear-rail-fill");
const linearCursorEl = document.getElementById("linear-rail-cursor");
const linearNodes = document.querySelectorAll(".linear-node");
const timelineStoryCol = document.getElementById("timeline-story-col");
const timelineWatermark = document.getElementById("timeline-year-watermark");
const memoriesDeckEl = document.getElementById("memories-deck");
const memoryFileInput = document.getElementById("timeline-memory-input");
const memoryAddBtn = document.getElementById("timeline-add-memory-btn");
const memoryUploadLabel = document.getElementById("timeline-upload-label");

const memoryLightbox = document.getElementById("memory-lightbox");
const memoryLightboxImg = document.getElementById("memory-lightbox-img");
const memoryLightboxYear = document.getElementById("memory-lightbox-year");
const memoryLightboxCaption = document.getElementById("memory-lightbox-caption");

let activeTimelineIdx = 0;
let pendingUploadMemoryId = null;
let lightboxMemoryId = null;

function saveCustomMemories() {
  if (!privacySettings.saveMemories) return;
  try {
    localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(customMemories));
  } catch {
    // Ignore storage quota issues
  }
}

function resizeImageToDataUrl(file, maxDim = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function buildMemoryCard(memory, slotIndex, year) {
  const mCopy = memory[currentLang] || memory.en;
  const card = document.createElement("div");
  card.className = "memory-card entering";
  card.dataset.slot = String(slotIndex);

  const customUrl = customMemories[memory.id];
  const photoBox = document.createElement("div");
  photoBox.className = "memory-photo-box";
  photoBox.style.background = memory.bg;

  const showPlaceholder = () => {
    photoBox.innerHTML = `
      <div class="memory-placeholder">
        <div class="memory-placeholder-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="16" height="16">
            <rect x="3" y="5" width="18" height="14" rx="2"/>
            <circle cx="8.5" cy="10" r="1.5"/>
            <path d="M21 15l-5-5L5 19"/>
          </svg>
        </div>
        <span class="memory-placeholder-label">${mCopy.title}</span>
        <span class="memory-placeholder-cta">${t("memory_add_later")}</span>
      </div>
      <div class="memory-hover-overlay"><span>${t("memory_upload_hover")}</span></div>
    `;
    card.dataset.hasImage = "false";
  };

  const showImage = (src) => {
    photoBox.innerHTML = `
      <img src="${src}" alt="${mCopy.title} (${year})" loading="lazy" />
      <div class="memory-hover-overlay"><span>${t("memory_view_hover")}</span></div>
    `;
    card.dataset.hasImage = "true";
    card.dataset.imgSrc = src;
  };

  if (customUrl) {
    showImage(customUrl);
  } else {
    showPlaceholder();
    const probe = new Image();
    probe.onload = () => showImage(memory.file);
    probe.src = memory.file;
  }

  const meta = document.createElement("div");
  meta.className = "memory-card-meta";
  meta.innerHTML = `
    <span class="memory-card-title">${mCopy.title}</span>
    <span class="memory-card-date">${mCopy.date}</span>
  `;

  card.appendChild(photoBox);
  card.appendChild(meta);

  card.addEventListener("click", () => {
    if (card.dataset.hasImage === "true") {
      openMemoryLightbox(memory, year, card.dataset.imgSrc);
    } else {
      pendingUploadMemoryId = memory.id;
      memoryFileInput.click();
    }
  });

  return card;
}

function setActiveTimelineYear(idx, forceRender = false) {
  if (idx === activeTimelineIdx && !forceRender) return;
  activeTimelineIdx = idx;
  const item = TIMELINE_DATA[idx];
  const copy = item[currentLang] || item.en;

  linearNodes.forEach((node, i) => {
    const active = i === idx;
    node.classList.toggle("active", active);
    node.setAttribute("aria-selected", String(active));
  });
  if (linearFillEl) {
    linearFillEl.style.width = `${item.railPct}%`;
  }

  timelineStoryCol.classList.add("switching");
  requestAnimationFrame(() => {
    timelineWatermark.textContent = item.year;
    document.getElementById("timeline-chapter-eyebrow").textContent = copy.chapter;
    document.getElementById("timeline-stage-title").textContent = copy.title;
    document.getElementById("timeline-stage-desc").textContent = copy.desc;
    document.getElementById("timeline-tags").innerHTML = copy.tags.map((tg) => `<span>${tg}</span>`).join("");
    memoryUploadLabel.textContent = t("upload_year_tpl").replace("{year}", item.year);
    setTimeout(() => timelineStoryCol.classList.remove("switching"), 90);
  });

  memoriesDeckEl.innerHTML = "";
  item.memories.forEach((mem, slotIdx) => {
    const card = buildMemoryCard(mem, slotIdx, item.year);
    memoriesDeckEl.appendChild(card);
    setTimeout(() => card.classList.remove("entering"), 35 + slotIdx * 75);
  });
}

linearNodes.forEach((node, idx) => {
  node.addEventListener("mouseenter", () => setActiveTimelineYear(idx));
  node.addEventListener("focus", () => setActiveTimelineYear(idx));
  node.addEventListener("click", () => setActiveTimelineYear(idx));
});

if (linearRailEl) {
  linearRailEl.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      const rect = linearRailEl.getBoundingClientRect();
      const relX = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0.08), 0.92);
      if (linearCursorEl) linearCursorEl.style.left = `${(relX * 100).toFixed(2)}%`;
      const norm = (relX - 0.08) / 0.84;
      const targetIdx = norm < 0.33 ? 0 : norm < 0.67 ? 1 : 2;
      if (targetIdx !== activeTimelineIdx) setActiveTimelineYear(targetIdx);
    },
    { passive: true }
  );
}

memoryAddBtn.addEventListener("click", () => {
  const currentMemories = TIMELINE_DATA[activeTimelineIdx].memories;
  const emptyMem = currentMemories.find((m) => !customMemories[m.id]) || currentMemories[0];
  pendingUploadMemoryId = emptyMem.id;
  memoryFileInput.click();
});

memoryFileInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file || !pendingUploadMemoryId) return;
  try {
    const dataUrl = await resizeImageToDataUrl(file);
    customMemories[pendingUploadMemoryId] = dataUrl;
    saveCustomMemories();
    setActiveTimelineYear(activeTimelineIdx, true);
    if (!memoryLightbox.hidden && lightboxMemoryId === pendingUploadMemoryId) {
      memoryLightboxImg.src = dataUrl;
    }
  } finally {
    memoryFileInput.value = "";
  }
});

function openMemoryLightbox(memory, year, src) {
  const mCopy = memory[currentLang] || memory.en;
  lightboxMemoryId = memory.id;
  memoryLightboxImg.src = src;
  memoryLightboxYear.textContent = t("memory_badge_tpl").replace("{year}", year).replace("{date}", mCopy.date);
  memoryLightboxCaption.textContent = mCopy.title;
  memoryLightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeMemoryLightbox() {
  memoryLightbox.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("close-memory-lightbox").addEventListener("click", closeMemoryLightbox);
memoryLightbox.addEventListener("click", (e) => {
  if (e.target === memoryLightbox) closeMemoryLightbox();
});

document.getElementById("memory-replace-btn").addEventListener("click", () => {
  if (!lightboxMemoryId) return;
  pendingUploadMemoryId = lightboxMemoryId;
  memoryFileInput.click();
});

document.getElementById("memory-clear-btn").addEventListener("click", () => {
  if (!lightboxMemoryId) return;
  delete customMemories[lightboxMemoryId];
  saveCustomMemories();
  closeMemoryLightbox();
  setActiveTimelineYear(activeTimelineIdx, true);
});

// ==================== 9. MACRO WEAVE LOUPE MODAL ====================
const weaveModal = document.getElementById("weave-modal");
const modalCanvas = document.getElementById("modal-weave-canvas");
let modalSareeIndex = 0;

function openWeaveModal(index) {
  modalSareeIndex = index;
  const saree = SAREES[index];
  const copy = sareeText(saree);

  document.getElementById("modal-look-index").textContent = `${t("look_prefix")} ${saree.number} / 0${SAREES.length}`;
  document.getElementById("modal-saree-title").textContent = copy.name;
  document.getElementById("modal-saree-subtitle").textContent = `${copy.subtitle} · ${copy.occasion}`;
  document.getElementById("modal-saree-desc").textContent = copy.desc;

  document.getElementById("modal-specs-list").innerHTML = `
    <div><dt>${t("spec_fabric")}</dt><dd>${copy.fabric}</dd></div>
    <div><dt>${t("spec_weave_craft")}</dt><dd>${copy.weave}</dd></div>
    <div><dt>${t("spec_origin_cluster")}</dt><dd>${copy.origin}</dd></div>
    <div><dt>${t("spec_drape_feel")}</dt><dd>${copy.weight}</dd></div>
    <div><dt>${t("spec_blouse_pairing")}</dt><dd>${copy.blouseNote}</dd></div>
    <div><dt>${t("spec_care_guide")}</dt><dd>${copy.care}</dd></div>
  `;

  const swatch = getSareeSwatchCanvas(saree, 520);
  const mCtx = modalCanvas.getContext("2d");
  mCtx.clearRect(0, 0, 520, 520);
  mCtx.drawImage(swatch, 0, 0, 520, 520);

  weaveModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeWeaveModal() {
  weaveModal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("close-weave-modal").addEventListener("click", closeWeaveModal);
weaveModal.addEventListener("click", (e) => {
  if (e.target === weaveModal) closeWeaveModal();
});

document.getElementById("modal-drape-btn").addEventListener("click", () => {
  closeWeaveModal();
  selectSaree(modalSareeIndex);
  setZoomState(true);
  document.getElementById("atelier").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("modal-inquire-btn").addEventListener("click", () => {
  closeWeaveModal();
  inquireAboutSaree(SAREES[modalSareeIndex]);
});

// ==================== 10. SAVED DRAPES (WISHLIST) DRAWER ====================
const wishlistDrawer = document.getElementById("wishlist-drawer");
const wishlistItemsEl = document.getElementById("wishlist-items");

function toggleSaveSaree(id) {
  if (savedIds.has(id)) savedIds.delete(id);
  else savedIds.add(id);
  syncSaveButtons();
  renderWishlistItems();
}

function syncSaveButtons() {
  wishlistCountEl.textContent = String(savedIds.size);
  const activeSaree = SAREES[currentIndex];
  btnSaveLook.classList.toggle("saved", savedIds.has(activeSaree.id));

  const rackSaree = rackFilteredSarees[rackActivePos];
  if (rackSaree && rackFavBtn) {
    rackFavBtn.classList.toggle("saved", savedIds.has(rackSaree.id));
  }
}

function renderWishlistItems() {
  if (savedIds.size === 0) {
    wishlistItemsEl.innerHTML = `
      <div class="drawer-empty">
        <p>${t("drawer_empty_1")}</p>
        <p style="margin-top:8px;">${t("drawer_empty_2")}</p>
      </div>
    `;
    return;
  }

  wishlistItemsEl.innerHTML = "";
  Array.from(savedIds).forEach((id) => {
    const idx = SAREES.findIndex((s) => s.id === id);
    const saree = SAREES[idx];
    const copy = sareeText(saree);
    const row = document.createElement("div");
    row.className = "saved-row";
    row.innerHTML = `
      <span class="swatch-dot" style="background: linear-gradient(135deg, ${saree.baseColor} 62%, ${saree.borderColor} 100%);"></span>
      <div class="saved-row-info">
        <strong>${copy.name}</strong>
        <span>${copy.subtitle}</span>
      </div>
      <div class="saved-row-actions">
        <button class="mini-btn" data-view-idx="${idx}">${t("drawer_view_btn")}</button>
        <button class="mini-btn" data-remove-id="${id}">&times;</button>
      </div>
    `;
    row.querySelector("[data-view-idx]").addEventListener("click", () => {
      closeWishlistDrawer();
      selectSaree(idx);
      document.getElementById("atelier").scrollIntoView({ behavior: "smooth" });
    });
    row.querySelector("[data-remove-id]").addEventListener("click", () => toggleSaveSaree(id));
    wishlistItemsEl.appendChild(row);
  });
}

function openWishlistDrawer() {
  renderWishlistItems();
  wishlistDrawer.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeWishlistDrawer() {
  wishlistDrawer.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("open-wishlist-btn").addEventListener("click", openWishlistDrawer);
document.getElementById("close-wishlist-btn").addEventListener("click", closeWishlistDrawer);
wishlistDrawer.addEventListener("click", (e) => {
  if (e.target === wishlistDrawer) closeWishlistDrawer();
});

document.getElementById("inquire-wishlist-btn").addEventListener("click", () => {
  closeWishlistDrawer();
  const savedList = Array.from(savedIds)
    .map((id) => SAREES.find((s) => s.id === id))
    .filter(Boolean);

  if (savedList.length > 0) {
    document.getElementById("saree-drape-select").value = String(savedList[0].id);
    const names = savedList.map((s) => sareeText(s).name).join(", ");
    document.getElementById("customer-message").value = t("wishlist_msg_tpl").replace("{list}", names);
  }
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("customer-name").focus(), 500);
});

// ==================== 11. CONTACT FORM & DRAPE SELECTOR ====================
const drapeSelectEl = document.getElementById("saree-drape-select");

function populateDrapeSelect() {
  const prevVal = drapeSelectEl.value || "any";
  drapeSelectEl.innerHTML = `<option value="any">${t("opt_any_drape")}</option>`;
  SAREES.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = String(s.id);
    opt.textContent = `${s.number} — ${sareeText(s).name}`;
    drapeSelectEl.appendChild(opt);
  });
  drapeSelectEl.value = prevVal;
}

function inquireAboutSaree(saree) {
  const copy = sareeText(saree);
  drapeSelectEl.value = String(saree.id);
  document.getElementById("saree-interest").value = saree.category === "silk" ? "silk" : "daily";

  const msgEl = document.getElementById("customer-message");
  if (!msgEl.value.trim()) {
    msgEl.value = t("inquire_msg_tpl").replace("{name}", copy.name).replace("{fabric}", copy.fabric);
  }

  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("customer-name").focus(), 500);
}

const contactFormEl = document.getElementById("contact-form");

function buildFormattedInquiryText(name, phone, interestOpt, drapeOpt, message) {
  const lines =
    currentLang === "ta"
      ? [
          "வணக்கம் கற்பகம் boutique!",
          `பெயர்: ${name}`,
          phone ? `தொலைபேசி: ${phone}` : null,
          `விருப்பம்: ${interestOpt}`,
          `தேர்ந்தெடுத்த புடவை: ${drapeOpt}`,
          `செய்தி: ${message}`
        ]
      : [
          "Hello கற்பகம் boutique!",
          `Name: ${name}`,
          phone ? `Phone: ${phone}` : null,
          `Interest: ${interestOpt}`,
          `Selected Saree: ${drapeOpt}`,
          `Message: ${message}`
        ];
  return lines.filter(Boolean).join("\n");
}

function submitInquiryVia(channel) {
  if (!contactFormEl.reportValidity()) return;

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const message = document.getElementById("customer-message").value.trim();
  const drapeOpt = drapeSelectEl.options[drapeSelectEl.selectedIndex]?.text || "";
  const interestEl = document.getElementById("saree-interest");
  const interestOpt = interestEl.options[interestEl.selectedIndex]?.text || "";
  const statusEl = document.getElementById("form-status");

  const bodyText = buildFormattedInquiryText(name, phone, interestOpt, drapeOpt, message);

  if (channel === "sms") {
    const smsUrl = openSmsInquiry(bodyText);
    if (!smsUrl) return;
    statusEl.className = "form-status success-box";
    statusEl.innerHTML = t("form_sms_success_tpl")
      .replace("{name}", name)
      .replace("{drape}", drapeOpt)
      .replace("{url}", smsUrl);
  } else {
    const waUrl = openWhatsAppInquiry(bodyText);
    if (!waUrl) return;
    statusEl.className = "form-status success-box";
    statusEl.innerHTML = t("form_success_tpl")
      .replace("{name}", name)
      .replace("{drape}", drapeOpt)
      .replace("{interest}", interestOpt)
      .replace("{phone}", phone)
      .replace("{url}", waUrl);
  }

  contactFormEl.reset();
}

contactFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  submitInquiryVia("whatsapp");
});

const smsSubmitBtn = document.getElementById("sms-submit-btn");
if (smsSubmitBtn) {
  smsSubmitBtn.addEventListener("click", () => submitInquiryVia("sms"));
}

// Direct Private Call, WhatsApp & SMS Triggers (Zero Exposed Numbers)
function getQuickInquiryMessage() {
  const activeSaree = SAREES[currentIndex];
  const copy = sareeText(activeSaree);
  return t("inquire_msg_tpl").replace("{name}", copy.name).replace("{fabric}", copy.fabric);
}

const directWaBtn = document.getElementById("contact-direct-wa-btn");
if (directWaBtn) directWaBtn.addEventListener("click", () => openWhatsAppInquiry(getQuickInquiryMessage()));

const directSmsBtn = document.getElementById("contact-direct-sms-btn");
if (directSmsBtn) directSmsBtn.addEventListener("click", () => openSmsInquiry(getQuickInquiryMessage()));

const salonCallBtn = document.getElementById("salon-private-call-btn");
if (salonCallBtn) salonCallBtn.addEventListener("click", openPrivateCall);

const contactCallBtn = document.getElementById("contact-private-call-btn");
if (contactCallBtn) contactCallBtn.addEventListener("click", openPrivateCall);

const floatingWaBtn = document.getElementById("floating-wa-btn");
if (floatingWaBtn) floatingWaBtn.addEventListener("click", () => openWhatsAppInquiry(getQuickInquiryMessage()));

// ==================== 11B. ENHANCED PRIVACY SETTINGS MODAL & BANNER ====================
const privacyModal = document.getElementById("privacy-modal");
const privacyBanner = document.getElementById("privacy-banner");
const privTogglePrefs = document.getElementById("priv-toggle-prefs");
const privToggleMemories = document.getElementById("priv-toggle-memories");
const privToggleConfirm = document.getElementById("priv-toggle-confirm");
const privToggleClipboard = document.getElementById("priv-toggle-clipboard");
const privacyStatusMsg = document.getElementById("privacy-status-msg");

function syncPrivacyCheckboxes() {
  privTogglePrefs.checked = Boolean(privacySettings.rememberPrefs);
  privToggleMemories.checked = Boolean(privacySettings.saveMemories);
  privToggleConfirm.checked = Boolean(privacySettings.confirmExternal);
  privToggleClipboard.checked = Boolean(privacySettings.allowClipboard);
}

function openPrivacyModal() {
  syncPrivacyCheckboxes();
  privacyStatusMsg.textContent = "";
  privacyModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closePrivacyModal() {
  privacyModal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("form-privacy-btn").addEventListener("click", openPrivacyModal);
document.getElementById("footer-privacy-btn").addEventListener("click", openPrivacyModal);
document.getElementById("banner-manage-privacy-btn").addEventListener("click", openPrivacyModal);
document.getElementById("close-privacy-modal").addEventListener("click", closePrivacyModal);
privacyModal.addEventListener("click", (e) => {
  if (e.target === privacyModal) closePrivacyModal();
});

document.getElementById("privacy-save-btn").addEventListener("click", () => {
  privacySettings.acknowledged = true;
  privacySettings.rememberPrefs = privTogglePrefs.checked;
  privacySettings.saveMemories = privToggleMemories.checked;
  privacySettings.confirmExternal = privToggleConfirm.checked;
  privacySettings.allowClipboard = privToggleClipboard.checked;

  persistPrivacySettings();
  if (!privacySettings.rememberPrefs) {
    try { localStorage.removeItem("katpagam_lang"); } catch {}
  } else {
    try { localStorage.setItem("katpagam_lang", currentLang); } catch {}
  }
  if (!privacySettings.saveMemories) {
    try { localStorage.removeItem(MEMORY_STORAGE_KEY); } catch {}
  }

  privacyBanner.hidden = true;
  privacyStatusMsg.textContent = t("priv_saved_msg");
  setTimeout(closePrivacyModal, 750);
});

document.getElementById("privacy-clear-data-btn").addEventListener("click", () => {
  try {
    localStorage.removeItem("katpagam_lang");
    localStorage.removeItem(MEMORY_STORAGE_KEY);
    localStorage.removeItem(PRIVACY_STORAGE_KEY);
  } catch {}
  customMemories = {};
  savedIds.clear();
  privacySettings = { ...DEFAULT_PRIVACY, acknowledged: true };
  syncPrivacyCheckboxes();
  syncSaveButtons();
  renderWishlistItems();
  setActiveTimelineYear(activeTimelineIdx, true);
  privacyBanner.hidden = true;
  privacyStatusMsg.textContent = t("priv_cleared_msg");
});

document.getElementById("banner-accept-btn").addEventListener("click", () => {
  privacySettings.acknowledged = true;
  persistPrivacySettings();
  privacyBanner.hidden = true;
});

if (!privacySettings.acknowledged) {
  privacyBanner.hidden = false;
}

// ==================== 12. LANGUAGE SWITCHER (EN <-> தமிழ்) ====================
const langSwitchEl = document.getElementById("lang-switch");
const langButtons = document.querySelectorAll(".lang-btn");

function applyLanguage(lang) {
  currentLang = lang === "ta" ? "ta" : "en";
  if (privacySettings.rememberPrefs) {
    try {
      localStorage.setItem("katpagam_lang", currentLang);
    } catch {
      // Ignore storage issues
    }
  }

  document.documentElement.lang = currentLang;
  document.title = t("page_title");

  langSwitchEl.classList.toggle("is-ta", currentLang === "ta");
  langButtons.forEach((b) => {
    const active = b.dataset.lang === currentLang;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });

  // Translate static text nodes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[currentLang][key] !== undefined) {
      el.textContent = I18N[currentLang][key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (I18N[currentLang][key] !== undefined) {
      el.innerHTML = I18N[currentLang][key];
    }
  });

  // Translate form placeholders
  document.getElementById("customer-name").placeholder = t("form_name_ph");
  document.getElementById("customer-phone").placeholder = t("form_phone_ph");
  document.getElementById("customer-message").placeholder = t("form_message_ph");

  // Re-sync dynamic views in chosen language
  stageHintEl.textContent = isZoomed ? t("stage_hint_zoom") : t("stage_hint");
  rackModeLabel.textContent = rackInspectMode ? t("rack_mode_inspect") : t("rack_mode_default");
  rackTakeoffBtn.textContent = rackInspectMode ? t("rack_turn_around") : t("rack_takeoff");

  populateDrapeSelect();
  renderSelectorList();
  selectSaree(currentIndex);
  updateRackDetailsPanel();
  setActiveTimelineYear(activeTimelineIdx, true);
  renderWishlistItems();
  requestAnimationFrame(positionPickerFilterPill);
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

// ==================== 13. SCROLL PROGRESS, PARALLAX & REVEALS ====================
const siteHeader = document.getElementById("site-header");
const scrollProgressBar = document.getElementById("scroll-progress-bar");
const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-pill");
const sections = ["atelier", "collections", "story", "contact"].map((id) => document.getElementById(id));

let scrollTicking = false;
window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, y / maxScroll));

        siteHeader.classList.toggle("scrolled", y > 24);
        if (scrollProgressBar) {
          scrollProgressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
        }

        if (y < window.innerHeight * 1.15) {
          watermarkEl.style.transform = `translate3d(-50%, calc(-50% + ${(y * 0.18).toFixed(1)}px), 0)`;
          auraEl.style.transform = `translate3d(-50%, calc(-50% + ${(y * 0.12).toFixed(1)}px), 0)`;
        }

        scrollTicking = false;
      });
      scrollTicking = true;
    }
  },
  { passive: true }
);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.section === id);
        });
      }
    });
  },
  { rootMargin: "-38% 0px -48% 0px" }
);

sections.forEach((sec) => {
  if (sec) sectionObserver.observe(sec);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.id === "rack-studio") {
          const slots = el.querySelectorAll(".rack-hanger-slot");
          slots.forEach((slot, i) => {
            slot.style.transitionDelay = `${i * 65}ms`;
          });
          setTimeout(() => {
            slots.forEach((slot) => {
              slot.style.transitionDelay = "0ms";
            });
          }, 900);
        }
        el.classList.add("visible");
        revealObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ==================== 14. FAST BOOTSTRAP INITIALIZATION ====================
applyLanguage(currentLang);

const scheduleBelowFold = window.requestIdleCallback || ((fn) => setTimeout(fn, 50));
scheduleBelowFold(() => {
  renderSareeRack();
  renderHeritageCollage();
});
