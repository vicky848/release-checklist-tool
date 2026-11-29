
const RELEASE_STEPS = require("../config/steps");

const getReleaseStatus = (completedSteps) => {
  if (completedSteps.length === 0) {
    return "planned";
  }

  if (completedSteps.length === RELEASE_STEPS.length) {
    return "done";
  }

  return "ongoing";
};

module.exports = { getReleaseStatus };
