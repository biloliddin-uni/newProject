// Qisqasi: controllerlarda har safar qo‘lda res.status(...).json(...) yozmaslik va API response formatini bir xil ushlab turish uchun kerak.

export class ApiError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}
