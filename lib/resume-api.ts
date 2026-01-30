import axios from 'axios'
import { ResumeData } from './resume-storage'

const getAuthHeader = () => {
    const token = localStorage.getItem('auth-token')
    return { Authorization: `Bearer ${token}` }
}

export async function fetchResumes() {
    const { data } = await axios.get('/api/resumes', {
        headers: getAuthHeader()
    })
    return data
}

export async function createResume(payload: { title: string; data: any; templateId: string }) {
    const { data } = await axios.post('/api/resumes', payload, {
        headers: getAuthHeader()
    })
    return data
}

export async function updateResumeApi(id: string, resumeData: Partial<ResumeData>) {
    const { data } = await axios.put(`/api/resumes/${id}`, resumeData, {
        headers: getAuthHeader()
    })
    return data
}

export async function deleteResumeApi(id: string) {
    const { data } = await axios.delete(`/api/resumes/${id}`, {
        headers: getAuthHeader()
    })
    return data
}

export async function getResumeApi(id: string) {
    const { data } = await axios.get(`/api/resumes/${id}`, {
        headers: getAuthHeader()
    })
    return data
}
