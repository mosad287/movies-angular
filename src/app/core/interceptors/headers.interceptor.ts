import { HttpInterceptorFn } from '@angular/common/http';

export const headersInterceptor: HttpInterceptorFn = (req, next) => {
  req = req.clone({
    setHeaders: {
      accept: 'application/json',
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwOTllN2E2MGM4MmZmODA1MWUwZDZhNmNhYWFkYTdjMSIsIm5iZiI6MTcxNzc4MTYxOS43MzQwMDAyLCJzdWIiOiI2NjYzNDQ3M2IxMTAzYzgwZjk1MDNmODAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.82V-pW2gsYCUGheFJ5l3LDncSucu5PV6n0cS2PYx6H0',
    },
  });

  return next(req);
};
