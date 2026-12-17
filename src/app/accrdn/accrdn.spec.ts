import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Accrdn } from './accrdn';

describe('Accrdn', () => {
  let component: Accrdn;
  let fixture: ComponentFixture<Accrdn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Accrdn],
    }).compileComponents();

    fixture = TestBed.createComponent(Accrdn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
