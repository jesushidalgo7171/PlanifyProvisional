import { AbstractControl, FormControl, ValidationErrors } from "@angular/forms";

export function fechaExpiracionValidator(control:AbstractControl):ValidationErrors|null{
    const valorCampo=control.value
    let isValid=false

    //Validaciones
    console.log(valorCampo)

    return isValid?{fechaNoValida:true}:null
}