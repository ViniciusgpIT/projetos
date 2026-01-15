import {
  Component,
  ChangeDetectionStrategy,
  input,
  Output,
  EventEmitter,
  signal,
  AfterContentInit,
} from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-modal",
  templateUrl: "./modal.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class ModalComponent implements AfterContentInit {
  // Entradas do componente
  title = input<string>("Confirmação");

  // CORREÇÃO: A função `output()` baseada em signals não permite verificar se um evento tem assinantes (`subscribers`),
  // o que causava o erro em `this.confirm.hasSubscribers()`. Para corrigir isso e manter a funcionalidade
  // de mostrar botões de confirmação apenas quando necessário, revertemos para o uso do `@Output()` com `EventEmitter`.
  // A propriedade `observed` do EventEmitter nos permite saber se o evento está sendo "escutado".
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<void>();

  // Este signal controlará a visibilidade dos botões.
  showConfirmButtons = signal(false);

  ngAfterContentInit(): void {
    // Após o conteúdo do componente ser inicializado, verificamos se o evento `confirm` tem algum "ouvinte".
    // Se tiver, atualizamos o signal para `true`, fazendo com que os botões de confirmação apareçam no template.
    this.showConfirmButtons.set(this.confirm.observed);
  }

  // Emite o evento para fechar o modal
  onClose() {
    this.close.emit();
  }

  // Emite o evento para confirmar a ação
  onConfirm() {
    this.confirm.emit();
  }

  // Impede que cliques dentro do modal o fechem
  onModalContentClick(event: MouseEvent) {
    event.stopPropagation();
  }
}
