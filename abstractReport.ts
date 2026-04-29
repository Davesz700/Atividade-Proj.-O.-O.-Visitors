import { Visitor } from "./IVisitor";

export abstract class Report{
    abstract acceptVisitor(visitor: Visitor): void;
}