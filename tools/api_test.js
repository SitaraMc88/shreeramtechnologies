(async () => {
  const base = 'http://localhost:5001/api'
  const admin = { email: 'admin@sriramtech.com', password: 'SecurePass123' }
  try {
    // Login
    let res = await fetch(`${base}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(admin)
    })
    const login = await res.json()
    if (!res.ok) throw new Error(JSON.stringify(login))
    const token = login.token
    console.log('Login successful, token length:', token?.length)

    const authHeaders = { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }

    // Update settings
    const newSettings = {
      heroTitle: 'Fast WiFi & Smart Security Solutions',
      heroDescription: 'Professional WiFi, networking & CCTV installation for homes, offices, shops and commercial buildings.',
      customersCount: 999,
      happyCustomersCount: 888,
      completedProjectsCount: 77
    }
    res = await fetch(`${base}/settings`, { method: 'PUT', headers: authHeaders, body: JSON.stringify(newSettings) })
    const updated = await res.json()
    if (!res.ok) throw new Error('Settings update failed: ' + JSON.stringify(updated))
    console.log('Settings updated:', { id: updated._id })

    // Create sample review
    const sampleReview = { name: 'API Tester', role: 'QA', rating: 5, message: 'Automated review created by script.' }
    res = await fetch(`${base}/reviews`, { method: 'POST', headers: authHeaders, body: JSON.stringify(sampleReview) })
    const createdReview = await res.json()
    if (!res.ok) throw new Error('Create review failed: ' + JSON.stringify(createdReview))
    console.log('Created review id:', createdReview._id)

    // Create sample video
    const sampleVideo = { title: 'API Demo Video', url: 'https://www.youtube.com/embed/3fumBcKC6RE', thumbnail: '' }
    res = await fetch(`${base}/videos`, { method: 'POST', headers: authHeaders, body: JSON.stringify(sampleVideo) })
    const createdVideo = await res.json()
    if (!res.ok) throw new Error('Create video failed: ' + JSON.stringify(createdVideo))
    console.log('Created video id:', createdVideo._id)

    console.log('All API actions completed successfully.')
  } catch (err) {
    console.error('Error in api_test:', err)
    process.exitCode = 1
  }
})()
