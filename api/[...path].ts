import app from '../src/worker/index'

export default {
  fetch(request: Request) {
    return app.fetch(request, process.env as never)
  },
}
