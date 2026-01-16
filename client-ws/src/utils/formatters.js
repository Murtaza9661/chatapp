import { template } from "lodash";

const getFormattedDate = (dateString) => {
 const Months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
 const tempDate = new Date(dateString);

 const date = tempDate.getDate();
 const paddedDate = date.toString().padStart(2, "0");
 const month = Months[tempDate.getMonth()];
 const year = tempDate.getFullYear();

 const hours = tempDate.getHours().toString().padStart(2, "0");
 const minutes = tempDate.getMinutes().toString().padStart(2, "0");
 const seconds = tempDate.getSeconds().toString().padStart(2, "0");

 return `${paddedDate} ${month} ${year} ${hours}:${minutes}:${seconds}`;
};

const inRupeesFormat = (amount, isDecimal = false) => {
 if (amount === undefined || amount === null || isNaN(Number(amount))) {
  return "";
 }

 let response = null;
 const negativeState = Number(amount) < 0;
 amount = negativeState ? -Number(amount) : Number(amount);

 // Round amount to 2 decimals (to handle cases like 123.12999 -> 123.13)
 amount = isDecimal ? amount.toFixed(2) : amount.toString();

 const temp = String(amount).split(".");
 const integerPart = temp[0];
 const decimalPart = temp[1] || "";

 let last_three = integerPart.substring(integerPart.length - 3);
 const other_numbers = integerPart.substring(0, integerPart.length - 3);

 if (other_numbers !== "") last_three = "," + last_three;
 response = other_numbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + last_three;

 if (isDecimal) {
  response = `${response}.${decimalPart.padEnd(2, "0")}`;
 }

 if (negativeState) {
  response = "-" + response;
 }

 return response;
};

// This function converts seconds to minutes and seconds. It is used to display the duration of the otp timer in the format of mm:ss.
const formatSecondsToMinutes = (seconds) => {
 return (seconds - (seconds %= 60)) / 60 + (9 < seconds ? ":" : ":0") + seconds;
};

const removeNonNumeric = (inputString) => {
 if (!inputString) {
  return "";
 }

 if (typeof inputString === "number") {
  return inputString;
 } else {
  return Number(inputString.toString().replace(/[^0-9]/g, ""));
 }
};

const toTitleCase = (text = "") => {
 if (!text) return "";
 return text.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
};

const formatTemplateString = (textString, templateObject) => {
 if (!textString) return "";
 const templateString = template(textString);
 return templateString(templateObject);
};

const sleep = async (ms = 0) => await new Promise((resolve) => setTimeout(resolve, ms));

const safeParseFloat = (value) => (value === null || value === undefined ? 0 : parseFloat(value));

const getFirstWord = (name = "") => name?.trim().split(/\s+/)[0];

const capitalizeFirstLetter = (str = "") => str?.charAt(0)?.toUpperCase() + str?.slice(1);

const formatLastSeen = (lastSeen) => {
 const diff = Date.now() - new Date(lastSeen).getTime();

 if (diff < 60_000) return "just now";
 if (diff < 60 * 60_000) return `${Math.floor(diff / 60000)} min ago`;
 if (diff < 24 * 60 * 60_000) return `${Math.floor(diff / 3600000)} hours ago`;

 return new Date(lastSeen).toLocaleString();
};

export {
 getFormattedDate,
 inRupeesFormat,
 formatSecondsToMinutes,
 removeNonNumeric,
 toTitleCase,
 formatTemplateString,
 sleep,
 safeParseFloat,
 getFirstWord,
 capitalizeFirstLetter,
 formatLastSeen,
};
