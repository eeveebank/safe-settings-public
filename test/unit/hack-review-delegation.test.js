const { addDisableReviewDelegationRoute } = require('../../hack-review-delegation')

describe('addDisableReviewDelegationRoute', () => {
  let handler
  let robot
  let response

  beforeEach(() => {
    robot = {
      auth: jest.fn(),
      log: {
        info: jest.fn(),
        error: jest.fn()
      }
    }
    response = {
      statusCode: null,
      setHeader: jest.fn(),
      end: jest.fn()
    }
    addDisableReviewDelegationRoute(robot, (fn) => {
      handler = fn
    })
  })

  it('responds 200 as a noop for POST /api/disable-review-delegation', async () => {
    await handler({ method: 'POST', url: '/api/disable-review-delegation' }, response)

    expect(robot.auth).not.toHaveBeenCalled()
    expect(response.statusCode).toBe(200)
    expect(response.setHeader).toHaveBeenCalledWith('Content-Type', 'application/json')
    expect(JSON.parse(response.end.mock.calls[0][0])).toEqual({
      message: 'Review delegation disabled (noop)'
    })
  })

  it('ignores non-matching requests', async () => {
    await handler({ method: 'GET', url: '/api/disable-review-delegation' }, response)
    await handler({ method: 'POST', url: '/api/other' }, response)

    expect(response.end).not.toHaveBeenCalled()
  })
})
