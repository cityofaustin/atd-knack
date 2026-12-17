// Setting constant variable to this app URL
const APP_URL = `https://atd.knack.com/${Knack.app.attributes.slug}`;
const KNACK_APP_ID = Knack.application_id;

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
    id: "coacd-button-login"
  });
  $coacdButton.appendTo("#" + viewId);

  // Append Big SSO Login button and non-SSO Login button
  bigButton("coacd-big-button", "coacd-button-login", url, "sign-in", "Sign-In")

  $coacdButton.append(
    "<a class='small-button' href='javascript:void(0)'>" +
      "<div class='small-button-container'><span><i class='fa fa-lock'></i></span><span> Non-COA Sign-In</span></div></a>"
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
function bigButton(id, view_id, url, fa_icon, button_label, target_blank = false, is_disabled = false, callback = null) {
  const disabledClass = is_disabled ? " big-button-disabled'" : "'";
  const newTab = target_blank ? " target='_blank'" : "" ;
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

/********************************************/
/************** Small Buttons ***************/
/********************************************/
// Create Small Button nested in a block
function smallButton(id, view_id, url, fa_icon, button_label, is_disabled = false, callback = null) {
  const disabledClass = is_disabled ? " small-button-disabled'" : "'";
  const html = `
    <a id='${id}' 
       class='back-button${disabledClass}' 
       href='${url}'>
      <span><i class='fa fa-${fa_icon}'></i></span>
      <span> ${button_label}</span>
    </a>
  `;

  $(`#${view_id}`).append(html);
  if (callback) callback();
}

$(document).on("knack-page-render.any", function (event, page) {
  // Hide the entire "Repeat" checkbox and label
  $("label:contains('Repeat')").hide();

  // Rename confusing google maps link
  $('a[title="view in google maps"]').text("View on Google Maps");
});

/**
 * Set the URL of the embedded AGOL map on the MMC issue/service request details page
 */
$(document).on("knack-scene-render.scene_428", function () {
  var iframe_url = $(".kn-detail.field_1403 a").attr("href");
  $(".view_1852").hide();
  $("#csr_view").attr("src", iframe_url);
});

$(document).on("knack-view-render.view_1407", function (event, page) {
  //  default city/state for VZA enforcement
  $("#city").val("Austin");
  $("#state").val("TX");
});

function changeFieldColor(field, color_map) {
  var child_field = $(field).find(".kn-value");
  var value = child_field.text();
  if (color_map[value]) {
    $(child_field).css({
      "background-color": color_map[value].background_color,
      color: color_map[value].color,
    });
  }
}

var colorMapOne = {
  "NEED TO BE ISSUED": { background_color: "#e41a1c", color: "#fff" },
  "ON HOLD": { background_color: "#aeaeae", color: "#fff" },
  ISSUED: { background_color: "#377eb8", color: "#fff" },
  "NEEDS GIS": { background_color: "#984ea3", color: "#fff" },
  "FINAL REVIEW": { background_color: "#4daf4a", color: "#fff" },
};

/********************************************************/
/*** Relabel Attachment Links in Tables to Name Field ***/
/********************************************************/
//  replace attachment file name with name field. hide_name to hide nameField from table
function replaceAttachmentFilenameWithNameField(fileFieldId, nameFieldId, hide_name = true) {
  // find each attachment cell
  $("td." + fileFieldId).each(function() {
    // find each attachment link within the cell
    $(this).find("span").children("span").each(function() {
      let attachmentType = "View";
      let fileRecordId = $(this).context.id;

      // if neighboring field exists on same table, retrieve the corresponding type
      $(this).closest("tr").children("td." + nameFieldId)
        .find("span")
        .children("span")
        .each(function() {
          let nameRecordId = $(this).context.id;
          if (fileRecordId == nameRecordId) {
            attachmentType = $(this).text();
          }
        });
      //  update link contents
      $(this).find("a").html(attachmentType);
    });
  });

  // hides the name field ID based on third parameter. Default true.
  if (hide_name){
    $("td." + nameFieldId).hide();
    $("th." + nameFieldId).hide();
  }
}

$(document).on("knack-view-render.any", function (event, view, data) {
  replaceAttachmentFilenameWithNameField("field_3176", "field_3174"); // Traffic Count Attachments
});

//  replace 'Quantity' label with UOM of measure by parsing the select value contents
//  was unable to use the chosen.js native events because of however Knack has implemented them
//  so listening for click which is a bit wonky
function setUOM(element) {
  //  expects a connection selector field with a pipe-delmited name/unit of measure
  var item = $(element).find("span").text();

  if (item.split("|")[1]) {
    var unitOfMeasure = item.split("|")[1].trim();
    $("#kn-input-field_2214").find(".kn-input-label").text(unitOfMeasure);
  }
}

$(document).on("knack-scene-render.scene_716", function (event, page) {
  //  handle a click
  $("#view_1929_field_2220_chzn").click(function () {
    setUOM(this);
  });

  //  and for good measure update UOM on field focus
  $("#field_2214").focus(function () {
    var element = $("#view_1929_field_2220_chzn")["0"];
    setUOM(element);
  });
});

//////////////////////////////////////////////////
// Remove non-digits from street segment inputs///
//////////////////////////////////////////////////

/**
 * Restricts an input field to digits by removing all non-digit characters.
 * This function is designed to be used as a jQuery event handler.
 *
 * @function restrictToDigits
 * @this {jQuery} The jQuery object representing the input element
 * @returns {void}
 *
 * @example
 * // Attach to a specific input field
 * $("#phone-number").keyup(restrictToDigits);
 *
 * @example
 * // Use with event delegation
 * $(document).on("keyup", ".digits-only", restrictToDigits);
 *
 * @example
 * // Attach to multiple events
 * $("#zip-code").on("keyup input paste", restrictToDigits);
 */
function restrictToDigits() {
  var currentValue = $(this).val();
  // Remove all non-digit characters
  var digitsOnly = currentValue.replace(/\D/g, "");
  // Only update if the value changed to avoid cursor jumping
  if (currentValue !== digitsOnly) {
    $(this).val(digitsOnly);
  }
}

$(document).on("knack-view-render.view_1199", function () {
  // New location form - add primary street segment
  $("#field_119").on("input", restrictToDigits);
});

$(document).on("knack-view-render.view_1200", function () {
  // New location form - cross street segment
  $("#field_119").on("input", restrictToDigits);
});

$(document).on("knack-view-render.view_1207", function () {
  // Edit location form - primary street segment
  $("#field_119").on("input", restrictToDigits);
});

$(document).on("knack-view-render.view_1206", function () {
  // Edit location form - cross street segment
  $("#field_119").on("input", restrictToDigits);
});

////////////////////////////////////////
// End non-digit character removal /////
////////////////////////////////////////

/////////////////////////////////////////////////////////////
//// Change field color of inventory request statuses ///////
/////////////////////////////////////////////////////////////

function changeFieldColor(fieldClass, color_map) {
  var child_field = $(fieldClass).find(".kn-value");
  var value = child_field.text();
  if (color_map[value]) {
    $(child_field).css({
      "background-color": color_map[value].background_color,
      color: color_map[value].color,
    });
  }
}

function insertIcon(fieldClass, icon_map) {
  var child_field = $(fieldClass).find(".kn-value");
  var value = child_field.text();
  var elem = $(fieldClass).find(".kn-value").find("span")[0];

  $(elem).before(
    "<span> <i class='fa fa-" + icon_map[value].icon + "'></i> </span>"
  );
}

var colorMapOne = {
  "Needs to be issued": {
    background_color: "#377eb8",
    color: "#fff",
    icon: "exclamation-circle",
  },
  "Review needed": {
    background_color: "#f5901f",
    color: "#fff",
    icon: "exclamation-triangle",
  },
  "Needs AIMS entry": {
    background_color: "#ff9b9c",
    color: "#fff",
    icon: "exclamation-triangle",
  },
  Completed: {
    background_color: "",
    color: "#adadad",
    icon: "check-circle",
  },
  Cancelled: {
    background_color: "#adadad",
    color: "#000",
    icon: "times-circle-o",
  },
};

$(document).on("knack-scene-render.scene_1085", function () {
  //  inventory request details
  changeFieldColor(".field_3556", colorMapOne);
  insertIcon(".field_3556", colorMapOne);
});
////////////////////////////////////////////////////////////
////////// End field color setting ////////////////////
///////////////////////////////////////////////////////

/////////////////////////////////////////////////////////////
//// Begin Set Weighted Unit Cost ///////////////////////////
/////////////////////////////////////////////////////////////
$(document).on("knack-scene-render.scene_1171", function (event, page) {
  function appendErrorMessage(msg) {
    var errorDiv = $(
      '<div id="' +
        page.key +
        '-fail" class="kn-message is-error"><span class="kn-message-body"><p><strong>' +
        msg +
        "</strong></p></span></div>"
    );
    errorDiv.insertBefore($(".kn-submit")[0]);
  }

  function dollarsToNum(val) {
    // Attempts to parse a float from a dollar string. Returns a float or NaN.
    if (typeof val === "number") {
      // if val is a number, return it
      return val;
    } else if (!typeof val === "string") {
      // not a number or string, set it to NaN and let validation catch it
      return NaN;
    }
    // we use Number here (and elsewhere) instead of parseFloat, because we don't want to tolerate any
    // unexpected text in the value we're parsing. e.g. parseFloat("23abcd12") would return `23`
    return Number(val.replace("$", "").replaceAll(",", "").trim());
  }

  function getWeightedUnitCost(state) {
    var weightedUnitCost =
      (state.quantity.current * state.cost.current +
        state.quantity.restock * state.cost.restock) /
      (state.quantity.current + state.quantity.restock);
    return Number(weightedUnitCost.toFixed(4));
  }

  function handleWeightedUnitCostChange(state) {
    var isValid = state.isValid();
    if (!isValid && !state.errorIsShowing) {
      // show error banner
      appendErrorMessage(
        "Unable to submit. Please verify that all fields are populated correctly."
      );
      // hide submit button
      $(".kn-button").hide();
      state.errorIsShowing = true;
    } else if (isValid) {
      // remove error banner
      $("#" + page.key + "-fail").remove();
      // show submit button
      $(".kn-button").show();
      state.errorIsShowing = false;
    } else {
      // leave existing error banner up
      return;
    }
  }

  function areInputsValid() {
    // ensure that the user-input values are valid. the restock unit cost, quantity
    // and, as a safegaurd, the calculated weighted unit cost, must be non-zero numbers
    var valsToTest = [
      this.cost.updated,
      this.quantity.restock,
      this.cost.restock,
    ];
    return valsToTest.every((val) => {
      if (isNaN(val) || typeof val !== "number" || val === 0) {
        return false;
      } else {
        return true;
      }
    });
    return results;
  }

  var detailsView = "view_2865";

  var fields = {
    cost: {
      current: "field_245",
      previous: "field_3786",
      restock: "field_3783",
      updated: "field_245",
    },
    quantity: {
      current: "field_3579",
      previous: "field_3906",
      restock: "field_3785",
    },
  };

  var state = {
    quantity: {
      restock: null,
      current: null,
    },
    cost: {
      restock: null,
      current: null,
      updated: null,
    },
    isValid: areInputsValid,
    errorIsShowing: false,
  };

  // clear out pre-existing values from these form fields. these fields are used to "translate"
  // values to the related unit_cost_history records that are created by form rule on submission,
  // there may be values in these fields from previous restocking
  $("#" + fields.cost.restock).val("");
  $("#" + fields.quantity.restock).val("");
  $("#" + fields.cost.updated).val("");

  // prevent editing of new unit cost field. this will be set programmatically
  $("#" + fields.cost.updated).prop("disabled", true);

  state.quantity.current = parseInt(
    $(
      $("#" + detailsView)
        .find("div.kn-detail." + fields.quantity.current)
        .find(".kn-detail-body span")[0]
    )
      .text()
      .replaceAll(",", "")
      .trim()
  );

  // handle situation where stock levels are negative (this should not but prob will happen)
  state.quantity.current =
    state.quantity.current > 0 ? state.quantity.current : 0;

  state.cost.current = dollarsToNum(
    $(
      $("#" + detailsView)
        .find("div.kn-detail." + fields.cost.current)
        .find(".kn-detail-body span")[0]
    ).text()
  );
  /*
        set the value of the preivous unit cost and quanity. these fields are hidden to the 
        user and we pass these values via submit rule that inserts them into a log record
      */
  $("#" + fields.cost.previous)
    .val(state.cost.current)
    .prop("disabled", true);

  $("#" + fields.quantity.previous)
    .val(state.quantity.current)
    .prop("disabled", true);

  // we call handleWeightedUnitCostChange to initialize the error state and hide submit button
  // until all fields are populated
  handleWeightedUnitCostChange(state);

  $("#" + fields.cost.restock).on("input", function () {
    state.cost.restock = dollarsToNum($(this).val());
    state.cost.updated = getWeightedUnitCost(state);
    $("#" + fields.cost.updated).val(state.cost.updated);
    handleWeightedUnitCostChange(state);
  });

  $("#" + fields.quantity.restock).on("input", function () {
    state.quantity.restock = Number($(this).val());
    state.cost.updated = getWeightedUnitCost(state);
    $("#" + fields.cost.updated).val(state.cost.updated);
    handleWeightedUnitCostChange(state);
  });
});

///////////////////////////////////////////////////////////
//// End Set Weighted Unit Cost ///////////////////////////
///////////////////////////////////////////////////////////

// Add "Refresh" button to inventory requests table
$(document).on("knack-view-render.view_2698", function (event, page) {
  var button = $(
    "<span style='width: 2em'></span><button id='refresh-view_2698' style='border-radius: .35em !important' class='kn-button is-primary'><i class='fa fa-refresh'></i><span style='width: .5em'></span>Refresh</button>"
  );

  button.insertAfter(
    $("#view_2698").find("form.table-keyword-search").find("a")[0]
  );

  $("#refresh-view_2698").click(function (e) {
    e.preventdefault();
    Knack.views["view_2698"].model.fetch();
  });
});

//////////////////////////////////////////////////////
// Disable editing of task order on work orders   ////
//////////////////////////////////////////////////////

/* 
  This logic ensures that a work order's task order cannot be edited if
  any inventory transactions have been financially processed. This is
  dependent on a view being added to the work order edit view which
  displays the `SUM_JV_TRANSACTIONS_COMPLETED` field. This field
  indicates if any financial transactions have been processed.
  
  If financial txns have been processed, then the editable select field
  will be replaced with a static span of text.
  */
function getDetailsFieldValue(fieldKey) {
  var spans = $("div." + fieldKey).find(".kn-detail-body span");
  if (!spans || spans.length === 0) {
    return null;
  }
  var span = spans[0];
  if (!span) {
    return null;
  }
  return $(span).text();
}

function removeParentDetails(fieldKey) {
  var details = $("." + fieldKey).closest(".kn-details");
  if (details) {
    details.remove();
  }
}

function getConnectionFieldValue(fieldKey) {
  return $($("#connection-picker-chosen-" + fieldKey)[0]).find("span")[0]
    .textContent;
}

function conditionallyDisableTaskOrderEditing() {
  var JV_STATUS_FIELD_KEY = "field_3871";
  var TK_FIELD_KEY = "field_2634";
  var taskOrderValue = null;

  var jvStatus = getDetailsFieldValue(JV_STATUS_FIELD_KEY);
  // always hide this details view, users don't need to see it
  removeParentDetails(JV_STATUS_FIELD_KEY);

  if (jvStatus && jvStatus > 0) {
    // hide the the task order connection field
    // attempt to get the current value of the task order connection field
    // we're dealing with a race condition with the Chosen lib, which
    // knack uses for async select inputs.
    //
    // side note: i did try to interface directly with jquery-chosen, which has
    // a mechanism for disabling inputs, but i could not get it to work. i think
    // it's a context issue
    // https://stackoverflow.com/questions/17153417/disable-jquery-chosen-dropdown
    var MAX_ATTEMPTS = 3;
    var attempts = 0;
    var loop = setInterval(function () {
      // the connection field will have a value of "Select" until rendering is complete
      // it may *actually* have a value of select (i.e., it's blank)
      // or we may be waiting for the field to render
      attempts++;
      taskOrderValue = getConnectionFieldValue(TK_FIELD_KEY);
      if (taskOrderValue != "Select") {
        // append TK field value as text
        $("#kn-input-" + TK_FIELD_KEY).append(
          "<span>" + taskOrderValue + "</span>"
        );
        // hide TK connection input
        // it's important that we hide—-not remove--this field, because removing
        // could have weird side effects when the form is submitted
        $("#kn-input-" + TK_FIELD_KEY)
          .find(".control")
          .addClass("hiddenFormField");
        clearInterval(loop);
      } else if (attempts === MAX_ATTEMPTS) {
        // append TK field value as text
        $("#kn-input-" + TK_FIELD_KEY).append("<span>(none)</span>");
        // hide TK connection input
        $("#kn-input-" + TK_FIELD_KEY)
          .find(".control")
          .addClass("hiddenFormField");
        clearInterval(loop);
      }
    }, 1000);
  }
}

$(document).on("knack-scene-render.scene_1130", function (event, scene) {
  conditionallyDisableTaskOrderEditing();
});

$(document).on("knack-scene-render.scene_1048", function (event, scene) {
  conditionallyDisableTaskOrderEditing();
});

$(document).on("knack-scene-render.scene_297", function (event, scene) {
  conditionallyDisableTaskOrderEditing();
});
$(document).on("knack-scene-render.scene_634", function (event, scene) {
  conditionallyDisableTaskOrderEditing();
});


/**************************************/
/*** Technician Time Log Validation ***/
/**************************************/

(function() {
  'use strict';
  
  // Date fields configuration
  const DATE_FIELDS = [
    { key: "field_2020", name: "Issue Received" },
    { key: "field_1437", name: "Arrive at Worksite" },
    { key: "field_1438", name: "Leave Work Site" },
    { key: "field_1425", name: "Return to Shop" },
  ];
  
  // Inject custom CSS for error message styling
  const injectCustomStyles = () => {
    const styleId = 'time-log-validation-styles';
    
    // Check if styles already exist
    if ($(`#${styleId}`).length) return;
    
    const customStyles = `
      <style id="${styleId}">
        /* Error message font size for Desktop */
        .kn-message.is-error .kn-message-body p {
          font-size: 14px !important;
          line-height: 1.4 !important;
        }
        
        /* Larger Error message font for Tablet */
        @media (max-width: 800px) {
          .kn-message.is-error .kn-message-body p {
            font-size: 18px !important;
            line-height: 1.3 !important;
          }
        }
        
        /* Error message font size for Mobile */
        @media (max-width: 635px) {
          .kn-message.is-error .kn-message-body p {
            font-size: 12px !important;
            line-height: 1.3 !important;
          }
        }
      </style>
    `;
    
    $('head').append(customStyles);
  };
  
  /**************************************************************************
   * UTILITY FUNCTIONS - Low-level helpers
   **************************************************************************/
  
  const getDatetime = (inputId) => {
    try {
      // Date-time field has two inputs, one for date, and one for time
      const dateValue = $(`#${inputId}`).val();
      const timeValue = $(`#${inputId}-time`).val();

      // Return undefined if date field is empty
      if (!dateValue) return undefined;

      // If time field is empty or invalid, default to 0:00 (like Knack does)
      let timeToUse = timeValue || "0:00";

      // Improved regex to parse time with optional AM/PM
      // Matches formats like: "14:30", "2:30pm", "2:30 PM", "02:30am"
      const timeMatch = timeToUse.match(/^\s*(\d{1,2}):(\d{2})\s*(am|pm)?\s*$/i);
      
      if (!timeMatch) {
        // If time doesn't match expected format, default to 0:00
        return new Date(`${dateValue} 0:0`);
      }

      let hours = parseInt(timeMatch[1], 10);
      const minutes = parseInt(timeMatch[2], 10);
      const amPm = timeMatch[3]?.toLowerCase();

      // Validate parsed values
      if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
        // If invalid, default to 0:00
        hours = 0;
        minutes = 0;
      }

      // Adjust hours for 12-hour format with AM/PM
      if (amPm === "pm" && hours < 12) {
        hours += 12;
      } else if (amPm === "am" && hours === 12) {
        hours = 0;
      }

      // Construct the date object
      const dateTimeString = `${dateValue} ${hours}:${minutes}`;
      const dateObject = new Date(dateTimeString);

      // Validate that the date object is valid
      if (isNaN(dateObject.getTime())) {
        console.warn(`Invalid date/time constructed for input: ${inputId} - Date: ${dateValue}, Time: ${timeValue}`);
        return undefined;
      }

      return dateObject;
    } catch (error) {
      console.error(`Error parsing date/time for input: ${inputId}`, error);
      return undefined;
    }
  };

  const formatErrorMessage = (startField, endField) => {
    return `<u>${startField.name}</u> must be earlier than <u>${endField.name}</u><br/>`;
  };
  
  /**************************************************************************
   * UI FUNCTIONS - DOM manipulation for errors
   **************************************************************************/
  
  const highlightErrorField = (inputId) => {
    $(inputId).addClass("input-error");
    $(`${inputId}-time`).addClass("input-error");
  };

  const appendErrorMessage = (viewKey, formDiv, msg) => {
    // remove existing error msg if present
    $(`#${viewKey}-fail`).remove();
    
    const errorDiv = $(
      `<div id="${viewKey}-fail" class="kn-message is-error">
        <span class="kn-message-body">
          <p><strong>${msg}</strong></p>
        </span>
      </div>`
    );
    errorDiv.insertBefore(formDiv);
  };

  const updateErrorMessage = (viewKey, formDiv, errorMessages) => {
    $(`#${viewKey}-fail`).remove();
    
    if (errorMessages.length > 0) {
      const msg = errorMessages.join("");
      const errorDiv = $(
        `<div id="${viewKey}-fail" class="kn-message is-error">
          <span class="kn-message-body">
            <p><strong>${msg}</strong></p>
          </span>
        </div>`
      );
      errorDiv.insertBefore(formDiv);
    }
  };

  const removeErrorStyling = (inputId, viewKey, formDiv, dateFields) => {
    $(inputId).removeClass("input-error");
    $(`${inputId}-time`).removeClass("input-error");
    
    // Re-validate all fields and rebuild error messages
    const errorMessages = [];
    
    for (let i = 1; i < dateFields.length; i++) {
      const startField = dateFields[i - 1];
      const endField = dateFields[i];
      const startDateTime = getDatetime(`${viewKey}-${startField.key}`);
      const endDateTime = getDatetime(`${viewKey}-${endField.key}`);
      
      if (startDateTime === undefined || endDateTime === undefined) {
        continue;
      }
      
      // Check if times are equal or if start is after end
      if (startDateTime >= endDateTime) {
        // Check if these fields still have error styling
        const startHasError = $(`#${viewKey}-${startField.key}`).hasClass("input-error");
        const endHasError = $(`#${viewKey}-${endField.key}`).hasClass("input-error");
        
        if (startHasError || endHasError) {
          errorMessages.push(formatErrorMessage(startField, endField));
        }
      }
    }
    
    // Update the error message banner
    updateErrorMessage(viewKey, formDiv, errorMessages);
  };
  
  /**************************************************************************
   * INITIALIZATION - Event handlers and setup
   **************************************************************************/

  //Add Time Log form
  $(document).on("knack-view-render.view_3169", (event, page) => {
    const { key: viewKey } = page;
    let formDiv;
    
    // Inject custom styles once when view renders
    injectCustomStyles();

    // Set up event listeners to clear errors when fields are interacted with
    DATE_FIELDS.forEach((field) => {
      const fieldSelector = `#${viewKey}-${field.key}`;
      const timeSelector = `${fieldSelector}-time`;
      
      // Remove error styling when either date or time input is focused/changed
      $(fieldSelector).on("focus change", () => {
        if (!formDiv) {
          formDiv = $(`#${viewKey} .kn-button`).closest("div")[0];
        }
        removeErrorStyling(fieldSelector, viewKey, formDiv, DATE_FIELDS);
      });
      
      $(timeSelector).on("focus change", () => {
        if (!formDiv) {
          formDiv = $(`#${viewKey} .kn-button`).closest("div")[0];
        }
        removeErrorStyling(fieldSelector, viewKey, formDiv, DATE_FIELDS);
      });
    });

    $(`#${viewKey} .kn-button`).on("click", function () {
      let passesValidation = true;
      const currentFormDiv = $(this).closest("div")[0];
      let errorMsgs = "";

      // Clear any existing errors before re-validating - scoped to this view only
      $(`#${viewKey} .input-error`).removeClass("input-error");
      $(`#${viewKey}-fail`).remove();

      // Improved loop - dynamically uses DATE_FIELDS.length instead of hard-coded value
      for (let i = 1; i < DATE_FIELDS.length; i++) {
        const startField = DATE_FIELDS[i - 1];
        const endField = DATE_FIELDS[i];
        const startDateTime = getDatetime(`${viewKey}-${startField.key}`);
        const endDateTime = getDatetime(`${viewKey}-${endField.key}`);

        if (startDateTime === undefined || endDateTime === undefined) {
          // this only happens when a date or time field is blank
          // in which case we do not validate start/end. Knack validations
          // will step in if these fields are required
          continue;
        }
        // Changed from > to >= to catch equal times as well
        if (startDateTime >= endDateTime) {
          passesValidation = false;
          // highlight errored fields with red border
          highlightErrorField(`#${viewKey}-${startField.key}`);
          highlightErrorField(`#${viewKey}-${endField.key}`);

          errorMsgs = `${errorMsgs}${formatErrorMessage(startField, endField)}`;
        }
      }
      if (!passesValidation) {
        // show red error banner
        appendErrorMessage(viewKey, currentFormDiv, errorMsgs);
      }
      return passesValidation;
    });
  });

})();


//// Update link text to cabinet details page from signal detals
$(document).on("knack-view-render.view_1261", function (event, page) {
  // find cabinet ID field div
  var el = $(".field_1789");
  // find child <a>
  var a = $(el).find("a");
  // update text
  $(a).addClass("kn-link kn-link-1 kn-link-page kn-button");
  $(a).html(
    "<span class='icon is-small'><i class='fa fa-list'></i></span><span>Cabinet details</span>"
  );
});

///////////////////////////////////////////////////////////////
///// Prevent user from re-assigning their own assignment /////
// https://github.com/cityofaustin/atd-data-tech/issues/9053 //
///////////////////////////////////////////////////////////////

var technicianField = "field_1754";

var disableChosenSelect = function ($workingField, $workingFieldParent) {
  var $workingFieldClone = $workingField.clone();

  // Remove the working Chosen select
  $workingField.remove();
  // Append a non-working copy of the Chosen select to the field parent div
  // Clone/append breaks the context of the Chosen library on the field, hacky but it works
  $workingFieldParent.append($workingFieldClone);

  // Find the a tag that gives us the hover highlighting and pointer change
  var $aTag = $workingFieldClone.find("a.chzn-single");

  // Override hover in/out CSS so select doesn't look interactive
  $aTag.css("background-color", "#e5e5e5");
  $aTag.hover(
    function () {
      $(this).css("border-color", "#dbdbdb");
      $(this).css("cursor", "default");
    },
    function () {
      $(this).css("border-color", "#dbdbdb");
      $(this).css("cursor", "default");
    }
  );
};

var disableSelectField = function ($fieldToDisable, userId) {
  // Find the ID of the current lead technician (if there is one)
  var leadTechnicianId = $fieldToDisable.val() || null;

  // See if the logged in technician and lead technician ids match
  var isLoggedInUserLeadTechnician = userId === leadTechnicianId;

  // If so, disable the select
  if (isLoggedInUserLeadTechnician) {
    var $leadTechnicianSelectChosenDiv = $(
      "div#connection-picker-chosen-" + technicianField
    );
    var $leadTechnicianParentDiv = $leadTechnicianSelectChosenDiv.parent();

    disableChosenSelect(
      $leadTechnicianSelectChosenDiv,
      $leadTechnicianParentDiv
    );
  }
};

$(document).on("knack-view-render.view_1048", function (event, view, data) {
  // Getting userId before view load sometimes returns undefined so get it here
  var userId = Knack.getUserAttributes().id;
  var $leadTechnicianSelect = $("select#" + view.key + "-" + technicianField);

  disableSelectField($leadTechnicianSelect, userId);
});

$(document).on("knack-view-render.view_3156", function (event, view, data) {
  // Getting userId before view load sometimes returns undefined so get it here
  var userId = Knack.getUserAttributes().id;
  var $leadTechnicianSelect = $("select#" + view.key + "-" + technicianField);

  disableSelectField($leadTechnicianSelect, userId);
});

$(document).on("knack-view-render.view_1146", function (event, view, data) {
  // Getting userId before view load sometimes returns undefined so get it here
  var userId = Knack.getUserAttributes().id;
  var $leadTechnicianSelect = $("select#" + view.key + "-" + technicianField);

  disableSelectField($leadTechnicianSelect, userId);
});

////////////////////////////////////////////////////////////////
// End Prevent user from re-assigning their own assignment /////
////////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////
/// Autopopulate work order ID in the follow-up order form ////
// https://github.com/cityofaustin/atd-data-tech/issues/9052 //
///////////////////////////////////////////////////////////////

$(document).on("knack-view-render.view_1718", function (event, view, data) {
  // Select and clone the original work order ID select field
  var $workOrderIdSelect = $("select#view_1718-field_2075");

  // Update the field placeholder text so it looks like the original work order ID is chosen
  var originalWorkOrderIdText = data.field_1209;
  var originalWorkOrderId = data.id;

  // Chosen.js updates this select after the view loads so we need to watch for that change
  // This event blows away any DOM updates made before it
  $workOrderIdSelect.on("change", function () {
    // Update placeholder option with value of original work order ID
    var $placeholderOption = $(this).find("option");
    $placeholderOption.val(originalWorkOrderId);
    $placeholderOption.text(originalWorkOrderIdText);

    // Disable this listener so we don't get an endless loop when we fire off one last change
    $(this).off();
    // Update this select with the original work order ID as its value
    $(this).val(originalWorkOrderId).change();

    // Update the span that normally prompts the type to search with the human-readable ID
    var $placeholderTextSpan = $("div#view_1718_field_2075_chzn > a > span");
    $placeholderTextSpan.text(originalWorkOrderIdText);
  });
});

//////////////////////////////////////////////////////////////////
/// End Autopopulate work order ID in the follow-up order form ///
//////////////////////////////////////////////////////////////////

////////////////////////////////////////////////////////////////////
/// Autopopulate *scheduled* work order ID in the follow-up form ///
// https://github.com/cityofaustin/atd-data-tech/issues/9052     ///
////////////////////////////////////////////////////////////////////

$(document).on("knack-scene-render.scene_1468", function () {
  // We have to do this in a scene render — not view — because we need data from a sibling view
  setInterval(function () {
    // Select and clone the original work order ID select field
    var $workOrderIdSelect = $("select#view_3653-field_4211");
    // find follow-up work order from details view
    var $originalWorkOrderDetails = $("#view_3650")
      .find(".kn-detail.field_1971")
      .find(".kn-detail-body");
    // find the work order ID text within it
    var followUpWorkOrderIdText = $originalWorkOrderDetails.text();
    // find the span that the text came from (mayb not the most effecient way of doing this...)
    var workOrderIDSpan = $originalWorkOrderDetails
      .find(`span:contains('${followUpWorkOrderIdText}')`)
      .last();
    // extract the Knack record ID from the span's class
    var followUpWorkOrderId = workOrderIDSpan.attr("class");
    // is the correct value already set?
    if ($workOrderIdSelect.val() === followUpWorkOrderId) {
      //  nothing to do
      return;
    }
    // Update placeholder option with value of original work order ID
    // The <select> **must** have an option with a value that matches the ID we're targeting
    var $placeholderOption = $workOrderIdSelect.find("option");
    $placeholderOption.val(followUpWorkOrderId);
    $placeholderOption.text(followUpWorkOrderIdText);
    // Disable this listener so we don't get an endless loop when we fire off a change
    $workOrderIdSelect.off("change");
    // Update this select with the original work order ID as its value
    $workOrderIdSelect.val(followUpWorkOrderId).change();
    // Update the span that normally prompts the type to search with the human-readable ID
    var $placeholderTextSpan = $("div#view_3653_field_4211_chzn > a > span");
    $placeholderTextSpan.text(followUpWorkOrderIdText);
  }, 500);
});

//////////////////////////////////////////////////////////////////
/// End Autopopulate *scheduled* work order ID in the follow-up order form ///
//////////////////////////////////////////////////////////////////

////////////////////////////////////////////////////////////////////////////////
/// Autopopulate *communications* work order ID in the follow-up order form ////
// https://github.com/cityofaustin/atd-data-tech/issues/15708 //////////////////
////////////////////////////////////////////////////////////////////////////////

$(document).on("knack-scene-render.scene_1607", function (event, scene) {
  // Select and clone the original work order ID select field
  var $workOrderIdSelect = $("select#view_4022-field_2075");

  // Get the original work order id text from the value displayed in view_4021
  var $originalWorkOrderDetails = $("#view_4021")
    .find(".kn-detail.field_1209")
    .find(".kn-detail-body");
  var originalWorkOrderIdText = $originalWorkOrderDetails.text();

  // Get the Knack id of the original work order from the scene render data
  var originalWorkOrderId = scene.scene_id;

  // Chosen.js updates this select after the view loads so we need to watch for that change
  // This event blows away any DOM updates made before it
  $workOrderIdSelect.on("change", function () {
    // Update placeholder option with value of original work order ID
    var $placeholderOption = $(this).find("option");
    $placeholderOption.val(originalWorkOrderId);

    // Disable this listener so we don't get an endless loop when we fire off one last change
    $(this).off();
    // Update this select with the original work order ID as its value
    $(this).val(originalWorkOrderId).change();

    // Update the span that normally prompts the type to search with the human-readable ID
    var $placeholderTextSpan = $("div#view_4022_field_2075_chzn > a > span");
    $placeholderTextSpan.text(originalWorkOrderIdText);
  });
});

///////////////////////////////////////////////////////////////////////////////////
/// End Autopopulate *communications* work order ID in the follow-up order form ///
///////////////////////////////////////////////////////////////////////////////////

/*******************************/
/* Generates a Random Password */
/*******************************/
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

// Handler to target a specific login view to load generated password into the password input box
$(document).on("knack-view-render.view_1294", function (event, scene) {
  var pw = generatePassword();
  $('input[name$="password"]').val(pw);
  $('input[name$="password_confirmation"]').val(pw);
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
  // New Project Request Form scene_1591 (Projects Menu)
  'scene_1620',  // Project Locations page
  'scene_1623',  // Submit Request page
  'scene_1624',  // Confirmation page
];

BREADCRUMB_SCENES.forEach(scene => {
  $(document).on(`knack-scene-render.${scene}`, disableBreadcrumbLinks);
});

/***************************************************************/
/*** Disable the ability to Click/Touch outside a Modal Page ***/
/***************************************************************/
$(document).on("knack-scene-render.any", function (event, scene) {
  $(".kn-modal-bg").off("click");
});

/*******************************************/
/*** Lat/Long Coordinate Clipboard Paste ***/
/*******************************************/
// Paste Coordinates from clipboard
async function pasteCoordinates(latitude,longitude) {
    try {
      const latField = document.querySelector(`input[name="${latitude}"]`);
      const lngField = document.querySelector(`input[name="${longitude}"]`);
      const text = await navigator.clipboard.readText();
      const coords = text.split(',').map(parseFloat);
      if(coords.length == 2 && coords) {
        lngField.value = Math.min(...coords);
        latField.value = Math.max(...coords);
      }
      // Run if address coordinate field exists
      pasteCoordinates("latitude","longitude");
    } catch (err) {
        console.error(`Clipboard read failed:`, err);
    }
}

$(document).on('knack-view-render.view_4966', function () {
  const lat = document.querySelector('input[name="field_5331"]');
  const long = document.querySelector('input[name="field_5330"]');
  lat.addEventListener('paste',     () => {pasteCoordinates("field_5331","field_5330")});
  long.addEventListener('paste',     () => {pasteCoordinates("field_5331","field_5330")});
});

/****************************************/
/******* Refresh View on Submit  ********/
/****************************************/
// A function to refresh a specified view
function refreshView(viewKey) {
  Knack.views[viewKey].model.fetch();
  setTimeout(() => {
    Knack.views[viewKey].render();
    Knack.views[viewKey].postRender();
  }, 2000);
}

// When request complete form is submitted, refresh Traffic Count Details view
$(document).on('knack-form-submit.view_5026', function (event, view, data) {
  refreshView('view_2359');
});

/***************************************/
/***** Add multiple attachments ********/
/***************************************/
// Initialize Dropzone settings
function initializeDropzone(field,maxFilesLoaded,view) {
  let upurl = `${Knack.api_url}/v1/applications/${KNACK_APP_ID}/assets/file/upload`;
  let scene = Knack.router.current_scene_key;
  let $form = $(`#${view} form`);
  let $formConfirmation = $(`#${view} .kn-form-confirmation`);
  let $formSubmitBtn = $(`#${view} .kn-submit button[type=submit]`);
  let files = [];
  let knackHeaders = {
    'X-Knack-Application-ID': KNACK_APP_ID,
    'Authorization': Knack.getUserToken(),
    'X-Knack-REST-API-Key': 'knack'
  }
  $formSubmitBtn.prop('disabled', true); // Default disable submit form

  // Function to run tasks asynchronously but set a limit for it in the array. 
  // Since Knack has a limit on create/update records at the same time at 10.
  function asyncPool(poolLimit, array, iteratorFn) {
    let i = 0;
    const ret = [];
    const executing = [];
    const enqueue = function() {
      if (i === array.length) {
        return Promise.resolve();
      }
      const item = array[i++];
      const p = Promise.resolve().then(() => iteratorFn(item, array));
      ret.push(p);

      let r = Promise.resolve();

      if (poolLimit <= array.length) {
        const e = p.then(() => executing.splice(executing.indexOf(e), 1));
        executing.push(e);
        if (executing.length >= poolLimit) {
          r = Promise.race(executing);
        }
      }
      return r.then(() => enqueue());
    };
    return enqueue().then(() => Promise.all(ret));
  }

  // Shows a message when there is an error with the attachment upload
  function showMessage(err, message) {
    $formConfirmation.show();
    var clazz = err === true ? "is-error" : "success";
    $formConfirmation.append(`<div class="kn-message ${clazz}"><p>${message}</p></div>`);
    if (err === true) {
      $formConfirmation.find('.kn-form-reload').hide();
      $('.kn-message.success').hide();
    } else {
      $formConfirmation.find('.kn-form-reload').show();
    }
  }


  // See Configuration options - https://docs.dropzone.dev/configuration/basics/configuration-options
  let dz = new Dropzone(`button#dropzone-${field}`, 
    { 
      url: upurl, 
      headers: knackHeaders, 
      paramName: 'files', 
      addRemoveLinks: true,
      maxFiles: maxFilesLoaded,
      dictDefaultMessage: `Drop files here or upload. Maximum ${maxFilesLoaded} files.
      <br><br><i class="fa fa-cloud-upload fa-3x"></i>`,
      timeout: null
    }
  );

  dz.on("removedfile", function(file) { 
    files = files.filter(f => f !== file);
  });

  dz.on("maxfilesexceeded", function(file) { 
    this.removeFile(file);
    files = files.filter(f => f !== file);
    showMessage(true,`Unable to add ${file.name} due to maximum files exceeded.`)
  });

  dz.on("success", function(file, responseText, e) {
    file['responseText'] = responseText;
    files.push(file);
  });

  dz.on("queuecomplete", function(file) { 
    $formSubmitBtn.prop('disabled', false);
  });

  // Handle form submission
  $formSubmitBtn.on('click', function(event) {
    event.preventDefault();

    // Show progress and prevent an impatient click
    Knack.showSpinner();
    $formSubmitBtn.addClass("is-loading");
    $formSubmitBtn.prop('disabled', true); 

    // Grab all other data items from the form into a simple key-value object
    let formData = $form.serializeArray().reduce(function (output, value) {
        let field = value.name.split('-').pop(); // Not sure why but multichoice does `view_id-field_id`
        output[field] = value.value
        return output
    }, {});

    let targetUrl = `${Knack.api_url}/v1/pages/${scene}/views/${view}/records`

    const upload = file => new Promise((res, rej) => {
      // Add the one file we are submitting to the existing form data
      formDataClone = { ...formData };
      formDataClone[field] = file.responseText.id;

      let jqXHR = $.ajax({
        type: 'POST',
        url: targetUrl,
        headers: knackHeaders,
        data: formDataClone,
        enctype: 'multipart/form-data'
        }); 

      // Mark uploaded file with record created
      jqXHR.done(() => {
        file['knackRecordCreated'] = true;
        res();
      });

      jqXHR.fail((xhr, textStatus, errorThrown) => {
        console.log(textStatus, "jqxhr failed")
        let json = JSON.parse(xhr.responseText);
        let errMsg = "Unknown Error";
        if (json && json.errors) {
          errMsg = json.errors.reduce((acc, cur) => acc + `<p>${cur.message}</p>`, "");
        }
        console.log(errMsg)
        rej(errMsg);
      });
    });

    $formConfirmation.find('.kn-message').remove();
    $form.find('.kn-message').remove();
    $formConfirmation.hide();
    asyncPool(2, files, upload)
      .then(() => { 
        console.log("success");
        $form.hide();
        history.back(); // Return to parent page
      })
      .catch((errors) => { 
        log("errors"); 
        console.log(errors);
        $formSubmitBtn.removeClass("is-loading");
        Knack.hideSpinner();
        showMessage(true, errors);
        //$formSubmitBtn.prop('disabled', false); // Should this be enabled?
      });
  }); 
}

$(document).on(`knack-view-render.form`, function (event,view,data) {
  let fieldIds = ['field_4212'];  // The attachment fields to apply dropzone library
  let viewIds = ['view_5067'];    // The form view to apply dropzone library
  let maxFilesLoaded = 20;        // Maximum amount of files uploaded in dropzone
  let currentViewId = view.key;
  // Go through a list of field Ids
  fieldIds.forEach((fieldId) => {
    // If this field exists on this form and is in the list of view Ids
    if ($(`[name="${fieldId}"]`).length && viewIds.includes(currentViewId)) {
      LazyLoad.css('https://cdnjs.cloudflare.com/ajax/libs/dropzone/5.7.2/dropzone.min.css', function () {});
      LazyLoad.js(['https://cdnjs.cloudflare.com/ajax/libs/dropzone/5.7.2/min/dropzone.min.js'], function () {
        Dropzone.autoDiscover = false;
        initializeDropzone(fieldId,maxFilesLoaded,currentViewId);
      });
      let $fileInputBtn=$(`#kn-input-${fieldId} input[type=file]`);
      $fileInputBtn.prop("multiple", true);
      $fileInputBtn.after(`<button id="dropzone-${fieldId}" class="dropzone dropzone-knack" type="button" />`);
      $fileInputBtn.hide(); // Hide Knack's classic attach file
    }
  });
});

