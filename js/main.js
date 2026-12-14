var imagecontentInput = document.getElementById("imagecontent");
var nameInput = document.getElementById("namecontent");
var phoneInput = document.getElementById("phonecontent");
var emailInput = document.getElementById("emailcontent");
var addressInput = document.getElementById("addresscontent");
var selectInput = document.getElementById("selectcontent");
var noteInput = document.getElementById("notecontent");
var checkFavoritecontentInput = document.getElementById("checkFavoritecontent");
var checkEmergencycontentInput = document.getElementById("checkEmergencycontent");
var Modal = document.getElementById("exampleModal");
var searchContactInput = document.getElementById("searchContact");
var card = document.getElementById("contactsContainer");
var total = document.getElementById("totalContant");
var favorites = document.getElementById("favoritesContent");
var emergency = document.getElementById("emergencyContent");
var all = document.getElementById("contactsOrganize");
var favoritesContainerInput = document.getElementById("favoritesContainer");
var emergencyContainerInput = document.getElementById("emergencyContainer");
var saveBtn = document.getElementById("save");
var updateBtn = document.getElementById("update");
var updateIndex; 
var contactList = [];
if (localStorage.getItem("contactList") != null) {
  contactList = JSON.parse(localStorage.getItem("contactList"));
  displayContact();
}

function creatContact() {
    var valid = validateContact(nameInput)
    && validateContact(phoneInput)
    && validateContact(emailInput);
    if(valid){
          var contact = {
    cname: nameInput.value,
    cphone: phoneInput.value,
    cemail: emailInput.value,
    caddress: addressInput.value,
    cselect: selectInput.value,
    cnote: noteInput.value,
    pfavorite: checkFavoritecontentInput.checked,
    pemergency: checkEmergencycontentInput.checked,
  };
  contactList.push(contact);
  localStorage.setItem("contactList", JSON.stringify(contactList));
  Swal.fire({
    title: "Added",
    text: "Contact has been added successfully.",
    icon: "success",
  });
  closemodel();
  displayContact();
    }
}

function clear() {
  imagecontentInput.value = "";
  nameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  selectInput.value = "";
  noteInput.value = "";
  checkFavoritecontentInput.checked = false;
  checkEmergencycontentInput.checked = false;
}
function closemodel() {
  clear();
  var modeldiv = bootstrap.Modal.getInstance(Modal);
  modeldiv.hide();
}
function displayContact(arr = contactList) {
  total.innerHTML = contactList.length;
  all.innerHTML = contactList.length;
  var fav = 0,
    eme = 0;
  var blackbox = "";
  var favbox = "";
  var emebox = "";
  for (var i = 0; i < arr.length; i++) {
  var indexContact = contactList.indexOf(arr[i]);
    blackbox += `<div class="col-sm-12 col-md-6">
        <div class="bg-white shadow rounded-4">

            <div class="d-flex align-items-center mt-4">
                <div class="ps-3">

                    <span class="fa-stack fa-2x">
                        <i class="fa-solid fa-square fa-stack-2x"></i>
                        <i class="fa-solid fa-user fa-stack-1x fa-inverse bg-primary"></i>
                    </span>

                    <div class="d-flex gap-2 mt-2 flex-wrap">
                        ${
                          arr[i].pfavorite
                            ? `
                            <span class="tag favorite">
                                <i class="fas fa-star text-warning"></i> Favorite
                            </span>
                        `
                            : ""
                        }

                        ${
                          arr[i].pemergency
                            ? `
                            <span class="tag emergency">
                                <i class="fas fa-heartbeat text-danger"></i> Emergency
                            </span>
                        `
                            : ""
                        }
                    </div>

                </div>

                <div class="ps-4">
                    <h3 class="h4">${arr[i].cname}</h3>

                    <p class="mb-0">
                        <span class="fa-stack fa-1x">
                            <i class="fa-solid fa-square fa-stack-2x"></i>
                            <i class="fa-solid fa-phone fa-stack-1x fa-inverse bg-info"></i>
                        </span>
                        ${arr[i].cphone}
                    </p>
                </div>
            </div>

            <div class="ps-3 mt-3">
                <p>
                    <span class="fa-stack fa-1x">
                        <i class="fa-solid fa-square fa-stack-2x text-secondary"></i>
                        <i class="fa-solid fa-envelope fa-stack-1x fa-inverse bg-info"></i>
                    </span>
                    ${arr[i].cemail}
                </p>
            </div>

            <div class="ps-3">
                <p>
                    <span class="fa-stack fa-1x">
                        <i class="fa-solid fa-square fa-stack-2x text-info"></i>
                        <i class="fa-solid fa-location-pin fa-stack-1x fa-inverse bg-warning"></i>
                    </span>
                    ${arr[i].caddress}
                </p>
            </div>

            <span class="badge text-bg-primary ms-3">
                ${arr[i].cselect}
            </span>

            <hr>

            <div class="d-flex justify-content-between align-items-center">

                <div class="p-3 d-flex">
                    <div class="pe-2">
                        <a href="tel:${arr[i].cphone}">
                            <i class="fa-solid fa-phone text-warning"></i>
                        </a>
                    </div>

                    <div>
                        <a href="mailto:${arr[i].cemail}">
                            <i class="fa-solid fa-envelope text-secondary"></i>
                        </a>
                    </div>
                </div>

                <div>
                    <div class="d-flex justify-content-between p-3">

                        <div>
                            <a href="#">
                                <i class="${arr[i].pfavorite ? "fa-solid text-warning" : "fa-regular text-secondary"} fa-star"></i>
                            </a>
                        </div>

                        <div>
                            <a href="#">
                                <i class="${arr[i].pemergency ? "fa-solid text-danger" : "fa-regular text-secondary"} fa-heart"></i>
                            </a>
                        </div>

                        <div>
                            <button class = "btn" onclick ="edaitContact(${indexContact})">
                                <i class="fa-solid fa-pen text-secondary"></i>
                            </button>
                        </div>

                        <div>
                            <button class = "btn" onclick = "delet(${indexContact})">
                                <i class="fa-solid fa-trash text-secondary"></i>
                            </button>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    </div>`;

    if (arr[i].pfavorite) {
      favbox += `           <div class="sidebar-contact-card">

    <div class="sidebar-contact-avatar">
        ${arr[i].cname.split(" ")[0][0]}
    </div>

    <div class="sidebar-contact-info">
        <h5>${arr[i].cname}</h5>
        <p>${arr[i].cphone}</p>
    </div>

    <button class="btn sidebar-call-btn favorites-call">
        <i class="fas fa-phone"></i>
    </button>

</div>`;
    }
    if (arr[i].pemergency) {
      emebox += `           <div class="sidebar-contact-card">

    <div class="sidebar-contact-avatar">
        ${arr[i].cname.split(" ")[0][0]}
    </div>

    <div class="sidebar-contact-info">
        <h5>${arr[i].cname}</h5>
        <p>${arr[i].cphone}</p>
    </div>

    <button class="btn sidebar-call-btn emergency-call">
        <i class="fas fa-phone"></i>
    </button>

</div>`;
    }

    if (arr[i].pfavorite) {
      fav++;
    }
    if (arr[i].pemergency) {
      eme++;
    }
  }
  card.innerHTML = blackbox;
  favoritesContainerInput.innerHTML = favbox;
  emergencyContainerInput.innerHTML = emebox;
  favorites.innerHTML = fav;
  emergency.innerHTML = eme;
}

function edaitContact(index) {
    updateIndex = index
  nameInput.value = contactList[index].cname;
  phoneInput.value = contactList[index].cphone;
  emailInput.value = contactList[index].cemail;
  addressInput.value = contactList[index].caddress;
  selectInput.value = contactList[index].cselect;
  noteInput.value = contactList[index].cnote;
  checkFavoritecontentInput.checked = contactList[index].pfavorite;
  checkEmergencycontentInput.checked = contactList[index].pemergency;
  saveBtn.classList.add("d-none")
  updateBtn.classList.remove("d-none")
  var modeldiv = bootstrap.Modal.getOrCreateInstance(Modal);
modeldiv.show();
}
function updateContact(index) {

    contactList[updateIndex].cname = nameInput.value;
    contactList[updateIndex].cphone = phoneInput.value;
    contactList[updateIndex].cemail = emailInput.value;
    contactList[updateIndex].caddress = addressInput.value;
    contactList[updateIndex].cselect = selectInput.value;
    contactList[updateIndex].cnote = noteInput.value;
contactList[updateIndex].pfavorite = checkFavoritecontentInput.checked;
contactList[updateIndex].pemergency = checkEmergencycontentInput.checked;
      saveBtn.classList.remove("d-none")
  updateBtn.classList.add("d-none")
      localStorage.setItem("contactList", JSON.stringify(contactList));
      displayContact();
      closemodel();
}
function delet(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      localStorage.setItem("contactList", JSON.stringify(contactList));
      displayContact();
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}

function searchContact() {
    var term = searchContactInput.value.trim().toLowerCase();
    var matched = [];
    for(var i = 0; i < contactList.length ; i++){
            if(contactList[i].cname.toLowerCase().includes(term)){
        matched.push(contactList[i])
    }
    }

    displayContact(matched);
}
function validateContact(ele) {
    var regex = {
        namecontent : /^[a-z A-Z]{2,249}$/,
        phonecontent : /^(002|\+2)?01[0-25][0-9]{8}$/,
        emailcontent : /^[a-zA-Z0-9]+@(gmail|yahoo)\.com$/,
    }
    var isvalid = regex[ele.id].test(ele.value) 
    if(isvalid){
        ele.classList.add("is-valid");
        ele.classList.remove("is-invalid");
         ele.nextElementSibling.classList.add('d-none');
    }else{
        ele.classList.remove("is-valid");
        ele.classList.add("is-invalid");
         ele.nextElementSibling.classList.remove('d-none');
    }
    return isvalid;
}