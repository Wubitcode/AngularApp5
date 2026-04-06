// 🔹 Import Angular testing utilities
import { TestBed } from '@angular/core/testing'; 

// 🔹 Import the App component to test; ensure the path matches your file structure
import { AppComponent } from './app'; 

// 🔹 Describe block groups all tests for the App component
describe('App', () => {

  // 🔹 Runs before each test to configure TestBed with the App component
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent], // 🔹 Import the standalone App component
    }).compileComponents(); // 🔹 Compile the component template and CSS
  });

  // 🔹 Test case: ensures the App component instance is created successfully
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent); // 🔹 Create the component fixture
    const app = fixture.componentInstance; // 🔹 Access the component instance
    expect(app).toBeTruthy(); // 🔹 Passes if component instance exists
  });

  // 🔹 Test case: ensures the title is rendered correctly in the DOM
  it('should render title', async () => {
    const fixture = TestBed.createComponent(AppComponent); // 🔹 Create component fixture
    await fixture.whenStable(); // 🔹 Wait for async tasks to complete
    const compiled = fixture.nativeElement as HTMLElement; // 🔹 Access DOM
    expect(compiled.querySelector('h1')?.textContent)
      .toContain('Hello, AngularApp3'); // 🔹 Check that h1 contains expected title
  });
});