const API_URL = 'http://localhost:5000/api/resume'

export interface ResumeData {
  name: string
  email: string
  phone: string
  summary: string
  experience: string
  education: string
  skills: string
}

export const resumeService = {
  async createResume(data: ResumeData) {
    const response = await fetch(`${API_URL}/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    })
    return response.json()
  },

  async getResumes() {
    const response = await fetch(`${API_URL}`, {
      credentials: 'include',
    })
    return response.json()
  },

  async getResume(id: string) {
    const response = await fetch(`${API_URL}/${id}`, {
      credentials: 'include',
    })
    return response.json()
  },

  async updateResume(id: string, data: Partial<ResumeData>) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    })
    return response.json()
  },

  async deleteResume(id: string) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    })
    return response.json()
  },
}
