import { ReportA } from "./reportA";
import { ReportB } from "./reportB";
import { ReportC } from "./reportC";

export interface Visitor {
    visitReport(report: ReportA): void;
    visitReport(report: ReportB): void;
    visitReport(report: ReportC): void;
}