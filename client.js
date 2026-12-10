window.__ModuleLoader__.load({
  id: '@local/chat-image-actions',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useState, useRef, useEffect, useCallback, useMemo } = React

    const T = {
      layer1: 'var(--dsw-alias-bg-layer-1, #101012)',
      layer2: 'var(--dsw-alias-bg-layer-2, #1c1c1e)',
      layer3: 'var(--dsw-alias-bg-layer-3, #232325)',
      border: 'var(--dsw-alias-border-l2, rgba(128,128,128,.28))',
      borderStrong: 'var(--dsw-alias-border-l3, rgba(128,128,128,.45))',
      text: 'var(--dsw-alias-label-primary, #e8e8ea)',
      textSub: 'var(--dsw-alias-label-secondary, #9a9aa0)',
      textDim: 'var(--dsw-alias-label-tertiary, #7a7a80)',
      primary: 'var(--dsw-alias-button-primary-fill, #4c8dff)',
      primaryHover: 'var(--dsw-alias-button-primary-hover, #6ba0ff)',
      onPrimary: 'var(--dsw-alias-label-on-color, #fff)',
      hover: 'var(--dsw-alias-interactive-bg-hover, rgba(128,128,128,.18))',
      ghost: 'var(--dsw-alias-button-ghost-active-fill, rgba(128,128,128,.12))',
      error: 'var(--dsw-alias-state-error-primary, #ff453a)',
      radius: 'var(--dsw-radius-md, 12px)',
      radiusSm: 'var(--dsw-radius-sm, 8px)',
      mask: 'var(--dsw-alias-bg-mask-1, rgba(0,0,0,.62))',
    }
    const FONT = '-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif'
    const BOX_RGB = '255,59,48'
    const DRAFT_RGB = '76,141,255'
    const ZOOMS = [['fit', '适应'], ['1', '100%'], ['2', '200%']]
    const VIEWS = ['特写', '正面', '侧面', '背面']
    const ROUTE = '/chat-image-actions'

    function Icon({ kind }) {
      const base = {
        width: 15, height: 15, viewBox: '0 0 16 16', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round',
        strokeLinejoin: 'round', style: { display: 'block', flex: '0 0 auto' },
        'aria-hidden': true,
      }
      if (kind === 'edit') return h('svg', base, h('path', { d: 'M2.5 13.5l.7-3 7.3-7.3a1.6 1.6 0 0 1 2.3 2.3L5.5 12.8l-3 .7z' }))
      if (kind === 'save') return h('svg', base, [h('path', { key: 'a', d: 'M8 2.2v7.4' }), h('path', { key: 'b', d: 'M4.8 6.6L8 9.8l3.2-3.2' }), h('path', { key: 'c', d: 'M2.8 11.6v1.4a.8.8 0 0 0 .8.8h8.8a.8.8 0 0 0 .8-.8v-1.4' })])
      if (kind === 'send') return h('svg', base, h('path', { d: 'M2.4 8l11-5.2-3.4 10.6-2.3-3.8-5.3-1.6z' }))
      if (kind === 'close') return h('svg', base, [h('path', { key: 'a', d: 'M4.2 4.2l7.6 7.6' }), h('path', { key: 'b', d: 'M11.8 4.2l-7.6 7.6' })])
      if (kind === 'open') return h('svg', base, [h('rect', { key: 'a', x: 2.2, y: 2.2, width: 11.6, height: 11.6, rx: 2.4 }), h('circle', { key: 'b', cx: 5.8, cy: 5.8, r: 1.2 }), h('path', { key: 'c', d: 'M3 11.6l3.4-3.4 2.3 2.3 1.8-1.8 2.5 2.5' })])
      if (kind === 'grip') return h('svg', base, [
        h('circle', { key: 'a', cx: 6, cy: 4, r: 1 }), h('circle', { key: 'b', cx: 10, cy: 4, r: 1 }),
        h('circle', { key: 'c', cx: 6, cy: 8, r: 1 }), h('circle', { key: 'd', cx: 10, cy: 8, r: 1 }),
        h('circle', { key: 'e', cx: 6, cy: 12, r: 1 }), h('circle', { key: 'f', cx: 10, cy: 12, r: 1 }),
      ])
      return null
    }

    const S = {
      btn: {
        appearance: 'none', border: `1px solid ${T.border}`, background: T.ghost,
        color: T.text, fontSize: '12px', lineHeight: '1', padding: '6px 10px',
        borderRadius: T.radiusSm, cursor: 'pointer', fontFamily: FONT,
        display: 'inline-flex', alignItems: 'center', gap: '5px', minHeight: '28px',
      },
      mask: {
        position: 'fixed', inset: 0, background: T.mask, zIndex: 2147483000,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
      },
      modal: {
        background: T.layer2, border: `1px solid ${T.border}`, borderRadius: T.radius,
        width: 'min(1100px, 96vw)', maxHeight: '92vh', display: 'flex',
        flexDirection: 'column', overflow: 'hidden', fontFamily: FONT,
        boxShadow: '0 20px 60px rgba(0,0,0,.45)', color: T.text,
      },
      head: {
        display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px',
        borderBottom: `1px solid ${T.border}`, fontSize: '13px', flexShrink: 0,
        cursor: 'move', userSelect: 'none',
      },
      title: { fontWeight: 600, flex: '1 1 auto', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
      toolbar: { display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', flexWrap: 'wrap', flexShrink: 0 },
      chip: {
        appearance: 'none', border: `1px solid ${T.border}`, background: T.ghost,
        color: T.textSub, fontSize: '11px', lineHeight: '1', padding: '5px 9px',
        borderRadius: '999px', cursor: 'pointer', fontFamily: FONT,
      },
      chipOn: { background: T.primary, borderColor: T.primary, color: T.onPrimary },
      body: { display: 'flex', flex: '1 1 auto', minHeight: 0 },
      left: { flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column' },
      right: { flex: '0 0 300px', borderLeft: `1px solid ${T.border}`, display: 'flex', flexDirection: 'column', minHeight: 0 },
      scroller: { flex: '1 1 auto', overflow: 'auto', background: T.layer1, margin: '0 12px 12px', borderRadius: T.radiusSm, border: `1px solid ${T.border}` },
      canvasWrap: { position: 'relative', display: 'block' },
      canvas: { display: 'block', position: 'absolute', left: 0, top: 0 },
      listHead: { padding: '10px 12px 6px', color: T.textSub, fontSize: '12px', flexShrink: 0 },
      list: { flex: '1 1 auto', overflow: 'auto', padding: '0 12px', minHeight: 0 },
      row: { display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' },
      tag: {
        flex: '0 0 auto', minWidth: '22px', height: '22px', borderRadius: '6px',
        background: `rgb(${BOX_RGB})`, color: '#fff', fontSize: '11px', fontWeight: 600,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      },
      input: {
        flex: '1 1 auto', width: '100%', padding: '7px 9px', fontSize: '12px',
        borderRadius: '7px', border: `1px solid ${T.border}`, background: T.layer1,
        color: T.text, fontFamily: FONT, outline: 'none', boxSizing: 'border-box', minHeight: '30px',
      },
      iconBtn: {
        flex: '0 0 auto', appearance: 'none', border: 'none', background: 'transparent',
        color: T.textDim, cursor: 'pointer', padding: '4px', borderRadius: '5px',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      },
      foot: { padding: '10px 12px', borderTop: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 },
      status: { fontSize: '11px', color: T.textSub, flex: '1 1 auto', lineHeight: '1.45' },
      primaryBtn: { background: T.primary, borderColor: T.primary, color: T.onPrimary, fontWeight: 600 },
      disabledBtn: { opacity: .5, cursor: 'default' },
    }

    function stamp() {
      const n = new Date()
      const p = (v) => String(v).padStart(2, '0')
      return `${p(n.getMonth() + 1)}${p(n.getDate())}-${p(n.getHours())}${p(n.getMinutes())}${p(n.getSeconds())}`
    }

    function triggerDownload(href, filename) {
      const a = document.createElement('a')
      a.href = href; a.download = filename; a.rel = 'noopener'
      document.body.appendChild(a); a.click(); a.remove()
    }

    /**
     * 标注弹层。
     * initialPath 有值就直接用 Host 路由读图，不需要任何拖拽。
     */
    function Annotator({ initialPath, inputActions, fileDrag, onClose }) {
      const [url, setUrl] = useState('')
      const [name, setName] = useState(initialPath ? initialPath.split('/').pop() : '')
      const [stage, setStage] = useState(null)
      const [boxes, setBoxes] = useState([])
      const [draft, setDraft] = useState(null)
      const [note, setNote] = useState('')
      const [zoom, setZoom] = useState('fit')
      const [fitScale, setFitScale] = useState(0.2)
      const [status, setStatus] = useState('')
      const [statusKind, setStatusKind] = useState('info')
      const [dropHot, setDropHot] = useState(false)
      const [pos, setPos] = useState(null)
      const [showPrompt, setShowPrompt] = useState('')
      const moveRef = useRef(null)

      const baseRef = useRef(null)
      const overlayRef = useRef(null)
      const imageRef = useRef(null)
      const dragRef = useRef(null)
      const scrollRef = useRef(null)
      const inputRefs = useRef({})
      const objectUrls = useRef([])
      const pathRef = useRef(null)

      const say = useCallback((text, kind) => { setStatus(text); setStatusKind(kind || 'info') }, [])

      useEffect(() => () => {
        objectUrls.current.forEach((u) => { try { URL.revokeObjectURL(u) } catch (e) { /* 忽略 */ } })
      }, [])

      /** 有初始路径就直接走 Host 路由，跳过一切拖拽。 */
      useEffect(() => {
        if (!initialPath) return
        setUrl(`${ROUTE}?path=${encodeURIComponent(initialPath)}`)
      }, [initialPath])

      const acceptFile = useCallback((file) => {
        if (!file) return
        if (!/^image\//.test(file.type)) { say('只能标注图片', 'error'); return }
        const objectUrl = URL.createObjectURL(file)
        objectUrls.current.push(objectUrl)
        setName(file.name || 'image')
        setUrl(objectUrl)
        setBoxes([]); setNote(''); setStatus('')
      }, [say])

      const acceptUrl = useCallback((nextUrl, label) => {
        if (!nextUrl) return
        setUrl(nextUrl)
        setName(label || 'image')
        setBoxes([]); setNote(''); setStatus('')
      }, [])

      /** 从任意拖放数据里取图：优先官方服务，其次文件，再其次各类 URL 格式。 */
      const acceptDrop = useCallback((dataTransfer) => {
        if (!dataTransfer) return
        if (fileDrag && typeof fileDrag.read === 'function') {
          try {
            const owned = fileDrag.read(dataTransfer)
            if (owned) { acceptFile(owned); return }
          } catch (e) { /* 继续 */ }
        }
        const file = dataTransfer.files && dataTransfer.files[0]
        if (file) { acceptFile(file); return }

        const downloadUrl = dataTransfer.getData('DownloadURL')
        if (downloadUrl) {
          const parts = downloadUrl.split(':')
          const candidate = parts.length >= 3 ? parts.slice(2).join(':') : ''
          if (candidate) { acceptUrl(candidate.trim(), 'dragged'); return }
        }
        const uri = dataTransfer.getData('text/uri-list') || dataTransfer.getData('text/plain')
        if (uri && /^(https?:|blob:|data:image\/|file:)/i.test(uri.trim())) {
          acceptUrl(uri.trim().split('\n')[0], 'dragged'); return
        }
        const html = dataTransfer.getData('text/html')
        if (html) {
          const match = html.match(/<img[^>]+src=["']([^"']+)["']/i)
          if (match && match[1]) { acceptUrl(match[1], 'dragged'); return }
        }
        say('没读到图片，可以用下面的路径输入框', 'error')
      }, [acceptFile, acceptUrl, say, fileDrag])

      /** 路径载入：走 Host 路由，最可靠。 */
      const loadPath = useCallback((raw) => {
        const value = (raw || (pathRef.current && pathRef.current.value) || '').trim()
        if (!value) { say('先填一个绝对路径', 'error'); return }
        setUrl(`${ROUTE}?path=${encodeURIComponent(value)}`)
        setName(value.split('/').pop() || 'image')
        setBoxes([]); setNote(''); setStatus('')
      }, [say])

      useEffect(() => {
        if (!url) return
        const img = new Image()
        img.onload = () => {
          imageRef.current = img
          setStage({ width: img.naturalWidth, height: img.naturalHeight })
        }
        img.onerror = () => say('图片读不出来', 'error')
        img.src = url
      }, [url, say])

      /** 整个弹层监听拖放（捕获阶段，抢在宿主投放层之前）。 */
      useEffect(() => {
        const looksLikeImage = (dt) => {
          if (!dt) return false
          if (dt.files && dt.files.length) return true
          const types = Array.from(dt.types || [])
          if (types.indexOf('Files') >= 0) return true
          return types.some((t) => /image|html|uri-list|DownloadURL/i.test(t))
        }
        const onOver = (e) => {
          if (!looksLikeImage(e.dataTransfer)) return
          e.preventDefault(); e.stopPropagation()
          try { e.dataTransfer.dropEffect = 'copy' } catch (err) { /* 忽略 */ }
          setDropHot(true)
        }
        const onDropAny = (e) => {
          if (!e.dataTransfer) return
          e.preventDefault(); e.stopPropagation()
          setDropHot(false); acceptDrop(e.dataTransfer)
        }
        const onPaste = (e) => {
          const items = e.clipboardData && e.clipboardData.items
          if (!items) return
          for (let i = 0; i < items.length; i += 1) {
            const item = items[i]
            if (item.type && /^image\//.test(item.type)) {
              const file = item.getAsFile()
              if (file) { e.preventDefault(); e.stopPropagation(); acceptFile(file); return }
            }
          }
        }
        const opts = true
        document.addEventListener('dragover', onOver, opts)
        document.addEventListener('drop', onDropAny, opts)
        document.addEventListener('paste', onPaste, opts)
        return () => {
          document.removeEventListener('dragover', onOver, opts)
          document.removeEventListener('drop', onDropAny, opts)
          document.removeEventListener('paste', onPaste, opts)
        }
      }, [acceptDrop, acceptFile])

      useEffect(() => {
        const node = inputRefs.current
        const keys = Object.keys(node)
        if (!keys.length) return
        const last = node['b' + (keys.length - 1)]
        if (last && document.activeElement !== last) {
          try { last.focus({ preventScroll: true }) } catch (e) { last.focus() }
          if (last.scrollIntoView) last.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
        }
      }, [boxes.length])

      const scale = zoom === 'fit' ? fitScale : Number(zoom)
      const dw = stage ? Math.round(stage.width * scale) : 0
      const dh = stage ? Math.round(stage.height * scale) : 0

      useEffect(() => {
        if (!stage || !scrollRef.current) return
        const avail = scrollRef.current.clientWidth - 4
        setFitScale(avail > 0 ? Math.min(1, avail / stage.width) : 0.2)
      }, [stage])

      useEffect(() => {
        const c = baseRef.current
        const img = imageRef.current
        if (!c || !img || !stage) return
        c.width = stage.width; c.height = stage.height
        const g = c.getContext('2d')
        if (!g) return
        g.clearRect(0, 0, c.width, c.height)
        g.drawImage(img, 0, 0)
      }, [stage, url])

      useEffect(() => {
        const c = overlayRef.current
        if (!c || !stage) return
        c.width = stage.width; c.height = stage.height
        const g = c.getContext('2d')
        if (!g) return
        g.clearRect(0, 0, c.width, c.height)
        const draw = (box, rgb, label, dashed) => {
          g.fillStyle = `rgba(${rgb},.22)`
          g.fillRect(box.x, box.y, box.w, box.h)
          g.strokeStyle = `rgb(${rgb})`
          g.lineWidth = Math.max(2.5, stage.width / 420)
          if (dashed) g.setLineDash([12, 8])
          g.strokeRect(box.x, box.y, box.w, box.h)
          g.setLineDash([])
          g.strokeStyle = 'rgba(255,255,255,.85)'
          g.lineWidth = Math.max(1, stage.width / 1400)
          g.strokeRect(box.x, box.y, box.w, box.h)
          const font = Math.max(20, Math.round(stage.width / 55))
          g.font = `600 ${font}px ${FONT}`
          const text = String(label)
          const w = g.measureText(text).width + 18
          const top = Math.max(0, box.y - font - 12)
          g.fillStyle = `rgb(${rgb})`
          g.fillRect(box.x, top, w, font + 12)
          g.fillStyle = '#fff'
          g.fillText(text, box.x + 9, top + font + 3)
        }
        boxes.forEach((b, i) => draw(b, BOX_RGB, i + 1, false))
        if (draft) draw(draft, DRAFT_RGB, boxes.length + 1, true)
      }, [boxes, draft, stage])

      /** 窗口拖动：整个标题栏都能拖，且监听在 document 上，避免被子元素吃掉。 */
      const onHeadDown = useCallback((e) => {
        if (e.button !== undefined && e.button !== 0) return
        if (e.target && e.target.closest && e.target.closest('button')) return
        const modal = e.currentTarget.closest('[data-cia-modal]')
        if (!modal) return
        e.preventDefault(); e.stopPropagation()
        const rect = modal.getBoundingClientRect()
        moveRef.current = { dx: e.clientX - rect.left, dy: e.clientY - rect.top }
        setPos({ x: rect.left, y: rect.top })
      }, [])

      useEffect(() => {
        const onMove = (e) => {
          const m = moveRef.current
          if (!m) return
          e.preventDefault()
          setPos({
            x: Math.min(Math.max(e.clientX - m.dx, 0), window.innerWidth - 120),
            y: Math.min(Math.max(e.clientY - m.dy, 0), window.innerHeight - 80),
          })
        }
        const onUp = () => { moveRef.current = null }
        document.addEventListener('mousemove', onMove, true)
        document.addEventListener('mouseup', onUp, true)
        return () => {
          document.removeEventListener('mousemove', onMove, true)
          document.removeEventListener('mouseup', onUp, true)
        }
      }, [])

      const toPoint = useCallback((e) => {
        const c = overlayRef.current
        if (!c) return { x: 0, y: 0 }
        const r = c.getBoundingClientRect()
        return {
          x: Math.round((e.clientX - r.left) * c.width / r.width),
          y: Math.round((e.clientY - r.top) * c.height / r.height),
        }
      }, [])

      const onDown = useCallback((e) => {
        if (e.button !== undefined && e.button !== 0) return
        e.preventDefault()
        try { e.currentTarget.setPointerCapture(e.pointerId) } catch (err) { /* 忽略 */ }
        const pt = toPoint(e)
        dragRef.current = { x0: pt.x, y0: pt.y }
        setDraft({ x: pt.x, y: pt.y, w: 0, h: 0 })
      }, [toPoint])

      const onMove = useCallback((e) => {
        const s = dragRef.current
        if (!s) return
        const pt = toPoint(e)
        setDraft({
          x: Math.min(s.x0, pt.x), y: Math.min(s.y0, pt.y),
          w: Math.abs(pt.x - s.x0), h: Math.abs(pt.y - s.y0),
        })
      }, [toPoint])

      const onUp = useCallback(() => {
        if (!dragRef.current) return
        dragRef.current = null
        setDraft((cur) => {
          if (cur && cur.w > 4 && cur.h > 4) {
            setBoxes((prev) => [...prev, { ...cur, note: '' }])
          }
          return null
        })
      }, [])

      const emptyCount = useMemo(() => boxes.filter((b) => !b.note.trim()).length, [boxes])

      const buildPrompt = useCallback(() => {
        const pct = (v, t) => (v / t * 100).toFixed(2) + '%'
        const head = `按选区修改这张图（${name || '图片'}，原图 ${stage.width}×${stage.height}）：`
        const lines = boxes.map((b, i) =>
          `- 框${i + 1}：x ${b.x}, y ${b.y}, ${b.w}×${b.h}px ` +
          `(${pct(b.x, stage.width)}, ${pct(b.y, stage.height)}) → ${b.note.trim()}`)
        const tail = note.trim() ? `\n补充：${note.trim()}` : ''
        return `${head}\n${lines.join('\n')}${tail}\n只改框内区域，其余像素保持不变，输出同尺寸。`
      }, [boxes, note, stage, name])

      const send = useCallback(() => {
        if (!stage) { say('先载入一张图片', 'error'); return }
        if (boxes.length === 0) { say('先在图上框出要改的位置', 'error'); return }
        if (emptyCount > 0) { say(`还有 ${emptyCount} 处没写改法`, 'error'); return }
        const prompt = buildPrompt()
        if (inputActions) {
          try {
            inputActions.setDraft(prompt)
            setTimeout(() => { try { inputActions.submit() } catch (e) { say('提交失败', 'error') } }, 60)
            onClose(); return
          } catch (e) { say('发送失败，改为复制', 'error') }
        }
        try {
          navigator.clipboard.writeText(prompt)
          setShowPrompt(prompt)
          say('指令已复制，粘贴到输入框发送')
        } catch (e) {
          setShowPrompt(prompt); say('请手动复制下面的指令')
        }
      }, [stage, boxes, emptyCount, buildPrompt, inputActions, onClose, say])

      const saveAnnotated = useCallback(() => {
        if (!baseRef.current || !overlayRef.current || !stage) return
        const m = document.createElement('canvas')
        m.width = stage.width; m.height = stage.height
        const g = m.getContext('2d')
        if (!g) return
        g.drawImage(baseRef.current, 0, 0)
        g.drawImage(overlayRef.current, 0, 0)
        triggerDownload(m.toDataURL('image/png'), `标注稿-${stamp()}.png`)
        say('标注稿已保存')
      }, [stage, say])

      useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose() } }
        window.addEventListener('keydown', onKey, true)
        return () => window.removeEventListener('keydown', onKey, true)
      }, [onClose])

      const btn = (label, icon, primary, onClick, disabled) => h('button', {
        type: 'button', disabled: Boolean(disabled),
        style: { ...S.btn, ...(primary ? S.primaryBtn : {}), ...(disabled ? S.disabledBtn : {}) },
        onClick: (e) => { e.stopPropagation(); if (!disabled) onClick() },
      }, [h(Icon, { key: 'i', kind: icon }), h('span', { key: 't' }, label)])

      const left = h('div', { style: S.left }, url ? [
        h('div', { key: 'tb', style: S.toolbar }, [
          ...ZOOMS.map(([k, label]) => h('button', {
            key: k, type: 'button',
            style: { ...S.chip, ...(zoom === k ? S.chipOn : {}) },
            onClick: (e) => { e.stopPropagation(); setZoom(k) },
          }, label)),
          h('span', { key: 'gap', style: { flex: '1 1 auto' } }),
          ...VIEWS.map((label, i) => h('button', {
            key: label, type: 'button', style: S.chip,
            onClick: (e) => {
              e.stopPropagation(); setZoom('2')
              const s2 = scrollRef.current
              if (s2) { s2.scrollLeft = s2.scrollWidth * (i / 4); s2.scrollTop = 0 }
            },
          }, `${i + 1} ${label}`)),
        ]),
        h('div', { key: 'sc', ref: scrollRef, style: S.scroller }, h('div', {
          style: { ...S.canvasWrap, width: dw || 1, height: dh || 1 },
        }, [
          h('canvas', { key: 'b', ref: baseRef, style: { ...S.canvas, width: dw, height: dh } }),
          h('canvas', {
            key: 'o', ref: overlayRef, role: 'application',
            'aria-label': '按住拖动可框选要修改的位置',
            style: { ...S.canvas, width: dw, height: dh, cursor: 'crosshair', touchAction: 'none' },
            onPointerDown: onDown, onPointerMove: onMove,
            onPointerUp: onUp, onPointerCancel: onUp,
          }),
        ])),
      ] : [
        h('div', {
          key: 'empty',
          style: {
            flex: '1 1 auto', display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: '14px',
            padding: '32px', color: T.textSub, fontSize: '13px',
            border: `1.5px dashed ${dropHot ? T.primary : T.borderStrong}`,
            borderRadius: T.radiusSm, margin: '12px',
          },
        }, [
          h('div', { key: 'a' }, dropHot ? '松手放到这里' : '把图片拖进这个窗口'),
          h('div', { key: 'b', style: { fontSize: '11px', color: T.textDim } }, '或⌘V 粘贴 · 或在下面填绝对路径'),
        ]),
        h('div', { key: 'path', style: { padding: '0 12px 12px', display: 'flex', gap: '6px' } }, [
          h('input', {
            key: 'i', ref: (n) => { pathRef.current = n },
            placeholder: '/Users/desk/Desktop/图片.jpg',
            onKeyDown: (e) => { if (e.key === 'Enter') loadPath() },
            style: { ...S.input },
          }),
          h('button', {
            key: 'b', type: 'button', style: S.btn,
            onClick: (e) => { e.stopPropagation(); loadPath() },
          }, '载入'),
        ]),
      ])

      const right = h('div', { style: S.right }, [
        h('div', { key: 'lh', style: S.listHead },
          boxes.length === 0 ? '框选后在这里写改法' : `已框 ${boxes.length} 处`),
        h('div', { key: 'ls', style: S.list }, boxes.map((b, i) => h('div', { key: i, style: S.row }, [
          h('span', { style: S.tag }, String(i + 1)),
          h('input', {
            ref: (n) => { if (n) inputRefs.current['b' + i] = n },
            value: b.note, placeholder: '这一块要改成什么？',
            onChange: (e) => setBoxes((prev) => prev.map((x, j) => j === i ? { ...x, note: e.target.value } : x)),
            onClick: (e) => e.stopPropagation(),
            style: { ...S.input, borderColor: b.note.trim() ? T.border : T.error },
          }),
          h('button', {
            type: 'button', style: S.iconBtn, title: `删除第 ${i + 1} 处`,
            'aria-label': `删除第 ${i + 1} 处标注`,
            onClick: (e) => { e.stopPropagation(); setBoxes((prev) => prev.filter((x, j) => j !== i)) },
          }, h(Icon, { kind: 'close' })),
        ]))),
        h('input', {
          key: 'note', value: note, placeholder: '整体补充说明（可留空）',
          onChange: (e) => setNote(e.target.value),
          onClick: (e) => e.stopPropagation(),
          style: { ...S.input, margin: '0 12px 10px', width: 'calc(100% - 24px)' },
        }),
      ])

      return h('div', {
        style: S.mask,
        onMouseDown: (e) => { if (e.target === e.currentTarget && !moveRef.current) onClose() },
      }, h('div', {
        style: pos
          ? { ...S.modal, position: 'fixed', left: pos.x, top: pos.y, margin: 0, maxHeight: 'calc(100vh - 24px)' }
          : S.modal,
        'data-cia-modal': '1',
        role: 'dialog', 'aria-modal': 'true', 'aria-label': '标注改图',
      }, [
        h('div', {
          key: 'h', style: S.head,
          onMouseDown: onHeadDown,
          onDoubleClick: () => setPos(null),
          title: '按住可拖动窗口，双击复位',
        }, [
          h('span', { key: 'g', style: { color: T.textDim, display: 'inline-flex' } }, h(Icon, { kind: 'grip' })),
          h('span', { key: 't', style: S.title }, name || '标注改图'),
          h('span', { key: 'n', style: { color: T.textDim, fontSize: '12px', flex: '0 0 auto' } },
            stage ? `${stage.width}×${stage.height}` : ''),
          h('button', {
            key: 'c', type: 'button', style: S.iconBtn, title: '关闭', 'aria-label': '关闭',
            onClick: (e) => { e.stopPropagation(); onClose() },
          }, h(Icon, { kind: 'close' })),
        ]),
        h('div', { key: 'b', style: S.body }, [left, right]),
        showPrompt ? h('div', {
          key: 'p',
          style: {
            margin: '0 12px 10px', padding: '8px 10px', background: T.layer1,
            border: `1px solid ${T.border}`, borderRadius: T.radiusSm,
            fontSize: '11px', fontFamily: 'ui-monospace, monospace',
            whiteSpace: 'pre-wrap', maxHeight: '140px', overflow: 'auto', lineHeight: '1.5',
          },
        }, showPrompt) : null,
        h('div', { key: 'f', style: S.foot }, [
          h('span', { key: 's', style: { ...S.status, color: statusKind === 'error' ? T.error : T.textSub } }, status),
          btn('保存标注稿', 'save', false, saveAnnotated, !stage || boxes.length === 0),
          btn(emptyCount > 0 ? `请填 ${emptyCount} 处` : '发送修改', 'send', true, send,
            !stage || boxes.length === 0 || emptyCount > 0),
        ]),
      ]))
    }

    /** 侧边栏图片预览头部：直接带绝对路径，点一下就进标注。 */
    function PreviewAction({ absolutePath, inputActions }) {
      const [open, setOpen] = useState(false)
      const [hover, setHover] = useState(false)
      if (!absolutePath || !/\.(png|jpe?g|webp|gif|bmp)$/i.test(absolutePath)) return null
      return h(React.Fragment, null, [
        h('button', {
          key: 'btn', type: 'button', title: '标注这张图让 AI 修改', 'aria-label': '标注改图',
          style: {
            ...S.btn,
            ...(hover ? { background: T.hover, borderColor: T.borderStrong } : {}),
          },
          onMouseEnter: () => setHover(true),
          onMouseLeave: () => setHover(false),
          onClick: (e) => { e.stopPropagation(); e.preventDefault(); setOpen(true) },
        }, [h(Icon, { key: 'i', kind: 'edit' }), h('span', { key: 't' }, '改图')]),
        open ? h(Annotator, {
          key: 'modal', initialPath: absolutePath, inputActions, onClose: () => setOpen(false),
        }) : null,
      ])
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        // 唯一入口：侧边栏图片预览头部。预览自带绝对路径，无需拖拽或上传。
        ctx.slots.inject('sidebar.right.tab.document.actions', () => ctx.slots.register({
          name: 'sidebar.right.tab.document.actions',
          id: 'chat-image-actions',
          order: 100,
        }, PreviewAction))
      },
    }
  },
})
