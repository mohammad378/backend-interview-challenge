export const noOfClasses = {
  total_classes: 250,
  ML: 50,
  ods: 50,
  DBMS: 50,
  DAA: 50,
  WT: 50
};

/**
 * Function to calculate attendance percentage
 * @param {number} attended - Classes attended
 * @param {number} total - Total classes
 * @returns {string} Percentage with 2 decimals
 */
export function getAttendancePercentage(attended, total) {
  if (total <= 0) return "0%";
  const percentage = (attended / total) * 100;
  return `${percentage.toFixed(2)}%`;
}


