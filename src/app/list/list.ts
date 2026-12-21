import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  imports: [FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  elements: string[] = [];
  inputText: string = '';

  inputToArray(): void {
    if (this.inputText.trim() !== '') {
      this.elements.push(this.inputText);
      this.inputText = '';
    }
  }

  remove(index: number): void {
    this.elements.splice(index, 1);
  }
}
