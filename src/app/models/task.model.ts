export class Task{
    constructor(public id:number, public nombre:string, public descripcion:string, public prioridad:prioridad,public  estado:estado, public fecha_creacion:string, public fecha_expiracion:string){

    }
}

export enum prioridad{
    baja='Baja',
    media='Media',
    alta='Alta'
}

export enum estado{
    completada='Completada',
    en_progreso='En progreso',
    pendiente='Pendiente'
}