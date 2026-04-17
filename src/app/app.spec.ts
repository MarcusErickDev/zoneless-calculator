import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { Title } from '@angular/platform-browser';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should render router-outlet', () => {
    //Todo
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;

    const routerOulet = compiled.querySelector('router-outlet');
    console.log(routerOulet);
    expect(routerOulet).toBeTruthy();

  });

  it('should render router-outlet with css clases', () => {
    //Todo
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;

    const divElement = compiled.querySelector('div');
    const mostHaveClases = 'min-w-screen min-h-screen bg-slate-600 flex items-center justify-center px-5 py-5'.split(' ')
    console.log(mostHaveClases);

    divElement?.classList.forEach( className => {
      expect(mostHaveClases).toContain(className);
    })

    // expect(divElement?.classList.value).toBe(mostHaveClases)
  });

  it('====== should render buy me a beer link ======', () => {
    //Todo
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;

    const ancor = compiled.querySelector('a');
    // console.log('ancor', ancor?.attributes);
    expect(ancor).toBeTruthy();

    const ancorLink = ancor?.href;
    console.log('ancorLink', ancor?.getAttribute('href'));
    const ancorTitle = ancor?.title;
    console.log('ancorTitle', ancor?.getAttribute('title'));
    const ancorTarget = ancor?.target;
    console.log('ancor', ancor?.getAttribute('target'));
    const link = 'https://www.buymeacoffee.com/scottwindon';

    expect(ancorLink).toBe(ancor?.getAttribute('href'));
    expect(ancorTitle).toBe(ancor?.getAttribute('title'));
    expect(ancorTarget).toBe(ancor?.getAttribute('target'));

  });

  // it('should be 4', () => {
  //   //Arrange
  //   const num1 = 1;
  //   const num2 = 3;
  //   //Act
  //   const result = num1 + num2;
  //   //Assert

  //   expect(result).toBe(4);
  // })

  // it('should create the app', () => {
  //   const fixture = TestBed.createComponent(App);
  //   const app = fixture.componentInstance;
  //   const compiled = fixture.nativeElement as HTMLElement;
  //   console.log(app.subtitle);
  //   console.log(compiled.innerHTML);

  //   expect(app).toBeTruthy();
  // });

  // it('should render title', async () => {
  //   const fixture = TestBed.createComponent(App);
  //   await fixture.whenStable();
  //   const compiled = fixture.nativeElement as HTMLElement;
  //   expect(compiled.querySelector('h1')?.textContent).toContain('Hello, zoneless-calculator');
  // });
});
