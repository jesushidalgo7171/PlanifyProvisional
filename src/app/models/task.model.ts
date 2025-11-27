export class Task{
    constructor(id:number, nombre:string, descripcion:string, prioridad:prioridad, estado:estado,fecha_creacion:string, fecha_expiracion:string){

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