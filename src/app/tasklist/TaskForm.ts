import { UUID } from "crypto";

export interface TaskForm {
    id:string,
    dateTime: string;
    title: string;
    description: string;
    urgent?: boolean;
    notified?:boolean;
  }