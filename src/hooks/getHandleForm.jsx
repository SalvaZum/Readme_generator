import { useState } from 'react'

export function useHandleForm({ handleForm }){
  const [techInput, setTechInput] = useState('')
  const [technologies, setTechnologies] = useState([])

  const [feaInput, setFeaInput] = useState('')
  const [feaDescInput, setFeaDescInput] = useState('')
  const [features, setFeatures] = useState([])

  // manejar listas technologies
  const handleFeaInput = (e)=>{setFeaInput(e.target.value)}
  const handleFeaDescInput = (e)=>{setFeaDescInput(e.target.value)}
  const handleFeatures = ()=>{
    const newInput = feaInput.trim()
    const newDesInput = feaDescInput.trim()
    if(!newInput || !newDesInput) return
    setFeatures((prev)=>([...prev, {feature: newInput, description: newDesInput}]))
  }
  const handleDeleteFeature = (featureToDelete)=>{
    const newFeature = features.filter(fea => fea.feature !== featureToDelete)
    setFeatures(newFeature)
  }
  // manejar listas technologies
  const handleTechInput = (e)=>{setTechInput(e.target.value)}
  const handleTechnologies = ()=>{ 
    const newInput = techInput.trim()
    if(!newInput || technologies.includes(newInput)) return
    setTechnologies((prev)=>[...prev, newInput])
  }
  const handleDeleteTech = (techToDelete)=>{
    const newTech = technologies.filter(tech => tech !== techToDelete)
    setTechnologies(newTech)
  }
  // actualizar formulario 
  const handleSubmit = (e)=>{
    e.preventDefault();

    const newForm = new FormData(e.currentTarget)
    const title = newForm.get('title')
    const description = newForm.get('description')
    if (!title || !description) return

    const newData = {
      title,
      description,
      technologies,
      features,
      urlDemo: newForm.get('urlDemo'),
      urlGit: newForm.get('urlGit'),
      installer: newForm.get('installer'),
      requirements: newForm.get('requirements'),
      urlProfile: newForm.get('urlProfile'),
      profileName: newForm.get('profileName')
    }
    handleForm(newData)
  }

  return {
    values: {
      technologies,
      features
    },
    functions: {
      handleTechInput, 
      handleTechnologies, 
      handleDeleteTech, 
      handleFeaInput, 
      handleFeaDescInput, 
      handleFeatures, 
      handleDeleteFeature, 
      handleSubmit
    }
  }
} 