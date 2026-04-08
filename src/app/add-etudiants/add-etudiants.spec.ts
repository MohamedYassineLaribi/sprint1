import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEtudiants } from './add-etudiants';

describe('AddEtudiants', () => {
  let component: AddEtudiants;
  let fixture: ComponentFixture<AddEtudiants>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEtudiants]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEtudiants);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
