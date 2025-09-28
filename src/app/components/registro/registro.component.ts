import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  FormBuilder, 
  FormGroup, 
  Validators, 
  ReactiveFormsModule 
} from '@angular/forms';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="registro-container">
      <div class="form-card">
        <h2>Crear Cuenta</h2>
        <p class="subtitle">Complete todos los campos requeridos</p>

        <form [formGroup]="registroForm" (ngSubmit)="onSubmit()" class="registro-form">
          
          <!-- Campo Nombre -->
          <div class="form-group">
            <label for="nombre">Nombre *</label>
            <input 
              type="text" 
              id="nombre"
              formControlName="nombre"
              [class.invalid]="registroForm.get('nombre')?.invalid && registroForm.get('nombre')?.touched"
              placeholder="Ingrese su nombre">
            <div class="error-message" 
                 *ngIf="registroForm.get('nombre')?.invalid && registroForm.get('nombre')?.touched">
              {{ getErrorMessage('nombre') }}
            </div>
          </div>

          <!-- Campo Apellido -->
          <div class="form-group">
            <label for="apellido">Apellido *</label>
            <input 
              type="text" 
              id="apellido"
              formControlName="apellido"
              [class.invalid]="registroForm.get('apellido')?.invalid && registroForm.get('apellido')?.touched"
              placeholder="Ingrese su apellido">
            <div class="error-message" 
                 *ngIf="registroForm.get('apellido')?.invalid && registroForm.get('apellido')?.touched">
              {{ getErrorMessage('apellido') }}
            </div>
          </div>

          <!-- Campo Email -->
          <div class="form-group">
            <label for="email">Email *</label>
            <input 
              type="email" 
              id="email"
              formControlName="email"
              [class.invalid]="registroForm.get('email')?.invalid && registroForm.get('email')?.touched"
              placeholder="ejemplo@correo.com">
            <div class="error-message" 
                 *ngIf="registroForm.get('email')?.invalid && registroForm.get('email')?.touched">
              {{ getErrorMessage('email') }}
            </div>
          </div>

          <!-- Campo Contraseña -->
          <div class="form-group">
            <label for="password">Contraseña *</label>
            <input 
              type="password" 
              id="password"
              formControlName="password"
              [class.invalid]="registroForm.get('password')?.invalid && registroForm.get('password')?.touched"
              placeholder="Mínimo 6 caracteres">
            <div class="error-message" 
                 *ngIf="registroForm.get('password')?.invalid && registroForm.get('password')?.touched">
              {{ getErrorMessage('password') }}
            </div>
          </div>

          <!-- Botón de Envío -->
          <button 
            type="submit" 
            class="submit-btn"
            [disabled]="registroForm.invalid">
            Registrarse
          </button>

          <p class="required-info">* Campos obligatorios</p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .registro-container {
      width: 100%;
      max-width: 500px;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .form-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      width: 100%;
    }

    .form-card h2 {
      text-align: center;
      color: #2d3748;
      margin-bottom: 10px;
      font-size: 2.2em;
      font-weight: 700;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .subtitle {
      text-align: center;
      color: #718096;
      margin-bottom: 35px;
      font-size: 0.95em;
      font-weight: 500;
    }

    .registro-form {
      display: flex;
      flex-direction: column;
      gap: 25px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-group label {
      font-weight: 600;
      color: #4a5568;
      margin-bottom: 8px;
      font-size: 0.95em;
    }

    .form-group input {
      padding: 14px 16px;
      border: 2px solid #e2e8f0;
      border-radius: 12px;
      font-size: 16px;
      transition: all 0.3s ease;
      background: #f7fafc;
      color: #2d3748;
    }

    .form-group input:focus {
      border-color: #667eea;
      outline: none;
      background: white;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
      transform: translateY(-1px);
    }

    .form-group input::placeholder {
      color: #a0aec0;
    }

    .form-group input.invalid {
      border-color: #fc8181;
      background: #fff5f5;
    }

    .error-message {
      color: #e53e3e;
      font-size: 0.8em;
      margin-top: 6px;
      min-height: 20px;
      font-weight: 500;
    }

    .submit-btn {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 16px;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: 15px;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
    }

    .submit-btn:active:not(:disabled) {
      transform: translateY(0);
    }

    .submit-btn:disabled {
      background: #cbd5e0;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .required-info {
      text-align: center;
      color: #718096;
      font-size: 0.8em;
      margin-top: 25px;
      font-style: italic;
    }

    /* Efectos de hover para las tarjetas */
    .form-card:hover {
      transform: translateY(-5px);
      transition: transform 0.3s ease;
    }

    /* Responsive */
    @media (max-width: 480px) {
      .registro-container {
        padding: 10px;
      }
      
      .form-card {
        padding: 30px 25px;
      }
      
      .form-card h2 {
        font-size: 1.8em;
      }
    }
  `]
})
export class RegistroComponent implements OnInit {
  registroForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.registroForm = this.fb.group({});
  }

  ngOnInit(): void {
    this.registroForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellido: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.registroForm.valid) {
      // Mostrar alerta de éxito
      alert('¡Registro exitoso!\n\nDatos registrados:\n' +
            `Nombre: ${this.registroForm.value.nombre}\n` +
            `Apellido: ${this.registroForm.value.apellido}\n` +
            `Email: ${this.registroForm.value.email}`);
      
      // Resetear formulario
      this.registroForm.reset();
    }
  }

  getErrorMessage(controlName: string): string {
    const control = this.registroForm.get(controlName);
    if (control?.errors?.['required']) {
      return 'Este campo es requerido';
    }
    if (control?.errors?.['minlength']) {
      return `Mínimo ${control.errors['minlength'].requiredLength} caracteres`;
    }
    if (control?.errors?.['email']) {
      return 'Formato de email inválido';
    }
    return '';
  }
}