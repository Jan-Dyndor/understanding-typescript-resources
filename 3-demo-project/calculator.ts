type InvestmentData = {
  initail_amount: number;
  annual_contribution: number;
  expected_return: number;
  duration: number;
};

function calculateInvestment(investement_data: InvestmentData): number[] {
  const results: number[] = [];
  let first_year: number = 0;
  let previous_year: number;
  let current_year: number;
  for (let i = 0; i < investement_data.duration; i++) {
    if (i === 0) {
      first_year =
        investement_data.initail_amount *
        (1 + investement_data.expected_return);
      results.push(first_year);
    } else {
      previous_year = results[i - 1]! + investement_data.annual_contribution;
      current_year = previous_year * (1 + investement_data.expected_return);
      results.push(current_year);
    }
  }
  return results;
}

function printResults(
  investmentTable: number[],
  investmentData: InvestmentData,
) {
  console.log(
    `Initial investement was ${investmentData.initail_amount} and yearly contribution ${investmentData.annual_contribution} for duration of ${investmentData.duration} with expected return of ${investmentData.expected_return * 100}%.`,
  );
  for (const number of investmentTable) {
    console.log("After year: ", number);
  }
}

const data: InvestmentData = {
  initail_amount: 100,
  annual_contribution: 20,
  expected_return: 0.05,
  duration: 5,
};
const r = calculateInvestment(data);
printResults(r, data);
