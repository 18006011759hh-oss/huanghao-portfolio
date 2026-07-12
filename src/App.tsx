import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/Layout'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'

function ScrollHandler() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 0)
    else window.scrollTo(0, 0)
  }, [location])
  return null
}

export default function App() {
  return <Layout><ScrollHandler/><Routes><Route path="/" element={<Home/>}/><Route path="/projects/:slug" element={<ProjectDetail/>}/><Route path="*" element={<Home/>}/></Routes></Layout>
}
