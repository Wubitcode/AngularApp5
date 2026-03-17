// Import TestBed from Angular's testing package
// TestBed is used to configure and create an Angular testing module
import { TestBed } from '@angular/core/testing';

// Import the BookService to be tested
import { BookService } from './book.service';

/*
  The describe function is used to group related tests together
  'BookService' is the name of the test suite
*/
describe('BookService', () => {

  // Declare a variable to hold the instance of BookService
  let service: BookService;

  /*
    beforeEach() runs before each individual test in this suite
    Here, we configure the testing module and inject the service
  */
  beforeEach(() => {
    // Set up a test module with TestBed
    // Empty object {} because this service does not depend on other modules for now
    TestBed.configureTestingModule({});

    // Inject the BookService instance from the TestBed
    // This allows us to test the actual service
    service = TestBed.inject(BookService);
  });

  /*
    it() defines a single test case
    'should be created' is the description of this test
  */
  it('should be created', () => {
    // expect() is an assertion function
    // toBeTruthy() checks that the service instance exists and is not null/undefined
    expect(service).toBeTruthy();
  });
});