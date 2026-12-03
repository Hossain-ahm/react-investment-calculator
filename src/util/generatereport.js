import jsPDF from 'jspdf';
import { formatCurrency } from './currency';

export function generatepdf(data){
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text('Investment Report', 10, 10);
    doc.setFontSize(12);
    doc.text(`Beginning Investment: ${formatCurrency(data.initialInvestment, data.currency)}`, 10, 30);
    doc.text(`Annual Investment: ${formatCurrency(data.annualInvestment, data.currency)}`, 10, 40);
    doc.text(`Expected Return: ${data.expectedReturn}%`, 10, 50);
    doc.text(`Years of Investment: ${data.duration}`, 10, 60);

    let yOffset = 80;
    const linespacing = 10;
    const periodLabel = data.view === 'monthly' ? 'Month' : 'Year';
    const pageHeight = doc.internal.pageSize.height
    data.results.forEach((result) =>{
        if (yOffset+50 > pageHeight){
            doc.addPage();
            yOffset = 20;
        }
        doc.text(`${periodLabel}: ${result.period}`, 10, yOffset)
        doc.text(`Interest (${periodLabel}): ${formatCurrency(result.interest, data.currency)}`,10, (yOffset+linespacing))
        doc.text(`Interest (Total): ${formatCurrency(result.totalInterest, data.currency)}`,10, (yOffset+2*linespacing))
        doc.text(`Invested Capital: ${formatCurrency(result.investedCapital, data.currency)}`,10, (yOffset+3*linespacing))
        doc.text(`Total Investment Value: ${formatCurrency(result.investmentValue, data.currency)}`,10, (yOffset+4*linespacing))

        yOffset+=60;
    })
    doc.save('Investment Report.pdf')
}