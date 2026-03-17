// Import Angular testing utilities
// ComponentFixture is used to access the component instance and its DOM
// TestBed is used to configure a testing module for the component
import { ComponentFixture, TestBed } from '@angular/core/testing';

// Import the BookDetailComponent to test
import { BookDetailComponent } from './book-detail';

/*
  Describe a test suite for BookDetailComponent
  'BookDetail' is the name of the suite (can be any descriptive string)
*/
describe('BookDetail', () => {

  // Declare variables to hold the component instance and its fixture
  let component: BookDetailComponent;
  let fixture: ComponentFixture<BookDetailComponent>;

  /*
    beforeEach runs before each test in the suite
    It sets up the testing environment for the component
    'async' ensures we wait for asynchronous compilation
  */
  beforeEach(async () => {

    // Configure a testing module for the component
    await TestBed.configureTestingModule({
      // Since this is a standalone component, we can import it directly
      imports: [BookDetailComponent]
    })
    .compileComponents(); // Compile the component’s template and CSS

    // Create the component fixture (wrapper for component + template)
    fixture = TestBed.createComponent(BookDetailComponent);

    // Access the actual component instance from the fixture
    component = fixture.componentInstance;

    // Wait for any asynchronous tasks (like signals or bindings) to complete
    await fixture.whenStable();
  });

  /*
    Single test case: check if the component is created successfully
    expect() asserts that component is truthy (exists)
  */
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});