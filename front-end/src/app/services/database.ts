import { Service, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, finalize, of, tap, throwError } from 'rxjs';
import { Cliente, Filme } from '../models/filme';

interface ClienteLocal extends Cliente {
  senha: string;
}

@Service()
export class Database {
  private readonly http = inject(HttpClient);
  private readonly storageKey = 'ifdb_usuario';
  private readonly clientesStorageKey = 'ifdb_clientes_cadastrados';
  private readonly apiUrl = 'http://localhost:8080/filmes';

  public filmes = signal<Filme[]>([]);
  public filmeSelecionado = signal<Filme | null>(null);
  public carregandoFilme = signal<boolean>(false);
  public isSaving = signal<boolean>(false);
  public usuarioLogado = signal<Cliente | null>(null);
  public isLoggedIn = computed(() => this.usuarioLogado() !== null);

  constructor() {
    this.inicializarClientePadrao();
    this.restaurarSessao();
    this.carregarFilmes();
  }

  private inicializarClientePadrao(): void {
    const lista = this.obterClientesLocais();
    if (lista.length === 0) {
      const padrao: ClienteLocal[] = [
        {
          id: 1,
          nome: 'Paulo Barbosa de Lima',
          email: 'paulo.lima.6@academico.ifpb.edu.br',
          senha: '123456'
        }
      ];
      localStorage.setItem(this.clientesStorageKey, JSON.stringify(padrao));
    }
  }

  private obterClientesLocais(): ClienteLocal[] {
    try {
      const dados = localStorage.getItem(this.clientesStorageKey);
      return dados ? (JSON.parse(dados) as ClienteLocal[]) : [];
    } catch {
      return [];
    }
  }

  private restaurarSessao(): void {
    try {
      const salvo = localStorage.getItem(this.storageKey);
      if (salvo) {
        this.usuarioLogado.set(JSON.parse(salvo) as Cliente);
      }
    } catch {
      localStorage.removeItem(this.storageKey);
    }
  }

  cadastrarCliente(cliente: { nome: string; email: string; pass: string }): Observable<unknown> {
    this.isSaving.set(true);

    const emailNormalizado = cliente.email.trim().toLowerCase();
    const lista = this.obterClientesLocais();

    const jaExiste = lista.some((c) => c.email.toLowerCase() === emailNormalizado);
    if (jaExiste) {
      return throwError(() => new Error('E-mail já cadastrado.')).pipe(
        finalize(() => this.isSaving.set(false))
      );
    }

    const novoCliente: ClienteLocal = {
      id: Date.now(),
      nome: cliente.nome.trim(),
      email: emailNormalizado,
      senha: cliente.pass
    };

    lista.push(novoCliente);
    localStorage.setItem(this.clientesStorageKey, JSON.stringify(lista));

    const { senha, ...clienteSemSenha } = novoCliente;
    this.usuarioLogado.set(clienteSemSenha);
    localStorage.setItem(this.storageKey, JSON.stringify(clienteSemSenha));

    return of([clienteSemSenha]).pipe(
      finalize(() => this.isSaving.set(false))
    );
  }

  fazerLogin(credenciais: { email: string; pass: string }): Observable<Cliente | null> {
    this.isSaving.set(true);

    const emailNormalizado = credenciais.email.trim().toLowerCase();
    const lista = this.obterClientesLocais();

    const encontrado = lista.find(
      (c) => c.email.toLowerCase() === emailNormalizado && c.senha === credenciais.pass
    );

    if (encontrado) {
      const { senha, ...clienteSemSenha } = encontrado;
      this.usuarioLogado.set(clienteSemSenha);
      localStorage.setItem(this.storageKey, JSON.stringify(clienteSemSenha));

      return of(clienteSemSenha).pipe(
        finalize(() => this.isSaving.set(false))
      );
    }

    return of(null).pipe(
      finalize(() => this.isSaving.set(false))
    );
  }

  logout(): void {
    this.usuarioLogado.set(null);
    localStorage.removeItem(this.storageKey);
  }

  carregarFilmes(): void {
    this.http
      .get<Filme[]>(this.apiUrl)
      .subscribe({
        next: (dados) => this.filmes.set(dados),
        error: (err) => console.error('Erro GET filmes (Spring Boot):', err)
      });
  }

  carregarFilme(id: number): void {
    this.carregandoFilme.set(true);
    this.filmeSelecionado.set(null);

    this.http
      .get<Filme>(`${this.apiUrl}/${id}`)
      .subscribe({
        next: (filme) => {
          this.filmeSelecionado.set(filme);
          this.carregandoFilme.set(false);
        },
        error: (err) => {
          console.error('Erro GET filme por ID (Spring Boot):', err);
          this.carregandoFilme.set(false);
        }
      });
  }

  addFilmeSupabase(novoFilme: Omit<Filme, 'id'>): Observable<Filme> {
    this.isSaving.set(true);

    return this.http
      .post<Filme>(this.apiUrl, novoFilme)
      .pipe(
        tap((filme) => this.filmes.update((lista) => [...lista, filme])),
        finalize(() => this.isSaving.set(false))
      );
  }

  deleteFilmeSupabase(id: number): Observable<unknown> {
    return this.http
      .delete(`${this.apiUrl}/${id}`)
      .pipe(
        tap(() => this.filmes.update((lista) => lista.filter((filme) => filme.id !== id)))
      );
  }
}
