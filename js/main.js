var siteNameInput = document.getElementById("siteNameInput");
var siteUrlInput = document.getElementById("siteUrlInput");
var showData = document.getElementById("bodyContent");

var dataList2 = [];
if (localStorage.getItem("list2")) {
  dataList2 = JSON.parse(localStorage.getItem("list2"));
}

displayData();

function addData() {
  if (siteNameInput.value == "" || siteUrlInput.value == "") {
    document.getElementById("alertCont").classList.remove("d-none");
  } else {
    if (validateSiteName() && validateSitelUrl()) {
      var url = siteUrlInput.value.trim();
      if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
        siteUrlInput.value = url;
      }

      var data = {
        Name: siteNameInput.value,
        URL: siteUrlInput.value,
      };

      dataList2.push(data);
      localStorage.setItem("list2", JSON.stringify(dataList2));
      clearData();
      displayData();
    } else {
      document.getElementById("alertCont").classList.remove("d-none");
    }
  }
}

function displayData() {
  var cartona = ""
  for (var i = 0; i < dataList2.length; i++) {
    cartona += `
        <tr class="text-center">
            <td class="">${i + 1}</td>
            <td class="">${dataList2[i].Name}</td>
            <td>
            <a href="${dataList2[i].URL}" target="_blank">
                    <button class=" visit-btn btn btn-visit text-white  py-2 px-4" data-index="0">
                    <i class="fa-solid fa-eye pe-2"></i>
                        visit
                    </button> 
                </a>  
            </td>
            <td> 
                <button class=" delete-btn btn btn-delete text-white  py-2 px-4" data-index="0"
                    onclick="deleteData(${i})">
                    <i class="fa-solid fa-trash-can"></i>
                    Delete
                </button>
            </td>
        </tr>
    
        `;
  }
  showData.innerHTML = cartona;
}

function deleteData(index) {
  dataList2.splice(index, 1);
  localStorage.setItem("list2", JSON.stringify(dataList2));
  displayData();
}

function validateSiteName() {
  var pattern = /^[a-zA-Z0-9]{3,15}$/;
  var text = siteNameInput.value;
  if (pattern.test(text)) {
    siteNameInput.classList.add("is-valid");
    siteNameInput.classList.remove("is-invalid");
    // document.getElementById("siteNameMsg").classList.add("d-none");

    return true;
  } else {
    siteNameInput.classList.add("is-invalid");
    siteNameInput.classList.remove("is-valid");
    // document.getElementById("siteNameMsg").classList.remove("d-none");

    return false;
  }
}
function validateSitelUrl() {
  var pattern =
    /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-._~:/?#[\]@!$&'()+,;=])?$/;
  var text = siteUrlInput.value.trim();
  // if (!text.startsWith("http://") && !text.startsWith("https://")) {
  //   text = "https://" + text;
  //   siteUrlInput.value = text;
  // }

  if (pattern.test(text)) {
    siteUrlInput.classList.add("is-valid");
    siteUrlInput.classList.remove("is-invalid");

    return true;
  } else {
    siteUrlInput.classList.add("is-invalid");
    siteUrlInput.classList.remove("is-valid");

    return false;
  }
}

function closeWindow() {
  document.getElementById("alertCont").classList.add("d-none");
}

function clearData() {
  siteNameInput.value = null;
  siteUrlInput.value = null;
  siteNameInput.classList.remove("is-valid");
  siteUrlInput.classList.remove("is-valid");
}
