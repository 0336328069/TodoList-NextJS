import { TodoStatus } from "./enums";

export interface Todo {
    id: number | string;
    text: string;
    status: TodoStatus;
}