import defer * as member from "./deferred-member";
import defer * as pattern from "./deferred-pattern";

const value = member.value;
const { value: other } = pattern;
