// Setting constant variable to this app URL
const APP_URL = `https://atd.knack.com/${Knack.app.attributes.slug}`;

/********************************************/
/******** COACD Single Sign On Login ********/
/********************************************/
function customizeLoginButton(viewId) {
  // Hide Knack default SSO button, login form, login title, and any other children
  $("#" + viewId)
    .children()
    .hide();

  var url = Knack.url_base + Knack.scene_hash + "auth/COACD";

  // Create a div for Login buttons
  var $coacdButton = $("<div/>", {
    id: "coacd-button-login",
  });
  $coacdButton.appendTo("#" + viewId);

  // Append Big SSO Login button and non-SSO Login button
  bigButton(
    "coacd-big-button",
    "coacd-button-login",
    url,
    "sign-in",
    "Sign-In",
  );

  $coacdButton.append(
    "<a class='small-button' href='javascript:void(0)'>" +
      "<div class='small-button-container'><span><i class='fa fa-lock'></i></span><span> Non-COA Sign-In</span></div></a>",
  );

  // On non-SSO button click, hide SSO and non-SSO buttons and show Knack Login form
  var $nonCoacdButton = $(".small-button");
  $nonCoacdButton.click(function () {
    $("#" + viewId)
      .children()
      .show();
    $(".small-button-container,.big-button-container").hide();
    $(".kn-sso-container").hide();
  });
}

// Call customizeLoginButton on any view render to customize any login page that renders in app
$(document).on("knack-view-render.any", function (event, page) {
  // Find SSO button and existing custom button
  var $ssoButton = $(".kn-sso-container");
  var $coacdLoginDiv = $("#coacd-button-login");

  // If SSO button exists on page and there isn't already a custom button
  if ($ssoButton.length && !$coacdLoginDiv.length) {
    var $ssoView = $ssoButton.closest("[id^=view_]");
    var viewId = $ssoView.get(0).id;

    customizeLoginButton(viewId);
  }
});

/********************************************/
/*************** Big Buttons ****************/
/********************************************/
// Adds big button HTML directly on View id
function bigButton(
  id,
  view_id,
  url,
  fa_icon,
  button_label,
  target_blank = false,
  is_disabled = false,
  callback = null,
) {
  const disabledClass = is_disabled ? " big-button-disabled'" : "'";
  const newTab = target_blank ? " target='_blank'" : "";
  const html = `
    <a id='${id}' 
       class='big-button-container${disabledClass}' 
       href='${url}'${newTab}>
      <span><i class='fa fa-${fa_icon}'></i></span>
      <span> ${button_label}</span>
    </a>
  `;

  $(`#${view_id}`).append(html);
  if (callback) callback();
}

// create large Task Board button on the Home page
$(document).on("knack-view-render.view_644", function (event, page) {
  bigButton(
    "task-board",
    "view_644",
    `${APP_URL}#task-board/`,
    "tasks",
    "Task Board",
  );
});
// create large Customer Portal button on the Home page
$(document).on("knack-view-render.view_645", function (event, page) {
  bigButton(
    "row-portal",
    "view_645",
    `${APP_URL}#portal-home/`,
    "child",
    "Customer Portal",
  );
});
// create large Customer Home button on the Home page
$(document).on("knack-view-render.view_1087", function (event, page) {
  bigButton(
    "customer-login",
    "view_1087",
    `${APP_URL}#customer/`,
    "unlock-alt",
    "Customer Login",
  );
});
// create large Account Managment button on the Home page
$(document).on("knack-view-render.view_646", function (event, page) {
  bigButton(
    "account-management",
    "view_646",
    `${APP_URL}#account-management/`,
    "users",
    "Manage Internal Accounts",
  );
});
// create large Manage Customer Accounts button on the Home page
$(document).on("knack-view-render.view_1086", function (event, page) {
  bigButton(
    "manage-customers",
    "view_1086",
    `${APP_URL}#app-admin/manage-customers/`,
    "user",
    "Manage Customer Accounts",
  );
});
// create large TCP Projects button on the Home page
$(document).on("knack-view-render.view_31", function (event, page) {
  bigButton(
    "tcp-projects",
    "view_31",
    `${APP_URL}#tcp-projects/`,
    "briefcase",
    "TCP Projects",
  );
});
// create large CCM button on the Home page
$(document).on("knack-view-render.view_244", function (event, page) {
  bigButton(
    "ccm",
    "view_244",
    `${APP_URL}#court-case-management/`,
    "suitcase",
    "Court Case Management",
  );
});
// create large COS Reporting button on the Home page
$(document).on("knack-view-render.view_245", function (event, page) {
  bigButton(
    "cos",
    "view_245",
    `${APP_URL}#cost-of-service-data/`,
    "dollar",
    "Cost of Service Data",
  );
});
// create large CSWZ button on the Home page
$(document).on("knack-view-render.view_451", function (event, page) {
  bigButton(
    "tcp-cswz",
    "view_451",
    `${APP_URL}#tcp-cswz/`,
    "files-o",
    "Conflict/Shared Requests",
  );
});

// create large Available Services button on the Customer Portal Home page
$(document).on("knack-view-render.view_234", function (event, page) {
  bigButton(
    "services",
    "view_234",
    `${APP_URL}#customer-portal/services`,
    "list-ul",
    "Available Services",
  );
});
// create large Available Services button on the Customer Home page
$(document).on("knack-view-render.view_1117", function (event, page) {
  bigButton(
    "customer-services",
    "view_1117",
    `${APP_URL}#customer/customer-services`,
    "list-ul",
    "Available Services",
  );
});
// create large ROW Division button on the Customer Portal Home page
$(document).on("knack-view-render.view_237", function (event, page) {
  bigButton(
    "row-division-link",
    "view_237",
    "https://www.austintexas.gov/transportation-public-works/divisions/right-way-management",
    "bank",
    "ROW Division",
    true,
  );
});
// create large ROW Division button on the ROW Portal page
$(document).on("knack-view-render.view_684", function (event, page) {
  bigButton(
    "row-division-link",
    "view_684",
    "https://www.austintexas.gov/transportation-public-works/divisions/right-way-management",
    "bank",
    "ROW Division",
    true,
  );
});
// create large ROW Division button on the Customer Home page
$(document).on("knack-view-render.view_1120", function (event, page) {
  bigButton(
    "row-division-link",
    "view_1120",
    "https://www.austintexas.gov/transportation-public-works/divisions/right-way-management",
    "bank",
    "ROW Division",
    true,
  );
});

// create large Task Board button on the Task Board Login page
$(document).on("knack-view-render.view_1385", function (event, page) {
  bigButton(
    "task-board",
    "view_1385",
    `${APP_URL}#task-board/my-tasks`,
    "tasks",
    "Go to My Tasks",
  );
});

// create large DAPCZ Meeting button on the Manage DAPCZ page
$(document).on("knack-view-render.view_1526", function (event, page) {
  bigButton(
    "manage-dapcz-meetings",
    "view_1526",
    `${APP_URL}#manage-dapcz-meetings/`,
    "microphone",
    "DAPCZ Meeting",
  );
});

// create large DAPCZ Project button on the Manage DAPCZ page
$(document).on("knack-view-render.view_1527", function (event, page) {
  bigButton(
    "manage-dapcz-project",
    "view_1527",
    `${APP_URL}#manage-dapcz-project/`,
    "cubes",
    "DAPCZ Projects",
  );
});

// create large DAPCZ Contacts button on the Manage DAPCZ page
$(document).on("knack-view-render.view_1528", function (event, page) {
  bigButton(
    "manage-dapcz-contacts",
    "view_1528",
    `${APP_URL}#manage-dapcz-contacts/`,
    "users",
    "DAPCZ Contacts",
  );
});

// create large DAPCZ Resources button on the Manage DAPCZ page
$(document).on("knack-view-render.view_1529", function (event, page) {
  bigButton(
    "manage-dapcz-resources",
    "view_1529",
    `${APP_URL}#manage-dapcz-resources/`,
    "book",
    "DAPCZ Resources",
  );
});

// create large DAPCZ Public Portal button on the Manage DAPCZ page
$(document).on("knack-view-render.view_1593", function (event, page) {
  bigButton(
    "dapcz-meeting",
    "view_1593",
    `${APP_URL}#dapcz-meeting/`,
    "slideshare",
    "DAPCZ Public Portal",
  );
});

// create large DAPCZ Agenda button on the DAPCZ Public Portal page
$(document).on("knack-view-render.view_1505", function (event, page) {
  bigButton(
    "dapcz-agenda",
    "view_1505",
    `${APP_URL}#dapcz-meeting/dapcz-agenda/`,
    "file-o",
    "Agenda",
  );
});

// create large DAPCZ Project List button on the DAPCZ Public Portal page
$(document).on("knack-view-render.view_1506", function (event, page) {
  bigButton(
    "dapcz-project-list",
    "view_1506",
    `${APP_URL}#dapcz-meeting/dapcz-project-list/`,
    "list-ul",
    "Project List",
  );
});

// create large DAPCZ Links button on the DAPCZ Public Portal page
$(document).on("knack-view-render.view_1507", function (event, page) {
  bigButton(
    "dapcz-links",
    "view_1507",
    `${APP_URL}#dapcz-meeting/dapcz-links/`,
    "link",
    "Links & Resources",
  );
});

// create large DAPCZ Meeting Schedule button on the DAPCZ Public Portal page
$(document).on("knack-view-render.view_1508", function (event, page) {
  bigButton(
    "dapcz-meeting-schedule",
    "view_1508",
    `${APP_URL}#dapcz-meeting/dapcz-meeting-schedule`,
    "calendar",
    "Meeting Access & Schedule",
  );
});

/********************************************/
/*********** Large Submit Buttons ***********/
/********************************************/
function largeSubmitButton(
  id,
  view_id,
  url,
  fa_icon,
  button_label,
  target_blank = false,
  is_disabled = false,
  callback = null,
) {
  const disabledClass = is_disabled ? " submit-button-large-disabled'" : "'";
  const newTab = target_blank ? " target='_blank'" : "";
  const html = `
    <a id='${id}' 
       class='submit-button-large${disabledClass}' 
       href='${url}'${newTab}>
      <span><i class='fa fa-${fa_icon}'></i></span>
      <span> ${button_label}</span>
    </a>
  `;

  $(`#${view_id}`).append(html);
  if (callback) callback();
}

// create large My Projects button on the Customer Dashboard - Customer Services page
$(document).on("knack-view-render.view_1089", function (event, page) {
  largeSubmitButton(
    "my-projects",
    "view_1089",
    `${APP_URL}#customer/my-projects`,
    "arrow-right",
    "My Projects",
  );
});

/****************************************************/
/*** Disable Breadcrumb Navigation Links Function ***/
/****************************************************/
function disableBreadcrumbLinks() {
  if (!Knack.user.session) {
    $(".kn-crumbtrail a").each(function () {
      $(this).replaceWith($(this).text());
    });
  }
}

const BREADCRUMB_SCENES = [
  // Old TCP Application
  "scene_97", // TCP Application Project Information page
  "scene_98", // TCP Application Attachments page
  "scene_99", // Review TCP Application page
  "scene_100", // Edit Information page
  "scene_101", // Edit Attachments page
  "scene_102", // TCP Application Confirmation page

  // New TCP Application
  "scene_137", // New TCP Application page
  "scene_138", // TCP Project Information page
  "scene_148", // TCP Fee Information page
  "scene_149", // TCP Documents page
  "scene_150", // Finalize TCP Application page
  "scene_151", // Edit Information page
  "scene_152", // Edit Attachments page
  "scene_153", // TCP Application Confirmation page

  // Staff TCP Application
  "scene_583", // Submit Staff TCP Application page

  // TCP Conflict/Shared TCP Request
  "scene_183", // Applicant Information page
  "scene_184", // Conflicting Party page
  "scene_185", // Attachments page
  "scene_186", // Review Request page
  "scene_187", // Submittal Confirmation page
  "scene_188", // Edit Information page
  "scene_189", // Edit Attachments page

  // Customer Account Signup
  "scene_480", // Customer Confirm Account Login Step 2 page
  "scene_476", // Customer Complete Account Setup Step 3 page

  // Customer Project Creation
  "scene_463", // Customer Create TCP Project Step 1 page
  "scene_464", // Customer Create TCP Project Step 2 page
  "scene_465", // Customer Create CSWZ Request Step 1 page
  "scene_467", // Customer Create CSWZ Request Step 2 page
];

BREADCRUMB_SCENES.forEach((scene) => {
  $(document).on(`knack-scene-render.${scene}`, disableBreadcrumbLinks);
});

/*************************************************************************************/
/** Disable the ability to Click/Touch outside a Modal Page (accidentally close it) **/
/*************************************************************************************/
$(document).on("knack-scene-render.any", function (event, scene) {
  $(".kn-modal-bg").off("click");
});

/*************************************/
/*** Redirect from Blank Nav Pages ***/
/*************************************/
/*Customer Home Page "https://atd.knack.com/pte#customer-portal-home/" */
$(document).on("knack-scene-render.scene_586", function (event, scene) {
  window.location.href = `${APP_URL}#portal-home/`;
});

/*Task Board Page "https://atd.knack.com/pte#task-board/" */
$(document).on("knack-scene-render.scene_166", function (event, scene) {
  window.location.href = `${APP_URL}#task-board/my-tasks/`;
});

/*****************************/
/*** Autosubmit Form Pages ***/
/*****************************/

/* Auto Submit New TCP Intake Submission Cycle for Customer Manage TCP Project Page*/
$(document).on("knack-scene-render.scene_589", function (event, scene) {
  $("button[type=submit]").submit();
});
/* Auto Submit New TCP Review Submission Cycle for Customer Manage TCP Project Page*/
$(document).on("knack-scene-render.scene_411", function (event, scene) {
  $("button[type=submit]").submit();
});
/* Auto Submit New CSWZ Submission Cycle for Customer Customer Manage Conflict/Shared TCP Project Page*/
$(document).on("knack-scene-render.scene_417", function (event, scene) {
  $("button[type=submit]").submit();
});

/* Auto Submit Approve TCP Case */
$(document).on("knack-scene-render.scene_488", function (event, scene) {
  $("button[type=submit]").submit();
});

/***********************************/
/*** Custom TCP Navigation Menu  ***/
/***********************************/
function tcpDropdownMenuItem(
  recordId,
  route,
  iconName,
  linkName,
  mobile = false,
  newTab = false,
) {
  const buttonClass = mobile ? "desktop-button" : "kn-button";
  if (newTab) {
    return `<li class="${buttonClass}">\
        <a href="#tcp-projects/tcp-details/${recordId}/${route}/${recordId}" target="_blank" and rel="noopener noreferrer">\
          <span class="icon is-small"> \
            <i class="fa ${iconName}" /> \
          </span>\
          <span>${linkName}</span>\
        </a>\
      </li>`;
  }

  return `<li class="${buttonClass}">\
      <a href="#tcp-projects/tcp-details/${recordId}/${route}/${recordId}" class="tcp-nav-menu">\
        <span class="icon is-small" style="color:#163f6e"> \
          <i class="fa ${iconName}" /> \
        </span>\
        <span style="color:#163f6e">${linkName}</span>\
      </a>\
    </li>`;
}

/* TCP Case Details Page */
$(document).on("knack-view-render.view_1175", function (event, view, record) {
  var recordId = view.scene.scene_id;

  $(`<div class="details-dropdown-menu tabs">\
    <ul id="desktop-menu-list">\
      <li class="desktop-dropdown-menu kn-dropdown-menu kn-button">\
        <a href="#tcp-projects/" data-kn-slug="#case-management">\
          <span class="kn-dropdown-icon fa fa-reply" />\
          <span class="nav-dropdown-link">&nbsp;Back to TCP Projects</span>\
        </a>\
        <ul class="kn-dropdown-menu-list desktop-dropdown-menu-list" style="min-width: 152px; margin: 0;">\
        </ul>\
      </li>\
      <li class="desktop-dropdown-menu kn-dropdown-menu kn-button">\
        <a href="#tcp-projects/tcp-details/${recordId}/edit-tcp-case/${recordId}" data-kn-slug="#update-case-details">\
          <span class="kn-dropdown-icon fa fa-edit" /> \
          <span class="nav-dropdown-link">&nbsp;Update Case Details</span>\
          <span class="kn-dropdown-icon fa fa-caret-down" /> \
        </a>\
        <ul class="kn-dropdown-menu-list desktop-dropdown-menu-list" style="min-width: 152px; margin: 0;">\
          ${tcpDropdownMenuItem(recordId, "edit-tcp-case", "fa-briefcase", "Edit Case Details & Notes")}\
          ${tcpDropdownMenuItem(recordId, "edit-tcp-engineer-info", "fa-wrench", "Edit Engineer Info")}\
          ${tcpDropdownMenuItem(recordId, "edit-tcp-financial-info", "fa-dollar", "Edit Financial Info")}\
          ${tcpDropdownMenuItem(recordId, "edit-tcp-organization-info", "fa-building", "Edit Organization Info")}\
          ${tcpDropdownMenuItem(recordId, "edit-tcp-contact-person", "fa-child", "Edit Contact")}\
          ${tcpDropdownMenuItem(recordId, "change-tcp-contact-person", "fa-refresh", "Change Contact")}\
        </ul>\
      </li>\
      
    </ul>\
  </div>`).appendTo("#view_1175");

  /* Mobile TCP Case Details Page */
  $(`<div class="mobile-details-dropdown-menu">\
    <ul id="mobile-menu-list">\
      <li class="mobile-dropdown-menu">\
        <span class="desktop-button mobile-dropdown-button"> \
          <i class="fa fa-reply desktop-dropdown" /> \
          TCP Navigation Menu\
        </span>\
        <ul class="desktop-dropdown-menu-list" style="min-width: 152px; margin: .5em;">\
        </ul>\
      </li>\
      <li class="mobile-dropdown-menu">\
        <span class="desktop-button mobile-dropdown-button">\
          <i class="fa fa-angle-down desktop-dropdown" /> \
          Update Case Details Menu\
        </span>\
        <ul class="desktop-dropdown-menu-list" style="min-width: 152px; margin: .5em;">\
          ${tcpDropdownMenuItem(recordId, "edit-tcp-case", "fa-briefcase", "Edit Case Details & Notes", true)}\
          ${tcpDropdownMenuItem(recordId, "edit-tcp-engineer-info", "fa-wrench", "Edit Engineer Info", true)}\
          ${tcpDropdownMenuItem(recordId, "edit-tcp-financial-info", "fa-dollar", "Edit Financial Info", true)}\
          ${tcpDropdownMenuItem(recordId, "edit-tcp-organization-info", "fa-building", "Edit Organization Info", true)}\
          ${tcpDropdownMenuItem(recordId, "edit-tcp-contact-person", "fa-child", "Edit Contact", true)}\
          ${tcpDropdownMenuItem(recordId, "change-tcp-contact-person", "fa-refresh", "Change Contact", true)}\
        </ul>\
      </li>\
      
    </ul>\
  </div>`).appendTo("#view_1175");
});

/************************************/
/*** Custom CSWZ Navigation Menu  ***/
/************************************/
function cswzDropdownMenuItem(
  recordId,
  route,
  iconName,
  linkName,
  mobile = false,
  newTab = false,
) {
  const buttonClass = mobile ? "desktop-button" : "kn-button";
  if (newTab) {
    return `<li class="${buttonClass}">\
        <a href="#tcp-cswz/cswz-request-details/${recordId}/${route}/${recordId}" target="_blank" and rel="noopener noreferrer">\
          <span class="icon is-small"> \
            <i class="fa ${iconName}" /> \
          </span>\
          <span>${linkName}</span>\
        </a>\
      </li>`;
  }

  return `<li class="${buttonClass}">\
      <a href="#tcp-cswz/cswz-request-details/${recordId}/${route}/${recordId}" class="cswz-nav-menu">\
        <span class="icon is-small" style="color:#163f6e"> \
          <i class="fa ${iconName}" /> \
        </span>\
        <span style="color:#163f6e">${linkName}</span>\
      </a>\
    </li>`;
}

/* CSWZ Case Details Page */
$(document).on("knack-view-render.view_1176", function (event, view, record) {
  var recordId = view.scene.scene_id;

  $(`<div class="details-dropdown-menu tabs">\
    <ul id="desktop-menu-list">\
      <li class="desktop-dropdown-menu kn-dropdown-menu kn-button">\
        <a href="#tcp-cswz/" data-kn-slug="#case-management">\
          <span class="kn-dropdown-icon fa fa-reply" />\
          <span class="nav-dropdown-link">&nbsp;Back to CSWZ Requests</span>\
        </a>\
        <ul class="kn-dropdown-menu-list desktop-dropdown-menu-list" style="min-width: 152px; margin: 0;">\
        </ul>\
      </li>\
      <li class="desktop-dropdown-menu kn-dropdown-menu kn-button">\
        <a href="#tcp-cswz/cswz-request-details/${recordId}/edit-cswz-case/${recordId}" data-kn-slug="#update-case-details">\
          <span class="kn-dropdown-icon fa fa-edit" /> \
          <span class="nav-dropdown-link">&nbsp;Update Case Details</span>\
          <span class="kn-dropdown-icon fa fa-caret-down" /> \
        </a>\
        <ul class="kn-dropdown-menu-list desktop-dropdown-menu-list" style="min-width: 152px; margin: 0;">\
          ${cswzDropdownMenuItem(recordId, "edit-cswz-case", "fa-briefcase", "Edit Case Details & Notes")}\
          ${cswzDropdownMenuItem(recordId, "connect-to-tcp-project", "fa-link", "Connect to TCP Project")}\
          ${cswzDropdownMenuItem(recordId, "edit-cswz-organization-info", "fa-building", "Edit Organization Info")}\
          ${cswzDropdownMenuItem(recordId, "edit-cswz-contact-person", "fa-child", "Edit Contact")}\
          ${cswzDropdownMenuItem(recordId, "change-cswz-contact-person", "fa-refresh", "Change Contact")}\
        </ul>\
      </li>\
      ${cswzDropdownMenuItem(recordId, "create-cswz-submission-cycle-staff", "fa-plus-square", "Create Submission Cycle")}\
      ${cswzDropdownMenuItem(recordId, "cswz-submission-override", "fa-share-square", "Create Submission Cycle Override")}\
    </ul>\
  </div>`).appendTo("#view_1176");

  /* Mobile CSWZ Case Details Page */
  $(`<div class="mobile-details-dropdown-menu">\
    <ul id="mobile-menu-list">\
      <li class="mobile-dropdown-menu">\
        <span class="desktop-button mobile-dropdown-button"> \
          <i class="fa fa-reply desktop-dropdown" /> \
          CSWZ Navigation Menu\
        </span>\
        <ul class="desktop-dropdown-menu-list" style="min-width: 152px; margin: .5em;">\
        </ul>\
      </li>\
      <li class="mobile-dropdown-menu">\
        <span class="desktop-button mobile-dropdown-button">\
          <i class="fa fa-angle-down desktop-dropdown" /> \
          Update Case Details Menu\
        </span>\
        <ul class="desktop-dropdown-menu-list" style="min-width: 152px; margin: .5em;">\
          ${cswzDropdownMenuItem(recordId, "edit-cswz-case", "fa-briefcase", "Edit Case Details & Notes", true)}\
          ${cswzDropdownMenuItem(recordId, "connect-to-tcp-project", "fa-link", "Connect to TCP Project", true)}\
          ${cswzDropdownMenuItem(recordId, "edit-cswz-organization-info", "fa-building", "Edit Organization Info", true)}\
          ${cswzDropdownMenuItem(recordId, "edit-cswz-contact-person", "fa-child", "Edit Contact", true)}\
          ${cswzDropdownMenuItem(recordId, "change-cswz-contact-person", "fa-refresh", "Change Contact", true)}\
        </ul>\
      </li>\
      ${cswzDropdownMenuItem(recordId, "create-cswz-submission-cycle-staff", "fa-plus-square", "Create Submission Cycle", true)}\
      ${cswzDropdownMenuItem(recordId, "cswz-submission-override", "fa-share-square", "Create Submission Cycle Override", true)}\
    </ul>\
  </div>`).appendTo("#view_1176");
});

/********************************************/
/** DAPCZ: Link Active Projects to Meeting **/
/** https://github.com/cityofaustin/atd-data-tech/issues/26752 **/
/********************************************/
/**
 * Flow:
 *   1. view_1768 supplies CURRENT meeting count (hidden backend table)
 *   2. Link Projects button joins the Add/Preview button group (inside
 *      view_1421 or a sibling Menu view); warning shows under view_1746
 *      unless exactly one CURRENT meeting
 *   3. Modal reads field_1423_raw from Active Projects models → render checkboxes
 *   4. Save → diff isChecked vs isLinked → rate-limited PUTs → refresh Knack views
 *
 * Builder dependencies (flip IS_PROD below for Test vs Prod IDs):
 *   - scene_728: Manage Meetings
 *   - view_1768: Current DAPCZ Meeting (data source; hidden via CSS)
 *   - view_1421: DAPCZ Meetings table
 *   - Add/Preview button group: menu inside view_1421 (staging) or sibling Menu view (prod)
 *   - view_1746: host for the single-CURRENT-meeting warning
 *   - Link Meeting API form: Test scene_784/view_1805; Prod scene_797/view_1852
 *   - field_1423 must NOT be required on that form (unlink clears the connection)
 *   - Active Projects table must include field_1423 as a column so Backbone models
 *     expose field_1423_raw (hide the column with CSS if unwanted)
 *
 * Helpers live in the IIFE; Knack hooks stay global (see bottom).
 */
var DapczLink = (function () {
  // false = Test (APR 16 2026); true = Prod (ROW Portal)
  var IS_PROD = true;

  var ENV = IS_PROD
    ? {
        projectsView: "view_1838",
        apiScene: "scene_797",
        apiView: "view_1852",
      }
    : {
        projectsView: "view_1755",
        apiScene: "scene_784",
        apiView: "view_1805",
      };

  var CONFIG = {
    isProd: IS_PROD,
    scenes: {
      manageMeetings: "scene_728",
    },
    views: {
      meetings: "view_1768",
      meetingsTable: "view_1421",
      warningHost: "view_1746",
      projects: ENV.projectsView,
    },
    copy: {
      singleMeetingRequired:
        "NOTE: There must only be 1 CURRENT meeting in order to Link Projects",
    },
    api: {
      baseUrl: "https://api.knack.com/v1",
      scene: ENV.apiScene,
      projectUpdateView: ENV.apiView,
    },
    // Field keys are pinned in Builder. If renamed, update here — do not scrape the DOM.
    fields: {
      projectMeetingConnection: "field_1423",
      meetingDate: "field_1402",
      projectName: "field_1394",
      projectZone: "field_1414",
      projectRsn: "field_1421",
    },
    batchSize: 5,
    batchDelay: 500,
    operationCooldownMs: 3000,
    feedbackDismissMs: 5000,
    knownErrors: {
      fieldRequired:
        "Knack rejected clearing the meeting connection. In Builder, open " +
        ENV.apiView +
        " and set field_1423 (dapcz_meetings) to not required so projects can be unlinked.",
    },
  };

  var operationState = {
    isProcessing: false,
    lastOperationTime: 0,
    currentMeeting: null,
    modalRows: [],
    modalFilter: "all",
    feedbackDismissTimeoutId: null,
    modalSort: { column: "project", direction: "asc" },
  };

  /**
   * Normalize any API error into a short modal-friendly message.
   */
  function formatApiError(error) {
    if (!error) {
      return "Unknown error";
    }
    if (typeof error === "string") {
      return error;
    }
    if (error.message) {
      return error.message;
    }

    var xhr = error.xhr || error;
    var body = xhr.responseJSON;
    if (body) {
      if (body.message) {
        return body.message;
      }
      if (body.errors) {
        return JSON.stringify(body.errors);
      }
    }

    var responseText =
      typeof xhr.responseText === "string" ? xhr.responseText : "";
    if (xhr.status === 400 && responseText && /required/i.test(responseText)) {
      return CONFIG.knownErrors.fieldRequired;
    }

    if (responseText) {
      try {
        var parsed = JSON.parse(responseText);
        if (parsed && parsed.message) {
          return parsed.message;
        }
        if (parsed && parsed.errors) {
          return JSON.stringify(parsed.errors);
        }
      } catch (parseError) {
        // Short plain-text errors are safe to show; long responses are likely
        // HTML error pages from Knack that would be unreadable in the modal.
        if (responseText.length < 300) {
          return responseText;
        }
      }
    }

    return xhr.statusText || "Request failed";
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** Meeting date label for modal title (field_1402). */
  function formatMeetingDate(model) {
    var dateField = CONFIG.fields.meetingDate;
    var value = model.get ? model.get(dateField) : model[dateField];

    if (!value) {
      return "Meeting";
    }
    if (typeof value === "object" && value.date) {
      return value.date;
    }
    if (typeof value === "object" && value.iso_date) {
      return value.iso_date;
    }
    return String(value);
  }

  /**
   * Normalize field_1423 into [{ id, identifier }, ...].
   * Reads fieldKey_raw from an API record or Backbone model (view_1755).
   */
  function getConnectionRecords(record, fieldKey) {
    if (!record) {
      return [];
    }
    var raw = record.get
      ? record.get(fieldKey + "_raw")
      : record[fieldKey + "_raw"];
    if (!raw || !raw.length) {
      return [];
    }
    return raw.map(function (item) {
      return { id: item.id, identifier: item.identifier || "" };
    });
  }

  /** True when connections include this meeting (by id or date label). */
  function isProjectLinkedToMeeting(connections, meeting) {
    if (!connections || !connections.length || !meeting) {
      return false;
    }
    return connections.some(function (record) {
      if (String(record.id) === String(meeting.id)) {
        return true;
      }
      if (meeting.dateLabel && record.identifier === meeting.dateLabel) {
        return true;
      }
      if (meeting.identifier && record.identifier === meeting.identifier) {
        return true;
      }
      return false;
    });
  }

  /** Display text from a Knack model field (_raw identifier or plain value). */
  function getFieldDisplayValue(model, fieldKey) {
    if (!model || !fieldKey) {
      return "";
    }
    var raw = model.get
      ? model.get(fieldKey + "_raw")
      : model[fieldKey + "_raw"];
    if (raw && raw.length && raw[0].identifier) {
      return String(raw[0].identifier).trim();
    }
    var value = model.get ? model.get(fieldKey) : model[fieldKey];
    if (value === null || value === undefined) {
      return "";
    }
    if (typeof value === "object" && value.identifier) {
      return String(value.identifier).trim();
    }
    return String(value).trim();
  }

  function getApiHeaders() {
    return {
      "X-Knack-Application-Id": Knack.application_id,
      "X-Knack-REST-API-KEY": "knack",
      Authorization: Knack.getUserToken(),
      "content-type": "application/json",
    };
  }

  function getProjectUpdateUrl(projectId) {
    var api = CONFIG.api;
    return (
      (api.baseUrl || "https://api.knack.com/v1") +
      "/scenes/" +
      api.scene +
      "/views/" +
      api.projectUpdateView +
      "/records/" +
      projectId
    );
  }

  function fetchProjectRecord(projectId) {
    return new Promise(function (resolve, reject) {
      $.ajax({
        type: "GET",
        url: getProjectUpdateUrl(projectId),
        headers: getApiHeaders(),
      })
        .done(function (response) {
          resolve(response.record || response);
        })
        .fail(function (xhr) {
          reject(xhr);
        });
    });
  }

  function putProjectPayload(projectId, payload) {
    return new Promise(function (resolve, reject) {
      $.ajax({
        type: "PUT",
        url: getProjectUpdateUrl(projectId),
        headers: getApiHeaders(),
        data: JSON.stringify(payload),
        contentType: "application/json",
      })
        .done(function (response) {
          resolve(response);
        })
        .fail(function (xhr) {
          reject(xhr);
        });
    });
  }

  /** Visible project row IDs from view_1755 (skips group header rows). */
  function getProjectIdsFromTable() {
    var projectIds = [];
    $("#" + CONFIG.views.projects + " tbody tr[id]").each(function () {
      var $row = $(this);
      if ($row.hasClass("kn-table-group")) {
        return;
      }
      var projectId = $row.attr("id");
      if (projectId) {
        projectIds.push(projectId);
      }
    });
    return projectIds;
  }

  /**
   * Build PUT payload for field_1423 only — add or remove one meeting
   * without touching other project fields.
   */
  function buildProjectMeetingPayload(
    meeting,
    existingConnections,
    shouldLink,
  ) {
    var fieldKey = CONFIG.fields.projectMeetingConnection;
    var connections = (existingConnections || []).map(function (record) {
      return { id: record.id, identifier: record.identifier || "" };
    });
    var meetingEntry = {
      id: meeting.id,
      identifier: meeting.identifier || meeting.dateLabel || "",
    };
    var payload = {};

    if (shouldLink) {
      if (
        !connections.some(function (record) {
          return String(record.id) === String(meetingEntry.id);
        })
      ) {
        connections.push(meetingEntry);
      }
    } else {
      connections = connections.filter(function (record) {
        if (String(record.id) === String(meetingEntry.id)) {
          return false;
        }
        if (meeting.dateLabel && record.identifier === meeting.dateLabel) {
          return false;
        }
        if (meeting.identifier && record.identifier === meeting.identifier) {
          return false;
        }
        return true;
      });
    }

    payload[fieldKey] = connections;
    payload[fieldKey + "_raw"] = connections;
    return payload;
  }

  /**
   * Link or unlink one project from a meeting.
   *
   * Always GET the fresh record first, then PUT only field_1423. That merge
   * avoids clobbering other fields and concurrent edits.
   *
   * Knack quirk: clearing the last connection (empty array) often 400s when
   * field_1423 is marked required on view_1786. Retry with "" which Knack
   * accepts as "no connection". Prefer fixing Builder (not required) instead.
   */
  function updateProjectMeetingLink(project, meeting, shouldLink) {
    if (!CONFIG.api.projectUpdateView) {
      return Promise.reject({
        message:
          "DAPCZ API form view is not configured. Set CONFIG.api.projectUpdateView.",
      });
    }

    var fieldKey = CONFIG.fields.projectMeetingConnection;

    return fetchProjectRecord(project.id)
      .then(function (record) {
        var existingConnections = getConnectionRecords(record, fieldKey);

        var payload = buildProjectMeetingPayload(
          meeting,
          existingConnections,
          shouldLink,
        );
        var clearingAllMeetings = !shouldLink && payload[fieldKey].length === 0;

        return putProjectPayload(project.id, payload).catch(function (xhr) {
          if (!clearingAllMeetings || !xhr || xhr.status !== 400) {
            throw xhr;
          }
          var emptyPayload = {};
          emptyPayload[fieldKey] = "";
          emptyPayload[fieldKey + "_raw"] = "";
          return putProjectPayload(project.id, emptyPayload);
        });
      })
      .catch(function (xhr) {
        return Promise.reject({ message: formatApiError(xhr), xhr: xhr });
      });
  }

  function getProjectModel(projectId) {
    var viewKey = CONFIG.views.projects;
    if (
      !Knack.views[viewKey] ||
      !Knack.views[viewKey].model ||
      !Knack.views[viewKey].model.data
    ) {
      return null;
    }
    return Knack.views[viewKey].model.data.get(projectId);
  }

  /** Re-fetch a Knack view and wait briefly for re-render. */
  function refreshViewModels(viewKey) {
    return new Promise(function (resolve) {
      if (!Knack.views[viewKey] || !Knack.views[viewKey].model) {
        resolve();
        return;
      }

      var resolved = false;
      function finish() {
        if (resolved) {
          return;
        }
        resolved = true;
        resolve();
      }

      var timeoutId = setTimeout(finish, 2500);
      $(document).one("knack-view-render." + viewKey, function () {
        clearTimeout(timeoutId);
        setTimeout(finish, 300);
      });

      Knack.views[viewKey].model.fetch({
        success: function () {
          clearTimeout(timeoutId);
          finish();
        },
        error: function () {
          clearTimeout(timeoutId);
          finish();
        },
      });
    });
  }

  /**
   * Build modalRows from visible projects.
   * Link state comes from field_1423_raw on view_1755 Backbone models
   * (requires that column in Builder; hidden via CSS).
   */
  function buildProjectRows(meeting) {
    var fieldKey = CONFIG.fields.projectMeetingConnection;
    var rows = [];

    getProjectIdsFromTable().forEach(function (projectId) {
      var model = getProjectModel(projectId);
      var connections = getConnectionRecords(model, fieldKey);
      var linked = isProjectLinkedToMeeting(connections, meeting);

      rows.push({
        id: projectId,
        zone: getFieldDisplayValue(model, CONFIG.fields.projectZone),
        rsn: getFieldDisplayValue(model, CONFIG.fields.projectRsn),
        label:
          getFieldDisplayValue(model, CONFIG.fields.projectName) || "Project",
        isLinked: linked,
        isChecked: linked,
      });
    });

    return rows;
  }

  function resetModalSort() {
    operationState.modalSort = { column: "project", direction: "asc" };
  }

  function compareNaturalSortValues(a, b) {
    return String(a).localeCompare(String(b), undefined, {
      numeric: true,
      sensitivity: "base",
    });
  }

  function getRowSortValue(row, column) {
    if (column === "zone") {
      return row.zone || "";
    }
    if (column === "rsn") {
      return row.rsn || "";
    }
    return row.label || "";
  }

  function sortModalRows() {
    var sort = operationState.modalSort;
    operationState.modalRows.sort(function (a, b) {
      var result = compareNaturalSortValues(
        getRowSortValue(a, sort.column),
        getRowSortValue(b, sort.column),
      );
      if (result === 0) {
        result = compareNaturalSortValues(a.label, b.label);
      }
      return sort.direction === "desc" ? -result : result;
    });
  }

  function syncModalSortHeaders() {
    var sort = operationState.modalSort;
    $("#dapcz-modal-overlay .dapcz-sort-col[data-sort-col]").each(function () {
      var $th = $(this);
      var column = $th.data("sort-col");
      var $btn = $th.find(".dapcz-sort-btn");
      var $icon = $btn.find(".dapcz-sort-icon");
      var isActive = column === sort.column;

      $btn.toggleClass("is-active", isActive);
      $icon.removeClass("fa-sort fa-sort-asc fa-sort-desc");
      $icon.addClass(
        isActive
          ? sort.direction === "asc"
            ? "fa-sort-asc"
            : "fa-sort-desc"
          : "fa-sort",
      );
      $th.attr(
        "aria-sort",
        isActive
          ? sort.direction === "asc"
            ? "ascending"
            : "descending"
          : "none",
      );
    });
  }

  function handleModalSortClick(event) {
    event.preventDefault();
    var column = $(this).data("sort");
    if (!column) {
      return;
    }
    if (operationState.modalSort.column === column) {
      operationState.modalSort.direction =
        operationState.modalSort.direction === "asc" ? "desc" : "asc";
    } else {
      operationState.modalSort.column = column;
      operationState.modalSort.direction = "asc";
    }
    syncCheckboxStateFromDom();
    renderModalRows();
  }

  /** Copy live checkbox values into modalRows before a re-render. */
  function syncCheckboxStateFromDom() {
    $("#dapcz-modal-rows tr[data-project-id]").each(function () {
      var $row = $(this);
      var projectId = String($row.data("project-id"));
      var isChecked = $row.find(".dapcz-project-checkbox").is(":checked");
      operationState.modalRows.forEach(function (row) {
        if (String(row.id) === projectId) {
          row.isChecked = isChecked;
        }
      });
    });
  }

  function ensureModalShell() {
    if ($("#dapcz-modal-overlay").length) {
      return;
    }

    $("body").append(`
      <div id="dapcz-modal-overlay" class="dapcz-modal-overlay" aria-hidden="true">
        <div id="dapcz-modal" class="dapcz-modal" role="dialog" aria-modal="true">
          <div class="dapcz-modal-header">
            <h3 id="dapcz-modal-title" class="dapcz-modal-title"></h3>
            <button type="button" id="dapcz-modal-close" class="dapcz-modal-close" aria-label="Close">&times;</button>
          </div>
          <p id="dapcz-modal-hint" class="dapcz-modal-hint"></p>
          <div id="dapcz-modal-message"></div>
          <div id="dapcz-modal-filter" class="dapcz-filter-group" role="group" aria-label="Filter projects">
            <button type="button" class="dapcz-filter-btn is-active" data-filter="all">All <span class="dapcz-filter-count" data-count="all">0</span></button>
            <button type="button" class="dapcz-filter-btn" data-filter="assigned">Assigned <span class="dapcz-filter-count" data-count="assigned">0</span></button>
            <button type="button" class="dapcz-filter-btn" data-filter="unassigned">Unassigned <span class="dapcz-filter-count" data-count="unassigned">0</span></button>
          </div>
          <div class="dapcz-modal-table-wrap">
            <table class="dapcz-modal-table">
              <thead>
                <tr>
                  <th class="dapcz-sort-col dapcz-sort-col-select" scope="col">
                    <input type="checkbox" id="dapcz-select-all" class="dapcz-modal-checkbox" aria-label="Select all projects">
                  </th>
                  <th class="dapcz-sort-col" scope="col" data-sort-col="zone">
                    <button type="button" class="dapcz-sort-btn" data-sort="zone">
                      <span class="dapcz-sort-label">Zone</span>
                      <i class="dapcz-sort-icon fa fa-sort" aria-hidden="true"></i>
                    </button>
                  </th>
                  <th class="dapcz-sort-col" scope="col" data-sort-col="rsn">
                    <button type="button" class="dapcz-sort-btn" data-sort="rsn">
                      <span class="dapcz-sort-label">RSN #</span>
                      <i class="dapcz-sort-icon fa fa-sort" aria-hidden="true"></i>
                    </button>
                  </th>
                  <th class="dapcz-sort-col" scope="col" data-sort-col="project">
                    <button type="button" class="dapcz-sort-btn" data-sort="project">
                      <span class="dapcz-sort-label">Project</span>
                      <i class="dapcz-sort-icon fa fa-sort" aria-hidden="true"></i>
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody id="dapcz-modal-rows"></tbody>
            </table>
            <div id="dapcz-modal-empty" class="dapcz-empty-state" hidden></div>
          </div>
          <div id="dapcz-progress-slot"></div>
          <div class="dapcz-modal-actions">
            <a id="dapcz-modal-submit" class="dapcz-btn dapcz-btn-primary" href="javascript:void(0)">
              <span class="icon is-small"><i class="fa fa-link"></i></span><span>Save Project Links</span>
            </a>
            <a id="dapcz-modal-cancel" class="dapcz-btn dapcz-btn-secondary" href="javascript:void(0)">
              <span class="icon is-small"><i class="fa fa-times"></i></span><span>Cancel</span>
            </a>
          </div>
        </div>
      </div>
    `);

    $("#dapcz-modal-close, #dapcz-modal-cancel").on("click", closeModal);
    $("#dapcz-modal-overlay").on("click", function (event) {
      if (event.target === this) {
        closeModal();
      }
    });
    $("#dapcz-select-all").on("change", handleSelectAllChange);
    $("#dapcz-modal-submit").on("click", handleModalSubmit);
    $("#dapcz-modal-filter").on(
      "click",
      ".dapcz-filter-btn",
      handleModalFilterClick,
    );
    $("#dapcz-modal-overlay .dapcz-modal-table").on(
      "click",
      ".dapcz-sort-btn",
      handleModalSortClick,
    );
    $(document).on(
      "change.dapczCheckbox",
      "#dapcz-modal-rows .dapcz-project-checkbox",
      function () {
        var projectId = String($(this).closest("tr").data("project-id"));
        var isChecked = $(this).is(":checked");
        operationState.modalRows.forEach(function (row) {
          if (String(row.id) === projectId) {
            row.isChecked = isChecked;
          }
        });
        syncSelectAllCheckbox();
      },
    );
  }

  function getModalFilterEmptyMessage(filter) {
    if (filter === "assigned") {
      return "No projects are linked to this meeting.";
    }
    if (filter === "unassigned") {
      return "No unassigned projects. All active projects are linked to this meeting.";
    }
    return "There are no active projects to display.";
  }

  function updateFilterCounts() {
    var rows = operationState.modalRows;
    var assigned = rows.filter(function (row) {
      return row.isLinked;
    }).length;
    $('.dapcz-filter-count[data-count="all"]').text("(" + rows.length + ")");
    $('.dapcz-filter-count[data-count="assigned"]').text("(" + assigned + ")");
    $('.dapcz-filter-count[data-count="unassigned"]').text(
      "(" + (rows.length - assigned) + ")",
    );
  }

  function applyModalFilter(filter) {
    operationState.modalFilter = filter || "all";

    $("#dapcz-modal-filter .dapcz-filter-btn").each(function () {
      var isActive = $(this).data("filter") === operationState.modalFilter;
      $(this).toggleClass("is-active", isActive).attr("aria-pressed", isActive);
    });

    var visibleCount = 0;
    $("#dapcz-modal-rows tr[data-project-id]").each(function () {
      var $row = $(this);
      var projectId = String($row.data("project-id"));
      var row = null;
      operationState.modalRows.forEach(function (r) {
        if (String(r.id) === projectId) {
          row = r;
        }
      });
      var isSavedLinked = row ? row.isLinked : false;
      var show =
        operationState.modalFilter === "all" ||
        (operationState.modalFilter === "assigned" && isSavedLinked) ||
        (operationState.modalFilter === "unassigned" && !isSavedLinked);

      $row.toggleClass("is-filter-hidden", !show);
      if (show) {
        visibleCount++;
      }
    });

    var $empty = $("#dapcz-modal-empty");
    var $table = $("#dapcz-modal-overlay .dapcz-modal-table");
    if (visibleCount === 0) {
      $empty
        .text(getModalFilterEmptyMessage(operationState.modalFilter))
        .prop("hidden", false);
      $table.addClass("is-empty");
    } else {
      $empty.prop("hidden", true).empty();
      $table.removeClass("is-empty");
    }

    syncSelectAllCheckbox();
  }

  function handleModalFilterClick(event) {
    event.preventDefault();
    var filter = $(event.currentTarget).data("filter");
    if (!filter || filter === operationState.modalFilter) {
      return;
    }
    applyModalFilter(filter);
  }

  function closeModal() {
    clearModalFeedbackDismiss();
    $("#dapcz-modal-overlay")
      .removeClass("is-active")
      .attr("aria-hidden", "true");
    $("#dapcz-progress-slot").empty();
    $("#dapcz-modal-message").empty();
    operationState.currentMeeting = null;
    operationState.modalRows = [];
    operationState.modalFilter = "all";
    resetModalSort();
  }

  function renderModalRows() {
    sortModalRows();

    var html = operationState.modalRows
      .map(function (row) {
        return `
          <tr class="${row.isLinked ? "is-linked" : ""}" data-project-id="${escapeHtml(
            row.id,
          )}">
            <td>
              <input type="checkbox" class="dapcz-project-checkbox dapcz-modal-checkbox"
                ${row.isChecked ? "checked " : ""}
                aria-label="Select ${escapeHtml(row.label)}">
            </td>
            <td>${escapeHtml(row.zone)}</td>
            <td>${escapeHtml(row.rsn)}</td>
            <td>${escapeHtml(row.label)}</td>
          </tr>`;
      })
      .join("");

    $("#dapcz-modal-rows").html(html);
    $("#dapcz-modal-filter .dapcz-filter-btn").prop("disabled", false);
    syncModalSortHeaders();
    updateFilterCounts();
    applyModalFilter(operationState.modalFilter);
  }

  function getVisibleProjectCheckboxes() {
    return $(
      "#dapcz-modal-rows tr[data-project-id]:not(.is-filter-hidden) .dapcz-project-checkbox",
    );
  }

  function syncSelectAllCheckbox() {
    var $visible = getVisibleProjectCheckboxes();
    var $checked = $visible.filter(":checked");
    var $selectAll = $("#dapcz-select-all");

    if (!$visible.length) {
      $selectAll
        .prop("checked", false)
        .prop("indeterminate", false)
        .prop("disabled", true);
      return;
    }

    $selectAll.prop("disabled", false);
    $selectAll.prop("checked", $visible.length === $checked.length);
    $selectAll.prop(
      "indeterminate",
      $checked.length > 0 && $checked.length < $visible.length,
    );
  }

  function handleSelectAllChange() {
    var isChecked = $("#dapcz-select-all").is(":checked");
    getVisibleProjectCheckboxes().each(function () {
      $(this).prop("checked", isChecked);
      var projectId = String($(this).closest("tr").data("project-id"));
      operationState.modalRows.forEach(function (row) {
        if (String(row.id) === projectId) {
          row.isChecked = isChecked;
        }
      });
    });
    syncSelectAllCheckbox();
  }

  function showModalMessage(type, message) {
    var typeClass =
      type === "error"
        ? "is-error"
        : type === "success"
          ? "is-success"
          : "is-info";
    $("#dapcz-modal-message").html(
      `<div class="dapcz-message ${typeClass}">${message}</div>`,
    );
  }

  function clearModalFeedbackDismiss() {
    if (operationState.feedbackDismissTimeoutId) {
      clearTimeout(operationState.feedbackDismissTimeoutId);
      operationState.feedbackDismissTimeoutId = null;
    }
  }

  function scheduleModalFeedbackDismiss() {
    clearModalFeedbackDismiss();
    operationState.feedbackDismissTimeoutId = setTimeout(function () {
      operationState.feedbackDismissTimeoutId = null;
      $("#dapcz-modal-message").empty();
      $("#dapcz-progress-slot").empty();
    }, CONFIG.feedbackDismissMs);
  }

  function openModal(meeting) {
    ensureModalShell();
    operationState.currentMeeting = meeting;
    operationState.modalFilter = "all";
    resetModalSort();

    $("#dapcz-modal-title").text("Link Active Projects — " + meeting.dateLabel);
    $("#dapcz-modal-hint").text(
      "Checked projects are linked to the " +
        meeting.dateLabel +
        " meeting. Uncheck a project to remove it from this meeting, or check additional projects to link them.",
    );
    $("#dapcz-modal-overlay")
      .addClass("is-active")
      .attr("aria-hidden", "false");

    operationState.modalRows = buildProjectRows(meeting);
    renderModalRows();
  }

  function getMeetingModels() {
    var viewKey = CONFIG.views.meetings;
    if (
      !Knack.views[viewKey] ||
      !Knack.views[viewKey].model ||
      !Knack.views[viewKey].model.data
    ) {
      return [];
    }
    return Knack.views[viewKey].model.data.models || [];
  }

  function getMeetingFromModel(model) {
    return {
      id: model.id,
      dateLabel: formatMeetingDate(model),
      identifier: formatMeetingDate(model),
    };
  }

  function getManageMeetingsScene() {
    var $scene = $("#" + CONFIG.scenes.manageMeetings);
    if ($scene.length) {
      return $scene;
    }
    return $("#" + CONFIG.views.meetings).closest("[id^='kn-scene_']");
  }

  function injectMeetingLinkColumn(view) {
    var viewKey = view && view.key ? view.key : CONFIG.views.meetings;
    var viewSelector = "#" + viewKey;
    var tableSelector = viewSelector + " table.kn-table-table";

    if (!$(tableSelector + " thead tr").length) {
      return;
    }

    if (!$(tableSelector + " thead .dapcz-col").length) {
      $(tableSelector + " thead tr").append(
        '<th class="dapcz-col"><span class="table-fixed-label">Link Projects</span></th>',
      );
    }

    $(tableSelector + " tbody tr").each(function () {
      var $row = $(this);
      if ($row.find(".dapcz-col").length || $row.hasClass("kn-table-group")) {
        return;
      }
      var meetingId = $row.attr("id");
      if (!meetingId) {
        return;
      }
      $row.append(`
        <td class="dapcz-col">
          <a class="kn-button dapcz-open-btn" href="javascript:void(0)" data-meeting-id="${meetingId}">
            <span class="icon is-small"><i class="fa fa-link"></i></span>
            <span>Link Projects</span>
          </a>
        </td>
      `);
    });

    $(viewSelector + " .dapcz-open-btn")
      .off("click.dapcz")
      .on("click.dapcz", handleOpenModalClick);
  }

  function handleOpenModalClick(event) {
    event.preventDefault();
    if (
      operationState.isProcessing ||
      $(event.currentTarget).hasClass("is-disabled")
    ) {
      return;
    }

    var meetingId = $(event.currentTarget).data("meeting-id");
    var viewKey = CONFIG.views.meetings;
    var meetingModel =
      Knack.views[viewKey] &&
      Knack.views[viewKey].model &&
      Knack.views[viewKey].model.data
        ? Knack.views[viewKey].model.data.get(meetingId)
        : null;

    if (!meetingModel) {
      window.alert(
        "Unable to load meeting details. Refresh the page and try again.",
      );
      return;
    }

    openModal(getMeetingFromModel(meetingModel));
  }

  function ensureLinkProjectsButton() {
    var $scene = getManageMeetingsScene();
    if (!$scene.length) {
      return $();
    }

    // Already injected — return it.
    var $existing = $scene
      .find(".dapcz-link-projects-btn")
      .not(".dapcz-open-btn")
      .first();
    if ($existing.length) {
      return $existing;
    }

    // Find a known sibling button so we can drop Link Projects right next to it.
    var $sibling = $scene
      .find("a.kn-button")
      .filter(function () {
        var text = $(this).text().trim();
        return (
          text.indexOf("Add DAPCZ Meeting") !== -1 ||
          text.indexOf("Preview Public View") !== -1
        );
      })
      .last();

    if (!$sibling.length) {
      return $();
    }

    var $button = $(`
      <a class="kn-button dapcz-link-projects-btn" href="javascript:void(0)">
        <span class="icon is-small"><i class="fa fa-link"></i></span>
        <span>Link Projects</span>
      </a>
    `);

    $sibling.after($button);
    $button.on("click.dapcz", handleLinkProjectsButtonClick);
    return $button;
  }

  function clearMeetingWarning() {
    $(".dapcz-meeting-warning").remove();
  }

  function showMeetingWarning() {
    var $anchor = $("#" + CONFIG.views.warningHost);
    clearMeetingWarning();
    if (!$anchor.length) {
      return;
    }
    $anchor.after(
      $("<p>", {
        class: "dapcz-meeting-warning",
        role: "status",
        text: CONFIG.copy.singleMeetingRequired,
      }),
    );
  }

  /**
   * CURRENT meeting count, or null while view_1768 hasn't loaded its data yet.
   * Knack.views[key].model.data only exists after that view renders, so this
   * doubles as the "is the count reliable yet?" check — no flags needed.
   */
  function getMeetingCount() {
    var meetingsView = Knack.views[CONFIG.views.meetings];
    if (!meetingsView || !meetingsView.model || !meetingsView.model.data) {
      return null;
    }
    return (meetingsView.model.data.models || []).length;
  }

  function handleLinkProjectsButtonClick(event) {
    event.preventDefault();
    if (
      operationState.isProcessing ||
      $(event.currentTarget).hasClass("is-disabled")
    ) {
      return;
    }

    var meetings = getMeetingModels();
    if (meetings.length !== 1) {
      return;
    }

    openModal(getMeetingFromModel(meetings[0]));
  }

  /**
   * Single source of truth for button state + warning. Everything is derived
   * from live DOM/model state at call time, so it's safe to call from any
   * render event in any order (view renders fire first, scene render last).
   *
   *   count === null  → data still loading: button disabled, no warning (no flash)
   *   count === 1     → button enabled, no warning
   *   otherwise       → button disabled, warning under view_1746
   */
  function syncMeetingsLinkUi(view) {
    if (view && view.key === CONFIG.views.meetings) {
      injectMeetingLinkColumn(view);
    }

    ensureLinkProjectsButton();

    var count = getMeetingCount();
    var isEnabled = count === 1;

    getManageMeetingsScene()
      .find(".dapcz-link-projects-btn, .dapcz-open-btn")
      .toggleClass("is-disabled", !isEnabled)
      .attr("aria-disabled", String(!isEnabled));

    if (count !== null && !isEnabled) {
      showMeetingWarning();
    } else {
      clearMeetingWarning();
    }
  }

  function getModalProjectChanges() {
    var toLink = [];
    var toUnlink = [];

    syncCheckboxStateFromDom();
    operationState.modalRows.forEach(function (row) {
      var project = { id: row.id, label: row.label };
      if (row.isChecked && !row.isLinked) {
        toLink.push(project);
      } else if (!row.isChecked && row.isLinked) {
        toUnlink.push(project);
      }
    });

    return { toLink: toLink, toUnlink: toUnlink };
  }

  function createProgressBar(total) {
    $("#dapcz-progress-slot").html(`
      <div id="dapcz-progress-container" class="dapcz-progress-container">
        <div class="dapcz-progress-title">Saving Project Links to Meeting</div>
        <div id="dapcz-progress-text" class="dapcz-progress-text">Preparing to update ${total} projects...</div>
        <div class="dapcz-progress-track">
          <div id="dapcz-progress-bar-fill" class="dapcz-progress-fill dapcz-progress-fill-update">
            <div id="dapcz-progress-percentage" class="dapcz-progress-percentage">0%</div>
          </div>
        </div>
        <div class="dapcz-progress-stats">
          <span class="dapcz-progress-stat-item"><i class="fa fa-check-circle dapcz-progress-stat-success"></i> Updated: <span id="dapcz-success-count">0</span></span>
          <span class="dapcz-progress-stat-item"><i class="fa fa-times-circle dapcz-progress-stat-failed"></i> Failed: <span id="dapcz-failed-count">0</span></span>
          <span class="dapcz-progress-stat-item"><i class="fa fa-gears dapcz-progress-stat-remaining"></i> Remaining: <span id="dapcz-remaining-count">${total}</span></span>
        </div>
      </div>
    `);
  }

  function updateProgress(completed, total, failed, currentAction) {
    var percentage = total ? Math.round((completed / total) * 100) : 0;
    $("#dapcz-progress-bar-fill").css("width", percentage + "%");
    $("#dapcz-progress-percentage").text(percentage + "%");
    $("#dapcz-progress-text").text(
      currentAction || "Updating project " + completed + " of " + total,
    );
    $("#dapcz-success-count").text(completed - failed);
    $("#dapcz-failed-count").text(failed);
    $("#dapcz-remaining-count").text(total - completed);
  }

  function completeProgress(total, failed, linkedCount, unlinkedCount) {
    var $progressBar = $("#dapcz-progress-bar-fill");
    $progressBar.removeClass("dapcz-progress-fill-update");
    $progressBar.addClass(
      failed > 0 ? "dapcz-progress-fill-warning" : "dapcz-progress-fill-update",
    );

    if (failed > 0) {
      $("#dapcz-progress-text").text(
        "Finished with errors. Updated " +
          (total - failed) +
          " of " +
          total +
          " projects.",
      );
      return;
    }

    var parts = [];
    if (linkedCount) {
      parts.push("linked " + linkedCount);
    }
    if (unlinkedCount) {
      parts.push("unlinked " + unlinkedCount);
    }
    $("#dapcz-progress-text").text(
      parts.length
        ? "Successfully " + parts.join(" and ") + " project(s)."
        : "Project links saved.",
    );
  }

  function applyProjectChangesBatch(changes, meeting) {
    return new Promise(function (resolve) {
      var batchSize = CONFIG.batchSize;
      var tasks = changes.toLink
        .map(function (project) {
          return { project: project, shouldLink: true, action: "link" };
        })
        .concat(
          changes.toUnlink.map(function (project) {
            return { project: project, shouldLink: false, action: "unlink" };
          }),
        );
      var results = [];

      createProgressBar(tasks.length);

      function processBatch(startIndex) {
        var endIndex = Math.min(startIndex + batchSize, tasks.length);
        var batch = tasks.slice(startIndex, endIndex);

        updateProgress(
          results.length,
          tasks.length,
          results.filter(function (r) {
            return !r.success;
          }).length,
          "Updating projects " +
            (startIndex + 1) +
            "–" +
            endIndex +
            " of " +
            tasks.length,
        );

        Promise.all(
          batch.map(function (task) {
            return updateProjectMeetingLink(
              task.project,
              meeting,
              task.shouldLink,
            )
              .then(function () {
                return {
                  project: task.project,
                  action: task.action,
                  success: true,
                };
              })
              .catch(function (error) {
                return {
                  project: task.project,
                  action: task.action,
                  success: false,
                  error: formatApiError(error),
                };
              });
          }),
        ).then(function (batchResults) {
          results = results.concat(batchResults);
          var failedCount = results.filter(function (r) {
            return !r.success;
          }).length;
          updateProgress(results.length, tasks.length, failedCount);

          if (endIndex < tasks.length) {
            setTimeout(function () {
              processBatch(endIndex);
            }, CONFIG.batchDelay);
          } else {
            completeProgress(
              tasks.length,
              failedCount,
              changes.toLink.length,
              changes.toUnlink.length,
            );
            resolve(results);
          }
        });
      }

      processBatch(0);
    });
  }

  function setModalSubmitLoading(isLoading) {
    var $button = $("#dapcz-modal-submit");
    var $icon = $button.find("i");
    $button.prop("disabled", isLoading).toggleClass("is-loading", isLoading);
    if (isLoading) {
      $icon.removeClass("fa-link").addClass("fa-spinner fa-spin");
    } else {
      $icon.removeClass("fa-spinner fa-spin").addClass("fa-link");
    }
  }

  function handleModalSubmit(event) {
    event.preventDefault();

    var now = Date.now();
    if (operationState.isProcessing) {
      return;
    }
    if (now - operationState.lastOperationTime < CONFIG.operationCooldownMs) {
      return;
    }

    var meeting = operationState.currentMeeting;
    if (!meeting) {
      return;
    }

    var changes = getModalProjectChanges();
    if (!changes.toLink.length && !changes.toUnlink.length) {
      showModalMessage(
        "error",
        "No changes to save. Check or uncheck projects to link or unlink them from this meeting.",
      );
      return;
    }

    if (!CONFIG.api.projectUpdateView) {
      showModalMessage(
        "error",
        "Linking is not configured yet. Add an API-enabled Form view on the Connect Project to Meeting page (field_1423 on dapcz_project) and set CONFIG.api.projectUpdateView in right-of-way.js.",
      );
      return;
    }

    operationState.isProcessing = true;
    operationState.lastOperationTime = now;
    setModalSubmitLoading(true);
    clearModalFeedbackDismiss();
    $("#dapcz-modal-message").empty();

    applyProjectChangesBatch(changes, meeting)
      .then(function (results) {
        var failed = results.filter(function (r) {
          return !r.success;
        });
        var successCount = results.length - failed.length;

        if (failed.length) {
          var errorDetails = failed
            .slice(0, 3)
            .map(function (result) {
              return (
                escapeHtml(result.project.label || result.project.id) +
                " (" +
                escapeHtml(result.action || "update") +
                "): " +
                escapeHtml(result.error || "Update failed")
              );
            })
            .join("<br>");
          showModalMessage(
            "error",
            "Updated " +
              successCount +
              " of " +
              results.length +
              " project(s).<br><br>" +
              errorDetails,
          );
        } else {
          var summaryParts = [];
          if (changes.toLink.length) {
            summaryParts.push("linked " + changes.toLink.length);
          }
          if (changes.toUnlink.length) {
            summaryParts.push("unlinked " + changes.toUnlink.length);
          }
          showModalMessage(
            "success",
            "Successfully " +
              summaryParts.join(" and ") +
              " project(s) for this meeting.",
          );
        }

        scheduleModalFeedbackDismiss();

        return Promise.all([
          refreshViewModels(CONFIG.views.projects),
          refreshViewModels(CONFIG.views.meetings),
        ]).then(function () {
          operationState.modalFilter = "all";
          operationState.modalRows = buildProjectRows(meeting);
          renderModalRows();
        });
      })
      .catch(function (error) {
        console.error("DAPCZ link projects failed:", error);
        showModalMessage(
          "error",
          "Something went wrong while linking projects. Please try again.",
        );
        scheduleModalFeedbackDismiss();
      })
      .finally(function () {
        operationState.isProcessing = false;
        setModalSubmitLoading(false);
      });
  }

  return {
    CONFIG: CONFIG,
    syncMeetingsLinkUi: syncMeetingsLinkUi,
  };
})();

$(document).on(
  "knack-view-render." + DapczLink.CONFIG.views.meetings,
  function (event, view) {
    DapczLink.syncMeetingsLinkUi(view);
  },
);

$(document).on(
  "knack-view-render." + DapczLink.CONFIG.views.meetingsTable,
  function (event, view) {
    DapczLink.syncMeetingsLinkUi(view);
  },
);

// Scene render fires after all views have rendered — final authoritative sync.
$(document).on(
  "knack-scene-render." + DapczLink.CONFIG.scenes.manageMeetings,
  function () {
    DapczLink.syncMeetingsLinkUi();
  },
);

/********************************************************************/
/* Generates a Strong Random Password for Internal Account Creation */
/********************************************************************/
function generatePassword() {
  const PASSWORD_LENGTH = 20;
  const LOWER = "abcdefghijklmnopqrstuvwxyz";
  const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const NUMBERS = "0123456789";
  const SPECIAL = "!@#$%&*^"; //  `(` and `)` are not special chars according to Knack
  const ALL_CHARS = LOWER + UPPER + NUMBERS + SPECIAL;
  /*
   * Generates a cryptographically secure random integer between 0 and max (inclusive) using rejection sampling to avoid modulo bias.
   * Must be between 0 and 255 since this uses Uint8Array with 255 as the max value and excludes integers greater than max
   */
  function getRandomInt(max) {
    let int = null;
    do {
      const randomIntArray = new Uint8Array(1);
      crypto.getRandomValues(randomIntArray);
      int = randomIntArray[0];
    } while (int !== null && int > max);
    return int;
  }
  // Make sure password contains all required character types
  function hasAllCharacterTypes(password) {
    const pwArray = password.split("");
    const hasLower = pwArray.some((char) => LOWER.includes(char));
    const hasUpper = pwArray.some((char) => UPPER.includes(char));
    const hasNumber = pwArray.some((char) => NUMBERS.includes(char));
    const hasSpecial = pwArray.some((char) => SPECIAL.includes(char));
    return hasLower && hasUpper && hasNumber && hasSpecial;
  }
  // Loop until a valid password is generated
  let password = "";
  do {
    password = "";
    for (let i = 0; i < PASSWORD_LENGTH; i++) {
      password += ALL_CHARS[getRandomInt(ALL_CHARS.length - 1)];
    }
  } while (!hasAllCharacterTypes(password));
  return password;
}

// Load Password for Internal Account Creation form
$(document).on("knack-view-render.view_29", function (event, scene) {
  var pw = generatePassword();
  $('input[name$="password"]').val(pw);
  $('input[name$="password_confirmation"]').val(pw);
});

/*************************************/
/**** COA FOOTER - Simple Version ****/
/*************************************/
// Dynamically injects a branded footer into specific customer-facing standard Knack pages only.
// Use this version for apps where displaying the footer on modal windows is not required.
// Caution: Navigating from a standard page > modal page > and then to a new standard page from a menu view on that modal page may cause footer ghosting/duplication to occur
// Best Practice: Modals are okay as long as a user isnt required to navigate with the modal. Instead the user should navigate via the top nav or a standard page
//
// To display the footer on a new page: append its URL hash and scene ID comment to the footerHashes array below.
(function () {
  // List of exact URL hashes that should display the footer. Only exact matches are used — child pages (e.g. #customer/my-projects/) are automatically excluded.
  const footerHashes = [
    "#customer/", // scene_482 customer login
    "#portal-home/", // scene_291
    "#all-services/", // scene_306
    "#tcp-traffic-control-plan/", // scene_302
    "#tcp-conflict-shared/", // scene_305
  ];

  // Our structured Footer HTML consisting of the COA Brand, the Privacy Policy, and any app specific Contact Info
  // Styling is handled in the Knack CSS file via the #coa-footer selector.
  const footerHTML = `
    <div id="coa-footer">
      <img 
        src="https://images.gitbook.com/__img/dpr=2,width=760,onerror=redirect,format=auto,signature=1503205633/https%3A%2F%2Ffiles.gitbook.com%2Fv0%2Fb%2Fgitbook-x-prod.appspot.com%2Fo%2Fspaces%252FCqNGfEc0WO4ar1y6yBB3%252Fuploads%252F94aonme89HIUpHVnpeuK%252FCOA-Logo-Horizontal-Official-RGB.png%3Falt%3Dmedia%26token%3Da9121b5d-9d3c-41d0-9e72-90e25938e553" 
        alt="City of Austin Footer Logo" 
      />
      <a href="https://www.austintexas.gov/page/privacy-policy" target="_blank" rel="noopener noreferrer">
        Privacy Policy
      </a>
    </div>
  `;

  // Inject footer for standard pages. Runs on initial page load and every time the URL hash changes.
  function injectFooter() {
    const hash = window.location.hash;

    // Check if the current hash exactly matches one of our footer pages
    const shouldShow = footerHashes.includes(hash);

    // If we're not on a footer page, remove the footer and exit
    if (!shouldShow) {
      $("#coa-footer").remove();
      return;
    }

    // Check if the footer is already present in #knack-body
    if ($("#knack-body #coa-footer").length) return;

    // Poll every 100ms for #knack-body to be available in the DOM as it may not exist immediately after hash change. Exits after 2s.
    const maxAttempts = 20;
    let attempts = 0;

    const interval = setInterval(function () {
      attempts++;
      if ($("#knack-body").length) {
        clearInterval(interval);
        $("#knack-body").append(footerHTML);
      } else if (attempts >= maxAttempts) {
        clearInterval(interval);
        console.warn("COA Footer: #knack-body not found after max attempts");
      }
    }, 100);
  }

  // Run on initial page load
  $(window).on("load", injectFooter);

  // Run on every hash change (triggered by navigation)
  $(window).on("hashchange", injectFooter);
})();

/************************************************/
/********** Vendor Accessibility Fixes **********/
/************************************************/
// Delete Button Accessibility
function labelChoiceCloseButtons() {
  // Connection field selection "x" (Chosen multi-select)
  $('a.search-choice-close:not([aria-label])').each(function () {
    var $x = $(this);
    var choiceText = $.trim($x.siblings('span').first().text()) ||
                     $.trim($x.closest('.search-choice').text());
    var label = choiceText ? 'Remove ' + choiceText : 'Remove selection';
    // Buttonify and label Choice "x"
    $x.attr({ 'role': 'button', 'aria-label': label, 'title': label });
  });
}

$(document).on('knack-page-render.any', function () {
  // Close Modal delete buttons
  $('button.delete.close-modal').attr('aria-label', 'Close Modal');

  // Page Rule Message delete buttons on page/scene
  $('button.delete:not(.close-modal)').attr('aria-label', 'Close Message');

  // Selections already present (edit forms or inline table edits with saved values)
  labelChoiceCloseButtons();
});

// Dynamically label selections added after scene render
new MutationObserver(function () {
  if ($('a.search-choice-close:not([aria-label])').length) {
    labelChoiceCloseButtons();
  }
}).observe(document.body, { childList: true, subtree: true });

// Since we role="button" we allow Space to activate it instead of scrolling; responds to Enter by default
$(document).on('keydown', 'a.search-choice-close', function (e) {
  if (e.key === ' ' || e.key === 'Spacebar') {
    e.preventDefault();
    $(this).trigger('click');
  }
});
