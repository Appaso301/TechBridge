import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { VisitorCounterService } from './visitor-counter.service';

describe('VisitorCounterService', () => {
  let service: VisitorCounterService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [VisitorCounterService]
    });
    service = TestBed.inject(VisitorCounterService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('records a page view and returns the shared count', () => {
    let count: number | undefined;
    service.recordPageView().subscribe(value => count = value);

    const request = httpTestingController.expectOne('/api/visits');
    expect(request.request.method).toBe('POST');
    request.flush({ count: 27 });

    expect(count).toBe(27);
  });

  it('rejects invalid counter responses instead of displaying a fabricated total', () => {
    let error: Error | undefined;
    service.recordPageView().subscribe({ error: value => error = value });

    httpTestingController.expectOne('/api/visits').flush({ count: -1 });

    expect(error?.message).toContain('invalid count');
  });
});
