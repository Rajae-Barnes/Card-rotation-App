import { TestBed } from '@angular/core/testing';

import { CardBarnesraService } from './card-barnesra.service';

describe('CardBarnesraService', () => {
  let service: CardBarnesraService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CardBarnesraService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
