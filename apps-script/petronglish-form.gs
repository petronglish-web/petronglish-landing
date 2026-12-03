/**
 * Petronglish registration form builder.
 * 1) Paste into https://script.google.com (New project), set WA_NUMBER below.
 * 2) Run createForm() once and approve the permissions.
 * 3) Open View > Logs (or Executions) and copy the "Public form link".
 * 4) When your number is final, set WA_NUMBER and run updateWhatsApp().
 */

var WA_NUMBER = "";  // international format, digits only, e.g. "213XXXXXXXXX"
var WA_MESSAGE_EN = "Hello Petronglish, I have just registered and I would like to arrange payment.";
var WA_MESSAGE_AR = "السلام عليكم، سجّلت للتو في Petronglish وأودّ ترتيب الدفع.";

var AGREEMENT_URL = "https://petronglish-web.github.io/petronglish-landing/agreement/";
var AGREEMENT_VERSION = "1.0";  // change this whenever the agreement text changes

function confirmationText_() {
  var base = "https://wa.me/" + (WA_NUMBER || "YOUR_NUMBER") + "?text=";
  return "Thank you for registering! / شكرًا على تسجيلك!\n\n" +
    "Next step: message us on WhatsApp to arrange payment (BaridiMob or CCP).\n" +
    base + encodeURIComponent(WA_MESSAGE_EN) + "\n\n" +
    "الخطوة التالية: راسلنا على واتساب لترتيب الدفع (بريدي موب أو CCP).\n" +
    base + encodeURIComponent(WA_MESSAGE_AR);
}

function createForm() {
  checkAgreementUrl_();
  var form = FormApp.create("Petronglish registration / التسجيل في بيترونغليش");
  form.setDescription(
    "Live online English course for petroleum students and professionals.\n" +
    "دورة إنجليزية مباشرة عبر الإنترنت لطلبة وعمّال قطاع المحروقات.");
  form.setCollectEmail(false);
  form.setConfirmationMessage(confirmationText_());

  form.addTextItem().setTitle("Full name / الاسم الكامل").setRequired(true);

  form.addTextItem().setTitle("Email / البريد الإلكتروني").setRequired(true)
    .setValidation(FormApp.createTextValidation().requireTextIsEmail()
      .setHelpText("Enter a valid email / أدخل بريدًا إلكترونيًا صحيحًا").build());

  form.addTextItem().setTitle("Phone / WhatsApp number — الهاتف / واتساب")
    .setHelpText("Example: 05XXXXXXXX or +213XXXXXXXXX").setRequired(true);

  form.addTextItem().setTitle("University or company / الجامعة أو الشركة").setRequired(false);

  form.addMultipleChoiceItem().setTitle("I am a… / أنا…")
    .setChoiceValues([
      "Student / طالب",
      "Engineer / مهندس",
      "Technician or operator / تقني أو مشغّل",
      "Other / آخر"
    ]).setRequired(true);

  form.addMultipleChoiceItem().setTitle("Current English level / مستوى الإنجليزية الحالي")
    .setChoiceValues([
      "Beginner / مبتدئ",
      "Intermediate / متوسط",
      "Advanced / متقدم",
      "I am not sure / لست متأكدًا"
    ]).setRequired(true);

  form.addMultipleChoiceItem().setTitle("Course / الدورة")
    .setChoiceValues([
      "Group — 7,200 DZD / المجموعة — 7,200 دج",
      "VIP — 10,800 DZD / VIP — 10,800 دج"
    ]).setRequired(true);

  addAgreementItem_(form);

  // Save answers to a Google Sheet in your Drive
  var ss = SpreadsheetApp.create("Petronglish registrations (responses)");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  PropertiesService.getScriptProperties().setProperty("FORM_ID", form.getId());
  Logger.log("Public form link: " + form.getPublishedUrl());
  Logger.log("Edit form: " + form.getEditUrl());
  Logger.log("Responses sheet: " + ss.getUrl());
}

/** Run after you set WA_NUMBER, to refresh the confirmation message. */
function updateWhatsApp() {
  var id = PropertiesService.getScriptProperties().getProperty("FORM_ID");
  if (!id) throw new Error("Run createForm() first.");
  FormApp.openById(id).setConfirmationMessage(confirmationText_());
  Logger.log("Confirmation message updated.");
}

/** Adds the required, unticked agreement checkbox as the last question. */
function addAgreementItem_(form) {
  form.addCheckboxItem()
    .setTitle("Enrollment Agreement, version " + AGREEMENT_VERSION + " / اتفاقية التسجيل")
    .setHelpText("Please read the agreement before you tick the box. English: " + AGREEMENT_URL +
      "\nيرجى قراءة الاتفاقية قبل وضع العلامة. العربية: " + AGREEMENT_URL + "#ar")
    .setChoiceValues([
      "I have read and agree to the Enrollment Agreement, including the data-processing consent in Section 6. / قرأتُ اتفاقية التسجيل وأوافق عليها، بما فيها الموافقة على معالجة البيانات (البند 6)."
    ])
    .setRequired(true);
}

/** Run this ONCE to add the agreement checkbox to the form you already created. */
function addAgreementCheckbox() {
  checkAgreementUrl_();
  var id = PropertiesService.getScriptProperties().getProperty("FORM_ID");
  if (!id) throw new Error("Run createForm() first.");
  addAgreementItem_(FormApp.openById(id));
  Logger.log("Agreement checkbox added.");
}

function checkAgreementUrl_() {
  if (AGREEMENT_URL.indexOf("YOUR-DOMAIN") !== -1) throw new Error("Set AGREEMENT_URL first.");
}

/** Run once: rewrites the agreement links in the existing form's checkbox help text. */
function updateAgreementLinks() {
  var id = PropertiesService.getScriptProperties().getProperty("FORM_ID");
  if (!id) throw new Error("Run createForm() first.");
  FormApp.openById(id).getItems(FormApp.ItemType.CHECKBOX).forEach(function (it) {
    var c = it.asCheckboxItem();
    if (c.getTitle().indexOf("Enrollment Agreement") === 0) {
      c.setHelpText("Please read the agreement before you tick the box. English: " + AGREEMENT_URL +
        "\nيرجى قراءة الاتفاقية قبل وضع العلامة. العربية: " + AGREEMENT_URL + "#ar");
    }
  });
  Logger.log("Agreement links updated.");
}

function fixLinksNow() {
  var ids = [
    "1WmHbpR8fXaidKqDvjwsoEqGiL0e41CFRHIWScdNkBwA",  // newer form
    "1oRp9FmzJnxMPT6GUqUMy-Ox-QK3n1H3SMgWj2araDJc"   // first form
  ];
  var U = "https://petronglish-web.github.io/petronglish-landing/agreement/";
  ids.forEach(function (id) {
    var n = 0;
    FormApp.openById(id).getItems(FormApp.ItemType.CHECKBOX).forEach(function (it) {
      it.asCheckboxItem().setHelpText(
        "Please read the agreement before you tick the box. English: " + U +
        "\nيرجى قراءة الاتفاقية قبل وضع العلامة. العربية: " + U + "#ar");
      n++;
    });
    Logger.log(id + ": updated " + n + " checkbox question(s)");
  });
}