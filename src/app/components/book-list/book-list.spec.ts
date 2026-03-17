// Import testing utilities from Angular core testing package
import { ComponentFixture, TestBed } from '@angular/core/testing';
// Import the correct component (must match the actual class name)
import { BookListComponent } from './book-list';
/* describe ()defines a test suite for BookListComponent 
It groups related test cases together
*/
describe('BookListComponent', () => {
  // Component instance (used to access properties and methods)
  let component: BookListComponent;

  //Fixture provides access to the component and its template(DOM)
  let fixture: ComponentFixture<BookListComponent>;
  
  /* beforeEach() runs before each test case
  used to set up the testing enviroment
   */

  beforeEach(async () => {

    /* configure the testing module Since this is a standalone
    component I add it to "imports"
    */
    await TestBed.configureTestingModule({
      imports: [BookListComponent] //standalone component
    })
    .compileComponents(); // Compile template and CSS

    // Create the component instance

    fixture = TestBed.createComponent(BookListComponent);

    // Access the actual component class
    component = fixture.componentInstance;

    // Wait for async operations (like signals or HTTP calls)
    await fixture.whenStable();
  });

  /* Basic test case:
  checks if the component is creates successfully
  */
  it('should create', () => {
    expect(component).toBeTruthy(); // passes if component exists
  });
});
