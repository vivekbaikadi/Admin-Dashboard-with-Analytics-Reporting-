import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsersSignupComponent } from './users-signup.component';

describe('UsersSignupComponent', () => {
  let component: UsersSignupComponent;
  let fixture: ComponentFixture<UsersSignupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersSignupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsersSignupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
