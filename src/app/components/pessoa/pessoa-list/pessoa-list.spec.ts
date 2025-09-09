import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PessoaListComponent } from './pessoa-list';

describe('PessoaList', () => {
  let component: PessoaListcomponent;
  let fixture: ComponentFixture<PessoaListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PessoaListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PessoaListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
