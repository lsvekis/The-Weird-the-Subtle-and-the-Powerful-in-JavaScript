import { log } from "../shared/utils/log.js";

const userInput = "<script>alert(1)</script>";
log("ch16", "escaped:", userInput.replace(/</g, "&lt;"));
