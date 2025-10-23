import { TestBed } from '@angular/core/testing';

import { Plantel } from './plantel';

describe('Plantel', () => {
  let service: Plantel;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Plantel);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
