const globalErrorHandler = (err, req, res, next) => {
  const isDev = process.env.NODE_ENV === "development"

  isDev && console.dir(err)

  // For Unknown error
  return res.status(500).json({
    success: false,
    code: "INTERNAL_ERROR",
    message: err.message,
  })
}

export default globalErrorHandler
