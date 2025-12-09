import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuTamanos } from './menu-tamanos';

describe('MenuTamanos', () => {
  let component: MenuTamanos;
  let fixture: ComponentFixture<MenuTamanos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuTamanos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuTamanos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
