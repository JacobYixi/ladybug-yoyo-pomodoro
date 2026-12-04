import { createRequire } from 'node:module'

export const inject = ['webServer']

const require = createRequire(import.meta.url)
const { version: PLUGIN_VERSION } = require('./package.json')

const ROUTE = '/dsh-yoyo'
const API_VERSION = 1
const TOTAL_MS = 25 * 60 * 1000
const TICK_MS = 250
const MAX_BODY_BYTES = 16 * 1024

const JSON_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
}

function send(res, status, body) {
  if (res.headersSent) return
  res.writeHead(status, JSON_HEADERS)
  res.end(JSON.stringify(body))
}

function createTimer() {
  const timer = {
    phase: 'idle',
    totalMs: TOTAL_MS,
    remainingMs: TOTAL_MS,
    deadlineMs: null,
    rounds: 0,
    updatedAt: Date.now(),
  }

  function expireIfNeeded() {
    if (timer.phase !== 'running' || timer.deadlineMs === null) return false
    if (timer.deadlineMs - Date.now() > 0) return false
    timer.phase = 'done'
    timer.remainingMs = 0
    timer.deadlineMs = null
    timer.rounds += 1
    timer.updatedAt = Date.now()
    return true
  }

  function snapshot() {
    expireIfNeeded()
    const remainingMs = timer.phase === 'running' && timer.deadlineMs !== null
      ? Math.max(0, timer.deadlineMs - Date.now())
      : timer.remainingMs
    return {
      phase: timer.phase,
      totalMs: timer.totalMs,
      remainingMs,
      rounds: timer.rounds,
      deadlineMs: timer.deadlineMs,
    }
  }

  function applyIntent(type) {
    expireIfNeeded()
    if (type === 'start') {
      if (timer.phase !== 'idle' && timer.phase !== 'done') return snapshot()
      timer.deadlineMs = Date.now() + timer.totalMs
      timer.remainingMs = timer.totalMs
      timer.phase = 'running'
      timer.updatedAt = Date.now()
      return snapshot()
    }
    if (type === 'pause') {
      if (timer.phase !== 'running') return snapshot()
      timer.remainingMs = Math.max(0, timer.deadlineMs - Date.now())
      timer.deadlineMs = null
      timer.phase = 'paused'
      timer.updatedAt = Date.now()
      return snapshot()
    }
    if (type === 'resume') {
      if (timer.phase !== 'paused') return snapshot()
      timer.deadlineMs = Date.now() + timer.remainingMs
      timer.phase = 'running'
      timer.updatedAt = Date.now()
      return snapshot()
    }
    if (type === 'reset') {
      timer.phase = 'idle'
      timer.remainingMs = timer.totalMs
      timer.deadlineMs = null
      timer.updatedAt = Date.now()
      return snapshot()
    }
    return null
  }

  return { timer, expireIfNeeded, snapshot, applyIntent }
}

async function readJson(req) {
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    total += chunk.length
    if (total > MAX_BODY_BYTES) throw new Error('body too large')
    chunks.push(chunk)
  }
  const text = Buffer.concat(chunks).toString('utf8')
  return JSON.parse(text || '{}')
}

function createHandler(store) {
  return async (req, res) => {
    try {
      const method = req.method || 'GET'
      const url = new URL(req.url ?? '/', 'http://localhost')
      const path = url.pathname

      if (method === 'GET' && path === `${ROUTE}/ping`) {
        send(res, 200, { ok: true, name: 'dsh-yoyo', apiVersion: API_VERSION, pluginVersion: PLUGIN_VERSION })
        return
      }

      if (method === 'GET' && path === `${ROUTE}/state`) {
        store.expireIfNeeded()
        send(res, 200, { ok: true, serverNow: Date.now(), state: store.snapshot() })
        return
      }

      if (method === 'POST' && path === `${ROUTE}/intent`) {
        let body
        try {
          body = await readJson(req)
        } catch {
          send(res, 400, { ok: false, error: 'invalid json' })
          return
        }
        const type = body && typeof body.type === 'string' ? body.type : ''
        if (!['start', 'pause', 'resume', 'reset'].includes(type)) {
          send(res, 400, { ok: false, error: 'unknown intent' })
          return
        }
        const next = store.applyIntent(type)
        if (!next) {
          send(res, 400, { ok: false, error: 'unknown intent' })
          return
        }
        send(res, 200, { ok: true, serverNow: Date.now(), state: next })
        return
      }

      send(res, 404, { ok: false, error: 'not found' })
    } catch {
      send(res, 500, { ok: false, error: 'internal error' })
    }
  }
}

/**
 * Host half of the Ladybug Yoyo Pomodoro.
 *
 * The timer lives in the host process, so a page refresh or a second window can
 * re-adopt the same countdown. The widget itself stays a dumb display while
 * this route is reachable.
 */
export function apply(ctx) {
  const store = createTimer()

  ctx.effect(
    () => {
      const disposeRoute = ctx.webServer.register({
        kind: 'prefix',
        path: ROUTE,
        handler: createHandler(store),
      })
      const interval = setInterval(() => store.expireIfNeeded(), TICK_MS)
      return () => {
        clearInterval(interval)
        if (typeof disposeRoute === 'function') disposeRoute()
      }
    },
    'ladybug-yoyo-pomodoro: host clock',
  )
}
