// Os links de compartilhamento ficam no catálogo. A conversão só ocorre na exibição.
window.driveImages = (() => {
  function urls(link) {
    if (typeof link !== 'string' || /\s/.test(link)) return []
    let url
    try { url = new URL(link) } catch { return [] }
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return []
    let id
    if (url.hostname === 'drive.google.com') {
      id = url.pathname.match(/^\/file\/(?:u\/\d+\/)?d\/([\w-]+)(?:\/(?:view|preview|edit))?\/?$/)?.[1]
      if (/^\/(?:open|uc|thumbnail)\/?$/.test(url.pathname)) id = url.searchParams.get('id')
    } else if (url.hostname === 'lh3.googleusercontent.com') {
      id = url.pathname.match(/^\/d\/([\w-]+)(?:=[\w-]+)?$/)?.[1]
    }
    if (!id || !/^[\w-]{10,}$/.test(id)) return []
    const key = url.searchParams.get('resourcekey')
    const extra = key ? '&resourcekey=' + encodeURIComponent(key) : ''
    return [
      'https://drive.google.com/thumbnail?id=' + id + '&sz=w1600' + extra,
      'https://lh3.googleusercontent.com/d/' + id + '=w1600' + (extra ? '?' + extra.slice(1) : '')
    ]
  }
  function load(img, link, failed, loaded) {
    const sources = urls(link)
    img.referrerPolicy = 'no-referrer'
    img.onload = () => loaded?.(img.src)
    function next() {
      if (sources.length) img.src = sources.shift()
      else {
        img.onerror = null
        failed()
      }
    }
    img.onerror = next
    next()
  }
  return { valid: link => urls(link).length > 0, load }
})()
