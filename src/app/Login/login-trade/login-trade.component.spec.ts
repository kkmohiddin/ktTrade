import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginTradeComponent } from './login-trade.component';

describe('LoginTradeComponent', () => {
  let component: LoginTradeComponent;
  let fixture: ComponentFixture<LoginTradeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginTradeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginTradeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
