// Controllerlarda har safar qo‘lda res.status(...).json(...) yozmaslik va API response formatini bir xil ushlab turish uchun kerak.

export const successRes = (res, data, statusCode = 200) => {
  return res.status(statusCode).json({
    statusCode,
    message: 'success',
    data
  });
};
