import { Component, OnInit } from '@angular/core';
import { PessoaService } from '../../../services/pessoa'
import { Pessoa } from '../../../models/pessoa';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pessoa-list',
  standalone: true,
  templateUrl: './pessoa-list.component.html',
})
export class PessoaListComponent implements OnInit {
  pessoas: Pessoa[] = [];
  loading = false;

  constructor(private service: PessoaService, private router: Router) {}

  ngOnInit(): void {
    this.loading = true;
    this.service.listar().subscribe({
      next: (data: Pessoa[]) => { this.pessoas = data; this.loading = false; },
      error: () => { alert('Erro ao carregar pessoas'); this.loading = false; }
    });
  }

  detalhar(p: Pessoa) { this.router.navigate(['/pessoas', p.id]); }
  editar(p: Pessoa)   { this.router.navigate(['/pessoas', p.id, 'editar']); }
  excluir(p: Pessoa) {
    if (confirm(`Excluir ${p.nome}?`)) {
      this.service.excluir(p.id!).subscribe({
        next: () => this.ngOnInit(),
        error: () => alert('Erro ao excluir')
      });
    }
  }
}