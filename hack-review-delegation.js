const sendJson = (response, statusCode, payload) => {
  response.statusCode = statusCode
  response.setHeader('Content-Type', 'application/json')
  response.end(JSON.stringify(payload))
}

/**
 * Temporary noop route kept for backwards compatibility until the workflow
 * stops calling /api/disable-review-delegation.
 */
const addDisableReviewDelegationRoute = (robot, addHandler) => {
  addHandler(async (request, response) => {
    const url = new URL(request.url, 'http://localhost')

    if (request.method !== 'POST' || url.pathname !== '/api/disable-review-delegation') {
      return
    }

    robot.log.info('POST /api/disable-review-delegation is a noop; review delegation is no longer managed by safe-settings')
    return sendJson(response, 200, { message: 'Review delegation disabled (noop)' })
  })
}

module.exports = {
  addDisableReviewDelegationRoute
}
