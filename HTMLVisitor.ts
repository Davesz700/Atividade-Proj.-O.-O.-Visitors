import { Visitor } from "./IVisitor";
import { ReportA } from "./reportA";
import { ReportB } from "./reportB";    
import { ReportC } from "./reportC";


export class HTMLVisitor implements Visitor{
    public visitReport(report: ReportA): void 
    public visitReport(report: ReportB): void 
    public visitReport(report: ReportC): void 


    public visitReport(report: any): void {
        if(report instanceof ReportA){
            console.log("HTMLVisitor: Visisting a report of type A and building HTML output");
        }else if(report instanceof ReportB){
            console.log("HTMLVisitor: Visisting a report of type B and building HTML output");
        }else if(report instanceof ReportC){
            console.log("HTMLVisitor: Visisting a report of type C and building HTML output");
        }
    }
    
}