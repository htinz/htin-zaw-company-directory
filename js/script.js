$(document).ready(function () {
  getAllPersonnels();
  getAllDepartments();
  getAllLocations();
});

// ---------------------------------- Preloader --------------------------------
function showContent() {
  $("#preloader").fadeOut("slow");
  $(".table").fadeIn("slow");
}

// ----------------------------------- Refresh Button -----------------------
$("#refreshBtn").click(function () {
  // Clear the search bar value
  $("#searchInp").val("");
  // Check if filter results are displayed and remove them
  $(".tab-pane.show.active table tbody tr").remove();
  if ($("#personnelBtn").hasClass("active")) {
    getAllPersonnels();
  } else if ($("#departmentsBtn").hasClass("active")) {
    getAllDepartments();
  } else {
    getAllLocations();
  }
});

$(".nav-link").click(function () {
  // Clear the search bar value
  $("#searchInp").val("");
  // Check if filter results are displayed and remove them
  $(".tab-pane.show.active table tbody tr").remove();
  if ($("#personnelBtn").hasClass("active")) {
    getAllPersonnels();
  } else if ($("#departmentsBtn").hasClass("active")) {
    getAllDepartments();
  } else {
    getAllLocations();
  }
});

// ----------------------------------- Get All --------------------------------
function getAllPersonnels() {
  $("#personnelTableBody").val("");
  $.ajax({
    url: "companydirectory/libs/php/getAll.php",
    type: "GET",
    dataType: "json",
    success: function (result) {
      var personnelTable = $("#personnelTableBody");
      if (Array.isArray(result.data)) {
        result.data.sort((a, b) => a.lastName.localeCompare(b.lastName));
        var rowsHtml = ""; // Variable to hold HTML for all rows
        result.data.forEach(function (person) {
          if (
            !$(`#personnelTableBody td:contains("${person.firstName}")`).length
          ) {
            var fullName = person.lastName + ", " + person.firstName;
            var personRow = `<tr>
              <td>${fullName}</td>
              <td>${person.department}</td>
              <td>${person.location}</td>
              <td>${person.email}</td>
              <td class="text-end text-nowrap">
                <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#editPersonnelModal" data-id="${person.id}">
                  <i class="fa-solid fa-pencil fa-fw"></i>
                </button>
                <button type="button" class="btn btn-primary btn-sm deletePersonnelBtn" data-id="${person.id}">
                  <i class="fa-solid fa-trash fa-fw"></i>
                </button>
              </td>
            </tr>`;
            rowsHtml += personRow; // Append each row HTML to the variable
          }
        });
        personnelTable.html(rowsHtml); // Append all rows HTML to the table
        showContent();
      }
    },
    error: function (jqXHR, textStatus, errorThrown) {
      console.error("Error searching:", errorThrown);
    },
  });
}

function getAllDepartments() {
  $.ajax({
    url: "companydirectory/libs/php/getAllDepartments.php",
    type: "GET",
    dataType: "json",
    success: function (result) {
      var departmentTable = $("#departmentTableBody");
      if (Array.isArray(result.data)) {
        result.data.sort((a, b) =>
          a.department_name.localeCompare(b.department_name)
        );
        var rowsHtml = ""; // Variable to hold HTML for all rows
        result.data.forEach(function (department) {
          if (
            !$(
              `#departmentTableBody td:contains("${department.department_name}")`
            ).length
          ) {
            var departmentRow = `<tr>
              <td>${department.department_name}</td>
              <td>${department.location_name}</td>
              <td class="text-end text-nowrap">
                <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#editDepartmentModal" data-id="${department.id}">
                  <i class="fa-solid fa-pencil fa-fw"></i>
                </button>
                <button type="button" class="btn btn-primary btn-sm deleteDepartmentBtn" data-id="${department.id}">
                  <i class="fa-solid fa-trash fa-fw"></i>
                </button>
              </td>          
            </tr>`;
            rowsHtml += departmentRow; // Append each row HTML to the variable
          }
        });
        departmentTable.html(rowsHtml); // Append all rows HTML to the table
        showContent();
      }
    },
    error: function (jqXHR, textStatus, errorThrown) {
      console.error("Error searching:", errorThrown);
    },
  });
}

function getAllLocations() {
  $("#locationTableBody").val("");
  $.ajax({
    url: "companydirectory/libs/php/getAllLocations.php",
    type: "GET",
    dataType: "json",
    success: function (result) {
      var locationTable = $("#locationTableBody");
      if (Array.isArray(result.data)) {
        result.data.sort((a, b) => a.name.localeCompare(b.name));
        var rowsHtml = ""; // Variable to hold HTML for all rows
        result.data.forEach(function (location) {
          if (!$(`#locationTableBody td:contains("${location.name}")`).length) {
            var locationRow = `<tr>
              <td>${location.name}</td>
              <td class="text-end text-nowrap">
                <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#editLocationModal" data-id="${location.id}">
                  <i class="fa-solid fa-pencil fa-fw"></i>
                </button>
                <button type="button" class="btn btn-primary btn-sm deleteLocationBtn" data-id="${location.id}">
                  <i class="fa-solid fa-trash fa-fw"></i>
                </button>
              </td>
            </tr>`;
            rowsHtml += locationRow; // Append each row HTML to the variable
          }
        });
        locationTable.html(rowsHtml); // Append all rows HTML to the table
        showContent();
      }
    },
    error: function (jqXHR, textStatus, errorThrown) {
      console.error("Error searching:", errorThrown);
    },
  });
}

// ---------------------------------- Search -----------------------------------
$("#searchInp").on("keyup", function () {
  var searchText = $(this).val().toLowerCase();
  $(".tab-pane.show.active table tbody tr").filter(function () {
    $(this).toggle($(this).text().toLowerCase().indexOf(searchText) > -1);
  });
});

// ----------------------------------- Add datas --------------------------------
$("#addBtn").click(function () {
  if ($("#personnelBtn").hasClass("active")) {
    $("#addPersonnelModal").modal("show");
  } else {
    if ($("#departmentsBtn").hasClass("active")) {
      $("#addDepartmentModal").modal("show");
    } else {
      $("#addLocationModal").modal("show");
    }
  }
});

// ---------- Add Personnel data --------
$("#addPersonnelForm").submit(function (e) {
  e.preventDefault();
  // Get form input values
  var firstName = $("#addFirstName").val().trim();
  var lastName = $("#addLastName").val().trim();
  var email = $("#addEmail").val().trim();
  var dept;
  var loct;
  var departmentID = $("#addDepartmentSelect").val().trim();
  // Check for empty fields
  var missingFields = [];
  if (firstName === "") {
    $("#addFirstName")
      .addClass("is-invalid")
      .attr("placeholder", "Please enter your first name.");
    missingFields.push("First Name");
  }
  if (lastName === "") {
    $("#addLastName")
      .addClass("is-invalid")
      .attr("placeholder", "Please enter your last name.");
    missingFields.push("Last Name");
  }
  if (email === "") {
    $("#addEmail")
      .addClass("is-invalid")
      .attr("placeholder", "Please enter a valid email address.");
    missingFields.push("Email");
  }
  // If any field is missing, show a consolidated error message
  if (missingFields.length > 0) {
    return;
  }
  // AJAX request to insert personnel
  $.ajax({
    url: "companydirectory/libs/php/insertPersonnel.php",
    method: "GET",
    data: {
      firstName: firstName,
      lastName: lastName,
      email: email,
      departmentID: departmentID,
    },
    dataType: "json",
    success: function (response) {
      if (response.status.code == 200) {
        //  Get record details
        $.ajax({
          url: "companydirectory/libs/php/getDepartmentByID.php",
          type: "POST",
          dataType: "json",
          data: { id: departmentID },
          success: function (result) {
            dept = result.data[0].department_name;
            loct = result.data[0].location_name;
            //  Append new row to the table
            var newRowHtml = `
        <tr>
          <td>${lastName}, ${firstName}</td>
          <td>${dept}</td>
          <td>${loct}</td>
          <td>${email}</td>
          <td class="text-end text-nowrap">
            <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#editPersonnelModal" data-id="${response.id}">
              <i class="fa-solid fa-pencil fa-fw"></i>
            </button>
            <button type="button" class="btn btn-primary btn-sm deletePersonnelBtn" data-id="${response.id}">
              <i class="fa-solid fa-trash fa-fw"></i>
            </button>
          </td>
        </tr>`;
            $("#personnelTableBody").append(newRowHtml);
            $("#addPersonnelModal").modal("hide");
            $("#addFirstName").val("");
            $("#addLastName").val("");
            $("#addEmail").val("");
            $("#addDepartmentSelect").val("");
          },
          error: function (jqXHR, textStatus, errorThrown) {
            console.error(errorThrown);
          },
        });
        // Trigger toast notification
        $(".toast").toast("show");
        // Hide toast after 2 seconds
        setTimeout(function () {
          $(".toast").toast("hide");
        }, 2000);
      } else {
        alert(
          "An error occurred while adding the personnel. Please try again."
        );
      }
    },
    error: function (xhr, status, error) {
      console.error(xhr.responseText);
      alert("An error occurred while adding the personnel. Please try again.");
    },
  });
});

// ---------- Add Department data --------
$("#addDepartmentForm").submit(function (e) {
  e.preventDefault();
  // Get form input values
  var departmentName = $("#departmentName").val().trim();
  var loct;
  var locationID = $("#departmentLocationName").val().trim();
  // Check for missing fields
  var missingFields = [];
  if (departmentName === "") {
    $("#departmentName")
      .addClass("is-invalid")
      .attr("placeholder", "Please enter department name.");
    missingFields.push("Department Name");
  }
  // If any field is missing, show a consolidated error message
  if (missingFields.length > 0) {
    return;
  }
  // AJAX request to insert department
  $.ajax({
    url: "companydirectory/libs/php/insertDepartment.php",
    method: "GET",
    data: {
      departmentName: departmentName,
      locationID: locationID,
    },
    dataType: "json",
    success: function (response) {
      console.log(response);
      if (response.status.code == 200) {
        $.ajax({
          url: "companydirectory/libs/php/getLocationByID.php",
          type: "POST",
          dataType: "json",
          data: { id: locationID },
          success: function (result) {
            console.log(result);
            console.log(result.data[0].name);
            loct = result.data[0].name;
            // Append new row to the table
            var newRowHtml = `
        <tr>
          <td>${departmentName}</td>
          <td>${loct}</td>
          <td class="text-end text-nowrap">
            <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#editDepartmentModal" data-id="${response.id}">
              <i class="fa-solid fa-pencil fa-fw"></i>
            </button>
            <button type="button" class="btn btn-primary btn-sm deleteDepartmentBtn" data-id="${response.id}">
              <i class="fa-solid fa-trash fa-fw"></i>
            </button>
          </td>
        </tr>`;
            $("#departmentTableBody").append(newRowHtml);
            $("#addDepartmentModal").modal("hide");
            $("#departmentName").val("");
            $("#departmentLocationName").val("");
            $(".toast").toast("show");
          },
          error: function (jqXHR, textStatus, errorThrown) {
            // Handle error response
            console.error(errorThrown);
          },
        });
        setTimeout(function () {
          $(".toast").toast("hide");
        }, 2000);
      } else {
        alert(
          "An error occurred while adding the department. Please try again."
        );
      }
    },
    error: function (xhr, status, error) {
      console.error(xhr.responseText);
      alert("An error occurred while adding the department. Please try again.");
    },
  });
});

// ---------- Add Location data --------
$("#addLocationForm").submit(function (e) {
  e.preventDefault();
  // Get form input values
  var locationName = $("#locationName").val().trim();
  // Check for missing fields
  var missingFields = [];
  if (locationName === "") {
    $("#locationName")
      .addClass("is-invalid")
      .attr("placeholder", "Please enter location.");
    missingFields.push("Location Name");
  }
  // If any field is missing, show a consolidated error message
  if (missingFields.length > 0) {
    return;
  }
  // AJAX request to insert location
  $.ajax({
    url: "companydirectory/libs/php/insertLocation.php",
    method: "GET",
    data: { name: locationName },
    dataType: "json",
    success: function (response) {
      if (response.status.code == 200) {
        // Append new row to the table
        var newRowHtml = `
          <tr>
            <td>${locationName}</td>
            <td class="text-end text-nowrap">
              <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#editLocationModal" data-id="${response.id}">
                <i class="fa-solid fa-pencil fa-fw"></i>
              </button>
              <button type="button" class="btn btn-primary btn-sm deleteLocationBtn" data-id="${response.id}">
                <i class="fa-solid fa-trash fa-fw"></i>
              </button>
            </td>
          </tr>`;

        $("#locationTableBody").append(newRowHtml);
        $("#addLocationModal").modal("hide");
        $("#locationName").val("");
        $(".toast").toast("show");
        setTimeout(function () {
          $(".toast").toast("hide");
        }, 2000);
      } else {
        alert("An error occurred while adding the location. Please try again.");
      }
    },
    error: function (xhr, status, error) {
      console.error(xhr.responseText);
      alert("An error occurred while adding the location. Please try again.");
    },
  });
});

// ----------------------------------- Add Dropdown --------------------------------
// Bind show.bs.modal event to personnel and department modals
$("#addPersonnelModal, #addDepartmentModal").on("show.bs.modal", function () {
  // Store the current values of the selects
  var selectedDepartmentId = $("#addDepartmentSelect").val();
  var selectedLocationId = $("#departmentLocationName").val();
  // Populate the selects
  if ($(this).attr("id") === "addPersonnelModal") {
    populateAddDepartmentsModal();
  } else if ($(this).attr("id") === "addDepartmentModal") {
    populateAddLocationsModal();
  }
});

// Function to fetch departments and populate the department select dropdown in the filter modal
function populateAddDepartmentsModal(selectedDepartmentId) {
  // Store current value of the select
  var currentValue = $("#addDepartmentSelect").val();
  $("#addDepartmentSelect").html("");
  $.ajax({
    url: "companydirectory/libs/php/getAllDepartments.php",
    method: "GET",
    success: function (response) {
      if (response && response.data && Array.isArray(response.data)) {
        response.data.forEach(function (department) {
          var option = $("<option>", {
            value: department.id,
            text: department.department_name,
          });
          if (department.id == selectedDepartmentId) {
            option.prop("selected", true);
          }
          $("#addDepartmentSelect").append(option);
        });
        // Set back to the original value
        $("#addDepartmentSelect").val(currentValue);
        $("#addPersonnelModal").modal("hide");
      } else {
        console.error("Invalid response format for departments");
      }
    },
    error: function (xhr, status, error) {
      console.error(error);
    },
  });
}

// Function to fetch locations and populate the location select dropdown in the filter modal
function populateAddLocationsModal(selectedLocationId) {
  var currentValue = $("#departmentLocationName").val();
  $("#departmentLocationName").html("");
  $.ajax({
    url: "companydirectory/libs/php/getAllLocations.php",
    method: "GET",
    success: function (response) {
      if (response && response.data && Array.isArray(response.data)) {
        response.data.forEach(function (location) {
          var option = $("<option>", {
            value: location.id,
            text: location.name,
          });
          if (location.id == selectedLocationId) {
            option.prop("selected", true);
          }
          $("#departmentLocationName").append(option);
        });
        // Set back to the original value
        $("#departmentLocationName").val(currentValue);
        $("#addDepartmentModal").modal("hide");
      } else {
        console.error("Invalid response format for locations");
      }
    },
    error: function (xhr, status, error) {
      console.error(error);
    },
  });
}

$("#addBtn").click(function () {
  if ($("#personnelBtn").hasClass("active")) {
    return null;
  } else if ($("#departmentsBtn").hasClass("active")) {
    return null;
  } else {
    return;
  }
});

// ----------------------------------- Delete Buttons  --------------------------------
// Store current values of selects before modal is shown
$(
  "#personnelConfirmationModal, #departmentConfirmationModal, #locationConfirmationModal"
).on("show.bs.modal", function (e) {
  var selects = $(this).find("select");
  selects.each(function () {
    $(this).data("prevValue", $(this).val());
  });
});

// Rebuild and set selects back to previous values after modal is shown
$(
  "#personnelConfirmationModal, #departmentConfirmationModal, #locationConfirmationModal"
).on("shown.bs.modal", function (e) {
  var selects = $(this).find("select");
  selects.each(function () {
    var prevValue = $(this).data("prevValue");
    $(this).val(prevValue);
  });
});

$(document).on("click", ".deletePersonnelBtn", function () {
  var row = $(this).closest("tr");
  var personnelId = $(this).attr("data-id");
  // Fetch original personnel details
  $.ajax({
    url: "companydirectory/libs/php/getPersonnelByID.php",
    method: "GET",
    data: { id: personnelId },
    dataType: "json",
    success: function (response) {
      console.log(response);
      if (response.status.code == 200) {
        var fullName = response.data.personnel[0].lastName;
        // Show confirmation modal with original personnel details
        $("#personnelConfirmationModal .modal-body").html(
          "Are you sure that you want to remove the entry for " + fullName + "?"
        );
        $("#personnelConfirmationModal").modal("show");
        // Handle confirmation button click
        $("#personnelConfirmDeleteBtn")
          .off("click")
          .on("click", function () {
            // Proceed with deletion
            $.ajax({
              url: "companydirectory/libs/php/deletePersonnelByID.php",
              method: "GET",
              data: { id: personnelId },
              dataType: "json",
              success: function (response) {
                if (response.status.code == 200) {
                  // Remove the row from the table
                  row.remove();
                } else {
                  alert("Failed to delete personnel. Please try again.");
                }
              },
              error: function (xhr, status, error) {
                console.error(xhr.responseText);
                alert(
                  "An error occurred while deleting the personnel. Please try again."
                );
              },
              complete: function () {
                // Close the confirmation modal after deletion
                $("#personnelConfirmationModal").modal("hide");
              },
            });
          });
      } else {
        alert("Failed to fetch personnel details. Please try again.");
      }
    },
    error: function (xhr, status, error) {
      console.error(xhr.responseText);
      alert(
        "An error occurred while fetching personnel details. Please try again."
      );
    },
  });
});

$(document).on("click", ".deleteDepartmentBtn", function () {
  var row = $(this).closest("tr");
  var departmentId = $(this).attr("data-id");
  // Fetch original department name
  $.ajax({
    url: "companydirectory/libs/php/getDepartmentByID.php",
    method: "GET",
    data: { id: departmentId },
    dataType: "json",
    success: function (response) {
      if (response.status.code == 200) {
        var departmentName = response.data[0].department_name;
        // Show confirmation modal with original department name
        $("#departmentConfirmationModal .modal-body").html(
          "Are you sure that you want to remove the entry for " +
            departmentName +
            "?"
        );
        $("#departmentConfirmationModal").modal("show");
        // Handle confirmation button click
        $("#departmentConfirmDeleteBtn")
          .off("click")
          .on("click", function () {
            // Proceed with deletion
            $.ajax({
              url: "companydirectory/libs/php/deleteDepartmentByID.php",
              method: "GET",
              data: { id: departmentId },
              dataType: "json",
              success: function (response) {
                if (response.status.code == 200) {
                  // Remove the row from the table
                  row.remove();
                } else if (response.status.code == 400) {
                  // Dependencies exist, show the error message modal
                  $("#departmentErrorMessageModal").modal("show");
                  $("#departmentErrorMessage").text(
                    response.status.description
                  );
                } else {
                  alert(
                    "Failed to check department dependencies. Please try again."
                  );
                }
              },
              error: function (xhr, status, error) {
                console.error(xhr.responseText);
                alert(
                  "An error occurred while deleting the department. Please try again."
                );
              },
              complete: function () {
                // Close the confirmation modal after deletion
                $("#departmentConfirmationModal").modal("hide");
              },
            });
          });
      } else {
        alert("Failed to fetch department details. Please try again.");
      }
    },
    error: function (xhr, status, error) {
      console.error(xhr.responseText);
      alert(
        "An error occurred while fetching department details. Please try again."
      );
    },
  });
});

$(document).on("click", ".deleteLocationBtn", function () {
  var row = $(this).closest("tr");
  var locationId = $(this).attr("data-id");
  // Fetch original location name
  $.ajax({
    url: "companydirectory/libs/php/getLocationByID.php",
    method: "GET",
    data: { id: locationId },
    dataType: "json",
    success: function (response) {
      if (response.status.code == 200) {
        var locationName = response.data[0].name;
        console.log(locationName);
        // Show confirmation modal with original location name
        $("#locationConfirmationModal .modal-body").html(
          "Are you sure that you want to remove the entry for " +
            locationName +
            "?"
        );
        $("#locationConfirmationModal").modal("show");
        // Handle confirmation button click
        $("#locationConfirmDeleteBtn")
          .off("click")
          .on("click", function () {
            // Proceed with deletion
            $.ajax({
              url: "companydirectory/libs/php/deleteLocationByID.php",
              method: "GET",
              data: { id: locationId },
              dataType: "json",
              success: function (response) {
                if (response.status.code == 200) {
                  // Remove the row from the table
                  row.remove();
                  // Perform any other necessary actions
                } else if (response.status.code == 400) {
                  // Dependencies exist, show the error message modal
                  $("#locationErrorMessageModal").modal("show");
                  $("#locationErrorMessage").text(response.status.description);
                } else {
                  alert(
                    "Failed to check location dependencies. Please try again."
                  );
                }
              },
              error: function (xhr, status, error) {
                console.error(xhr.responseText);
                alert(
                  "An error occurred while deleting the location. Please try again."
                );
              },
              complete: function () {
                // Close the confirmation modal after deletion
                $("#locationConfirmationModal").modal("hide");
              },
            });
          });
      } else {
        alert("Failed to fetch location details. Please try again.");
      }
    },
    error: function (xhr, status, error) {
      console.error(xhr.responseText);
      alert(
        "An error occurred while fetching location details. Please try again."
      );
    },
  });
});

// ================================= Filter buttons Dropdown===========================
// Event listener for filter modal show event
$("#filterModal").on("show.bs.modal", function (e) {
  // Store current values of selects
  var selectedDepartment = $("#departmentSelect").val();
  var selectedLocation = $("#locationSelect").val();
  // Rebuild the options in the selects
  populateFilterDepartmentsModal(selectedDepartment);
  populateFilterLocationsModal(selectedLocation);
  // Set selects back to their previous values after rebuilding
  $("#departmentSelect").val(selectedDepartment);
  $("#locationSelect").val(selectedLocation);
});

// Attach change event listener for department select
$("#departmentSelect").change(function () {
  resetOtherDropdown("department");
  applyFilters();
});

// Attach change event listener for location select
$("#locationSelect").change(function () {
  resetOtherDropdown("location");
  applyFilters();
});

// Function to fetch departments and populate the department select dropdown in the filter modal
function populateFilterDepartmentsModal(selectedDepartmentId) {
  var currentValue = $("#departmentSelect").val();
  $("#departmentSelect").html("");
  $("#departmentSelect").append('<option value="" selected>All</option>');
  $.ajax({
    url: "companydirectory/libs/php/getAllDepartments.php",
    method: "GET",
    success: function (response) {
      if (response && response.data && Array.isArray(response.data)) {
        // Sort the data alphabetically by department name
        // response.data.sort((a, b) => a.department_name.localeCompare(b.department_name));
        response.data.forEach(function (department) {
          var option = $("<option>", {
            value: department.id,
            text: department.department_name,
          });
          if (department.id == selectedDepartmentId) {
            option.prop("selected", true);
          }
          $("#departmentSelect").append(option);
        });
        $("#departmentSelect").val(currentValue);
        $("#filterModal").modal("hide");
      } else {
        console.error("Invalid response format for departments");
      }
    },
    error: function (xhr, status, error) {
      console.error(error);
    },
  });
}

// Function to fetch locations and populate the location select dropdown in the filter modal
function populateFilterLocationsModal(selectedLocationId) {
  var currentValue = $("#locationSelect").val();
  $("#locationSelect").html("");
  $("#locationSelect").append('<option value="" selected>All</option>');
  $.ajax({
    url: "companydirectory/libs/php/getAllLocations.php",
    method: "GET",
    success: function (response) {
      if (response && response.data && Array.isArray(response.data)) {
        // Sort the data alphabetically by location name
        //  response.data.sort((a, b) => a.name.localeCompare(b.name));
        response.data.forEach(function (location) {
          var option = $("<option>", {
            value: location.id,
            text: location.name,
          });
          if (location.id == selectedLocationId) {
            option.prop("selected", true);
          }
          $("#locationSelect").append(option);
        });
        $("#locationSelect").val(currentValue);
        $("#filterModal").modal("hide");
      } else {
        console.error("Invalid response format for locations");
      }
    },
    error: function (xhr, status, error) {
      console.error(error);
    },
  });
}

// Function to reset the other dropdown when one is selected
function resetOtherDropdown(selectedDropdown) {
  if (selectedDropdown === "department") {
    $("#locationSelect").val(""); // Reset location dropdown
  } else if (selectedDropdown === "location") {
    $("#departmentSelect").val(""); // Reset department dropdown
  }
}

function applyFilters() {
  if ($("#personnelBtn").hasClass("active")) {
    var selectedDepartment = $("#departmentSelect").val();
    var selectedLocation = $("#locationSelect").val();
    $.ajax({
      url: "companydirectory/libs/php/filterPersonnel.php",
      method: "POST",
      data: {
        department: selectedDepartment,
        location: selectedLocation,
      },
      success: function (response) {
        // Clear the previous content of the table body
        $("#personnelTableBody").empty();
        if (response.length === 0) {
          // If no data found, display the filter error message modal
          $("#filterMessageModal").modal("show");
          // Add event listener to the "OK" button to reload all data
          $("#filterMessageModal").on("hidden.bs.modal", function () {
            getAllPersonnels();
            getAllDepartments();
            getAllLocations();
          });
        } else {
          // Accumulate HTML for all rows
          var html = "";
          response.forEach(function (person) {
            // Concatenate first name and last name
            var fullName = person.lastName + ", " + person.firstName;
            html +=
              "<tr>" +
              "<td>" +
              fullName +
              "</td>" +
              "<td>" +
              person.jobTitle +
              "</td>" +
              "<td>" +
              person.department +
              "</td>" +
              "<td>" +
              person.location +
              "</td>" +
              "<td>" +
              person.email +
              "</td>" +
              "<td class='text-end text-nowrap'>" +
              "<button type='button' class='btn btn-primary btn-sm' data-bs-toggle='modal' data-bs-target='#editPersonnelModal' data-id='" +
              person.id +
              "'>" +
              "<i class='fa-solid fa-pencil fa-fw'></i>" +
              "</button>" +
              " " +
              "<button type='button' class='btn btn-primary btn-sm deletePersonnelBtn' data-id='" +
              person.id +
              "'>" +
              "<i class='fa-solid fa-trash fa-fw'></i>" +
              "</button>" +
              "</td>" +
              "</tr>";
          });
          // Append all rows HTML to the table once
          $("#personnelTableBody").append(html);
        }
      },
      error: function (xhr, status, error) {
        console.error(error);
      },
    });
  }
}

// Event listener for filter button
$("#filterBtn").click(function () {
  if ($("#personnelBtn").hasClass("active")) {
    $("#filterModal").modal("show");
    return null;
  } else {
    return;
  }
});

// Event listener for Department and Location table buttons
$("#departmentsBtn, #locationsBtn").click(function () {
  $("#filterBtn").prop("disabled", true); // Disable the filter button
});

// Event listener for Personnel table button
$("#personnelBtn").click(function () {
  $("#filterBtn").prop("disabled", false); // Enable the filter button
});

// ------------------------------- Edit Form ---------------------------------------
$("#editPersonnelModal").on("show.bs.modal", function (e) {
  $.ajax({
    url: "companydirectory/libs/php/getPersonnelByID.php",
    type: "POST",
    dataType: "json",
    data: {
      id: $(e.relatedTarget).attr("data-id"),
    },
    success: function (result) {
      console.log(result);
      var resultCode = result.status.code;
      if (resultCode == 200) {
        // Update the hidden input with the employee id so that
        // it can be referenced when the form is submitted
        $("#editPersonnelEmployeeID").val(result.data.personnel[0].id);
        $("#editPersonnelFirstName").val(result.data.personnel[0].firstName);
        $("#editPersonnelLastName").val(result.data.personnel[0].lastName);
        $("#editPersonnelJobTitle").val(result.data.personnel[0].jobTitle);
        $("#editPersonnelEmailAddress").val(result.data.personnel[0].email);
        $("#editPersonnelDepartment").empty();
        $.each(result.data.department, function () {
          $("#editPersonnelDepartment").append(
            $("<option>", {
              value: this.id,
              text: this.name,
            })
          );
        });
        $("#editPersonnelDepartment").val(
          result.data.personnel[0].departmentID
        );
      } else {
        $("#editPersonnelModal .modal-title").replaceWith(
          "Error retrieving data"
        );
      }
    },
    error: function (jqXHR, textStatus, errorThrown) {
      $("#editPersonnelModal .modal-title").replaceWith(
        "Error retrieving data"
      );
    },
  });
});

// Edit Personnel - Changing Data
$("#editPersonnelForm").on("submit", function (e) {
  e.preventDefault();
  // Retrieve form data
  var id = $("#editPersonnelEmployeeID").val();
  var firstName = $("#editPersonnelFirstName").val();
  var lastName = $("#editPersonnelLastName").val();
  var jobTitle = $("#editPersonnelJobTitle").val();
  var email = $("#editPersonnelEmailAddress").val();
  var departmentId = $("#editPersonnelDepartment").val();

  if (firstName.trim() === "") {
    // If the first name is empty, display an error message to the user
    $("#editPersonnelFirstName").addClass("is-invalid");
    $("#editPersonnelFirstNameFeedback").text("First name is required.");
    return; // Prevent further processing
  } else {
    // Clear any previous error messages and styling
    $("#editPersonnelFirstName").removeClass("is-invalid");
    $("#editPersonnelFirstNameFeedback").text("");
  }
  if (lastName.trim() === "") {
    $("#editPersonnelLastName").addClass("is-invalid");
    $("#editPersonnelLastNameFeedback").text("Last name is required.");
    return;
  } else {
    $("#editPersonnelLastName").removeClass("is-invalid");
    $("#editPersonnelLastNameFeedback").text("");
  }
  if (jobTitle.trim() === "") {
    $("#editPersonnelJobTitle").addClass("is-invalid");
    $("#editPersonnelJobTitleFeedback").text("Job title is required.");
    return;
  } else {
    $("#editPersonnelJobTitle").removeClass("is-invalid");
    $("#editPersonnelJobTitleFeedback").text("");
  }
  if (email.trim() === "") {
    $("#editPersonnelEmailAddress").addClass("is-invalid");
    $("#editPersonnelEmailAddressFeedback").text("Email is required.");
    return;
  } else {
    $("#editPersonnelEmailAddress").removeClass("is-invalid");
    $("#editPersonnelEmailAddressFeedback").text("");
  }
  if (departmentId.trim() === "") {
    $("#editPersonnelDepartment").addClass("is-invalid");
    $("#editPersonnelDepartmentFeedback").text("Department name is required.");
    return;
  } else {
    $("#editPersonnelDepartment").removeClass("is-invalid");
    $("#editPersonnelDepartmentFeedback").text("");
  }
  // Construct form data
  var formData = {
    editPersonnelEmployeeID: id,
    editPersonnelFirstName: firstName,
    editPersonnelLastName: lastName,
    editPersonnelJobTitle: jobTitle,
    editPersonnelEmailAddress: email,
    editPersonnelDepartment: departmentId,
  };

  // Display a message indicating that the data has been modified
  console.log("Data has been modified, but not yet updated:");
  console.log(JSON.stringify(formData)); // Stringify the object for better formatting
});

// Edit Personnel - Updating Data
$("#editPersonnelFormUpdate").on("submit", function (e) {
  e.preventDefault();
  $("#personnelTableBody").html("");
  // Get the ID from the hidden input field
  var id = $("#editPersonnelEmployeeID").val();
  var formData = $(this).serialize();
  formData += "&editPersonnelEmployeeID=" + id; // Append ID as a separate parameter
  $.ajax({
    url: "companydirectory/libs/php/updatePersonnel.php",
    type: "POST",
    dataType: "json",
    data: formData,
    success: function (result) {
      if (result && result.status && result.status.code === "200") {
        $("#editPersonnelModal").modal("hide");
        getAllPersonnels();
      } else {
        console.error("Error updating personnel");
      }
    },
    error: function (jqXHR, textStatus, errorThrown) {
      console.error(errorThrown);
    },
  });
});

// -------- Edit Department -------
$("#editDepartmentModal").on("show.bs.modal", function (e) {
  $.ajax({
    url: "companydirectory/libs/php/getDepartmentByID.php",
    type: "POST",
    dataType: "json",
    data: {
      id: $(e.relatedTarget).attr("data-id"),
    },
    success: function (result) {
      console.log(result);
      var resultCode = result.status.code;
      if (resultCode == 200) {
        var department = result.data[0];
        $("#editDepartmentId").val(department.id);
        $("#editDepartmentName").val(department.department_name); // Populate and make editable
        $("#editDepartmentLocation").empty(); // Clear existing options
        $.each(result.data.location, function () {
          $("#editDepartmentLocation").append(
            $("<option>", {
              value: this.id,
              text: this.name,
            })
          );
        });
        $("#editDepartmentLocation").val(result.data[0].locationID);
      } else {
        $("#editDepartmentModal .modal-title").text("Error retrieving data");
      }
    },
    error: function (jqXHR, textStatus, errorThrown) {
      $("#editDepartmentModal .modal-title").text("Error retrieving data");
    },
  });
});

// Edit Department - Changing Data
$("#editDepartmentForm").on("submit", function (e) {
  e.preventDefault();
  // Retrieve form data
  var id = $("#editDepartmentId").val();
  var departmentName = $("#editDepartmentName").val();
  var locationID = $("#editDepartmentLocation").val();
  // Perform validation or any other custom logic here
  if (departmentName.trim() === "") {
    // If the department name is empty, display an error message to the user
    $("#editDepartmentName").addClass("is-invalid");
    $("#editDepartmentNameFeedback").text("Department name is required.");
    return; // Prevent further processing
  } else {
    // Clear any previous error messages and styling
    $("#editDepartmentName").removeClass("is-invalid");
    $("#editDepartmentNameFeedback").text("");
  }
  // Construct form data
  var formData = {
    editDepartmentId: id,
    editDepartmentName: departmentName,
    editDepartmentLocation: locationID,
  };
  // Display a message indicating that the data has been modified
  console.log("Data has been modified, but not yet updated:");
  console.log(JSON.stringify(formData)); // Stringify the object for better formatting
});

// Edit Department - Updating Data
$("#editDepartmentFormUpdate").on("submit", function (e) {
  e.preventDefault();
  $("#departmentTableBody").html("");
  var id = $("#editDepartmentId").val(); // Get the ID from the hidden input field
  var formData = $(this).serialize();
  console.log(id);
  formData += "&editDepartmentId=" + id; // Append ID as a separate parameter
  $.ajax({
    url: "companydirectory/libs/php/updateDepartment.php",
    type: "POST",
    dataType: "json",
    data: formData,
    success: function (result) {
      if (result && result.status && result.status.code === "200") {
        $("#editDepartmentModal").modal("hide");
        getAllDepartments();
      } else {
        console.error("Error updating department");
      }
    },
    error: function (jqXHR, textStatus, errorThrown) {
      console.error(errorThrown);
    },
  });
});

// -------- Edit Location ---------
$("#editLocationModal").on("show.bs.modal", function (e) {
  $.ajax({
    url: "companydirectory/libs/php/getLocationByID.php",
    type: "POST",
    dataType: "json",
    data: {
      id: $(e.relatedTarget).attr("data-id"),
    },
    success: function (result) {
      var resultCode = result.status.code;
      if (resultCode == 200) {
        var location = result.data[0];
        $("#editLocationId").val(location.id);
        $("#editLocationName").val(location.name);
      } else {
        $("#editLocationModal .modal-title").replaceWith(
          "Error retrieving data"
        );
      }
    },
    error: function (jqXHR, textStatus, errorThrown) {
      $("#editLocationModal .modal-title").replaceWith("Error retrieving data");
    },
  });
});

// Edit Location - Changing Data
$("#editLocationForm").on("submit", function (e) {
  e.preventDefault();
  // Retrieve form data
  var id = $("#editLocationId").val();
  var locationName = $("#editLocationName").val();
  // Perform validation or any other custom logic
  if (locationName.trim() === "") {
    // If the location name is empty, display an error message to the user
    $("#editLocationName").addClass("is-invalid");
    $("#editLocationNameFeedback").text("Location name is required.");
    return; // Prevent further processing
  } else {
    // Clear any previous error messages and styling
    $("#editLocationName").removeClass("is-invalid");
    $("#editLocationNameFeedback").text("");
  }
  // Construct form data
  var formData = {
    editLocationId: id,
    editLocationName: locationName,
  };
  // Display a message indicating that the data has been modified
  console.log("Data has been modified, but not yet updated:");
  console.log(JSON.stringify(formData)); // Stringify the object for better formatting
});

// Edit Location - Updating Data
$("#editLocationFormUpdate").on("submit", function (e) {
  e.preventDefault();
  // Prepare data for update
  $("#locationTableBody").html("");
  var formData = $(this).serialize();
  var id = $("#editLocationId").val();
  formData += "&editLocationId=" + id;
  $.ajax({
    url: "companydirectory/libs/php/updateLocation.php",
    type: "POST",
    dataType: "json",
    data: formData,
    success: function (result) {
      console.log(result);
      $("#editLocationModal").modal("hide");
      getAllLocations();
    },
    error: function (jqXHR, textStatus, errorThrown) {
      console.error(errorThrown);
    },
  });
});
