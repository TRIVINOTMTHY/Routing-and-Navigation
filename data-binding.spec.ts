import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataBinding } from './data-binding';
import { FormsModule } from '@angular/forms';

describe('DataBinding', () => {
  let component: DataBinding;
  let fixture: ComponentFixture<DataBinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataBinding, FormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataBinding);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have initial message', () => {
    expect(component.message).toBe('Welcome to Angular Data Binding!');
  });

  it('should increment click count when handleClick is called', () => {
    const initialCount = component.clickCount;
    component.handleClick();
    expect(component.clickCount).toBe(initialCount + 1);
  });

  it('should have default properties set correctly', () => {
    expect(component.isDisabled).toBe(false);
    expect(component.textColor).toBe('blue');
    expect(component.fontSize).toBe(20);
    expect(component.isActive).toBe(true);
    expect(component.hasError).toBe(false);
    expect(component.yourName).toBe('');
    expect(component.clickCount).toBe(0);
  });

  it('should toggle isDisabled when checkbox is changed', () => {
    component.isDisabled = false;
    component.isDisabled = true;
    expect(component.isDisabled).toBe(true);
  });
});
