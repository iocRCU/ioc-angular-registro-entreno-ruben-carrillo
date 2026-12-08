import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Progres } from './progres.component';

describe('Progres', () => {
  let component: Progres;
  let fixture: ComponentFixture<Progres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Progres],
    }).compileComponents();

    fixture = TestBed.createComponent(Progres);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
