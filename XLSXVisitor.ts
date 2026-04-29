import { Visitor } from "./IVisitor";
import { ReportA } from "./reportA";
import { ReportB } from "./reportB";    
import { ReportC } from "./reportC";


export class XLSXVisitor implements Visitor{
    public visitReport(report: ReportA): void 
    public visitReport(report: ReportB): void 
    public visitReport(report: ReportC): void 


    public visitReport(report: any): void {
        if(report instanceof ReportA){
            console.log("XLSXVisitor: Visiting a report of type A and building XLSX output");
        }else if(report instanceof ReportB){
            console.log("XLSXVisitor: Visiting a report of type B and building XLSX output");
        }else if(report instanceof ReportC){
            console.log("XLSXVisitor: Visiting a report of type C and building XLSX output");
        }
    }
    
}