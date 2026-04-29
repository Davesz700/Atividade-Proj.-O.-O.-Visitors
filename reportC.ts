import { Report } from "./abstractReport";
import { Visitor } from "./IVisitor";

export class ReportC extends Report{
    acceptVisitor(visitor: Visitor): void {
        visitor.visitReport(this);
    }
}   