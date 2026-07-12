export function asyncHandler(func) {
  return async function (req, res, next) {
    try {
      await func(req, res)
    } catch (error) {
      next(error)
    }
  }
}
