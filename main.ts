import { ReportA } from "./reportA";
import { ReportB } from "./reportB";
import { ReportC } from "./reportC";
import { HTMLVisitor } from "./HTMLVisitor";
import { PDFVisitor } from "./PDFVIsitor";
import { XLSXVisitor } from "./XLSXVisitor";
import { Report } from "./abstractReport";
import { Visitor } from "./IVisitor";

// 1. Instanciar um relatório de cada tipo
const reportA = new ReportA();
const reportB = new ReportB();
const reportC = new ReportC();

// 2. Instanciar um visitor de cada tipo
const htmlVisitor = new HTMLVisitor();
const pdfVisitor = new PDFVisitor();
const xlsxVisitor = new XLSXVisitor();

// 3. Testar cada tipo de relatório para todos os tipos de visitor
console.log("=== Testando ReportA com todos os visitors ===");
reportA.acceptVisitor(htmlVisitor);
reportA.acceptVisitor(pdfVisitor);
reportA.acceptVisitor(xlsxVisitor);

console.log("\n=== Testando ReportB com todos os visitors ===");
reportB.acceptVisitor(htmlVisitor);
reportB.acceptVisitor(pdfVisitor);
reportB.acceptVisitor(xlsxVisitor);

console.log("\n=== Testando ReportC com todos os visitors ===");
reportC.acceptVisitor(htmlVisitor);
reportC.acceptVisitor(pdfVisitor);
reportC.acceptVisitor(xlsxVisitor);

// 4. Adicionar todos os relatórios em uma lista
const reports: Report[] = [reportA, reportB, reportC];


// 6. Foreach na lista, chamando acceptVisitor para algum tipo aleatório de visitor
console.log("\n=== Testando todos os relatórios com visitor de HTML ===");
reports.forEach((report, index) => {
    // Escolher um visitor aleatório
    
    report.acceptVisitor(htmlVisitor);
});