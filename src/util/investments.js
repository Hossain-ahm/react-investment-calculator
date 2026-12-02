export function calculateInvestmentResults(
    {
        initialInvestment,
        annualInvestment,
        expectedReturn,
        duration
    }
){
    const annualData=[];
    let investmentValue=initialInvestment;
    let totalInterest = 0;
    let investedCap = initialInvestment;

    for(let i = 0; i< duration; i++){
        const interestEarnedInYear = investmentValue * (expectedReturn / 100);
        totalInterest += interestEarnedInYear;
        investedCap += annualInvestment;
        investmentValue += interestEarnedInYear + annualInvestment;
        annualData.push({
            period: i + 1,
            year: i+1,
            interest: interestEarnedInYear,
            investmentValue: investmentValue,
            totalInterest: totalInterest,
            investedCapital: investedCap,
        });
    }
    return annualData
}


export function calculateMonthlyResults(
    {
        initialInvestment,
        annualInvestment,
        expectedReturn,
        duration
    }
) {
    const monthlyData = [];
    let investmentValue = initialInvestment;
    let totalInterest = 0;
    let investedCap = initialInvestment;
    const monthlyContribution = annualInvestment / 12;
    const monthlyRate = expectedReturn / 100 / 12;

    for (let i = 0; i < duration *12; i++) {
        const interestEarnedInMonth = investmentValue * monthlyRate;
        totalInterest += interestEarnedInMonth;
        investedCap += monthlyContribution;
        investmentValue += interestEarnedInMonth + monthlyContribution;
        monthlyData.push({
            period: i + 1,
            interest: interestEarnedInMonth,
            investmentValue: investmentValue,
            totalInterest: totalInterest,
            investedCapital: investedCap,
        });
    }
    return monthlyData;
}