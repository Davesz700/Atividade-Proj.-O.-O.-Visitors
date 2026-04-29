import { Report } from "./abstractReport";
import { Visitor } from "./IVisitor";

export class ReportA extends Report{
    acceptVisitor(visitor: Visitor): void {
        visitor.visitReport(this);
    }
}