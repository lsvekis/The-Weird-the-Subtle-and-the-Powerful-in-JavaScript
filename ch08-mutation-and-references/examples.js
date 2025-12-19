import { log } from "../shared/utils/log.js";

log("ch08", "=== Objects are passed by reference ===");

const user = { name: "Lars" };
const ref = user;

ref.name = "Changed";
log("ch08", "user.name:", user.name);

log("ch08", "=== Copying objects ===");
const shallow = { ...user };
shallow.name = "Copy";
log("ch08", "original still:", user.name);
