import './App.css'
import { useMemo, useState } from 'react'
import Markdown from 'react-markdown' 
import { useHandleForm } from './hooks/getHandleForm.jsx'
import { handleCopy, handleDownload } from './helpers/getCopie&Download.js'
import { buildReadmeMarkdown } from './helpers/generateMarkdown.js'
import { initialForm, label, input, btnPrimary, btnSecondary, btnDelete, empty} from './constants.js'

function App() {
  const [form, setForm] = useState(initialForm)
  const [copied, setCopied] = useState(false)

  const markdown = useMemo(() => buildReadmeMarkdown(form), [form])
  const handleForm = (newForm)=>{setForm(newForm)}
  // custom hook
  const { values, functions } = useHandleForm({ handleForm })


  return (
    <>
     <div className='min-h-screen bg-slate-50'>
      <header className='p-6 flex flex-col gap-4'>
        <h1 className='text-3xl font-extrabold tracking-tight text-slate-900'>Generate your own README </h1>
        <div className='flex gap-4'>
          <button className={btnSecondary}  type='button' disabled={!markdown} onClick={() => { handleCopy({ markdown, setCopied }) }}> {copied ? '¡Copiado!' : 'Copiar'} </button>
          <button className={btnSecondary} type='button' disabled={!markdown} onClick={() => { handleDownload({ markdown }) }}>Descargar .md </button>
        </div>
      </header>
      
      <main className='mx-auto flex max-w-7xl gap-6 p-4 lg:p-6'>
        <section className='w-1/2'>
          <form className='space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm' onSubmit={functions.handleSubmit} >
            <details>
              <summary className='flex items-center border-b border-slate-300 pb-2 mb-3'>
                <p className='text-xl font-semibold'>Principal <span className='text-rose-500'>*</span></p>
                <p className='ms-auto'>⬇</p>
              </summary>
              <div>
                <label className={label} htmlFor='title'>
                  Title for the Readme <span className='text-rose-500'>*</span>
                </label>
                <input className={input} type='text' name='title' id='title' placeholder='ex: official web site for...' />
              </div>

              <div>
                <label className={label} htmlFor='description'>
                  Brief description of the project <span className='text-rose-500'>*</span>
                </label>
                <textarea className={`${input} min-h-24 resize-y`} name='description' id='description' placeholder='ex: an amazing web site for...' />
              </div>
            </details>

            <details>
              <summary className='flex items-center border-b border-slate-300 pb-2 mb-3'>
                <p className='text-xl font-semibold'>About the proyect</p>
                <p className='ms-auto'>⬇</p>
              </summary>
              <div>
                <label className={label} htmlFor='technologies'>Technologies used <span className='block'>(we get the icons from <a href='https://simpleicons.org'>https://simpleicons.org</a>, we suggest you to look out for the exact name)</span></label>
                <div className='flex gap-2'>
                  <input className={input} onChange={functions.handleTechInput} type='text' name='technologies' id='technologies' placeholder='ex: React, Tailwind...' />
                  <button className={`${btnSecondary} shrink-0`} onClick={functions.handleTechnologies} type='button'>
                    Add
                  </button>
                </div>

                {values.technologies.length > 0 ? (
                  <ul className='mt-3 flex flex-wrap gap-2'>
                    {values.technologies.map((tech) => (
                      <li key={tech} className='flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700'>
                        {tech}
                        <button className='text-blue-400 transition hover:text-rose-600' onClick={() => { functions.handleDeleteTech(tech) }} type='button'>
                          ✕
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={`${empty} mt-2`}>There's not info yet</p>
                )}
              </div>

              <div>
                <label className={label} htmlFor='features'>Features</label>
                <input className={input} onChange={functions.handleFeaInput} type='text' name='features' id='features' placeholder='ex: hero, contact form...' />

                <label className={`${label} mt-3`} htmlFor='featuresDescription'>Features description</label>
                <textarea className={`${input} resize-y`} onChange={functions.handleFeaDescInput} name='featuresDescription' id='featuresDescription' placeholder='ex: a responsive section with...' />

                <button className={`${btnSecondary} mt-2`} onClick={functions.handleFeatures} type='button'>
                  Add feature
                </button>

                {values.features.length > 0 ? (
                  <ul className='mt-3 space-y-2'>
                    {values.features.map((fea) => (
                      <li key={fea.feature} className='flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm'>
                        <span>
                          <strong className='text-slate-900'>{fea.feature}:</strong>{' '}
                          <span className='text-slate-600'>{fea.description}</span>
                        </span>
                        <button className={`${btnDelete} shrink-0`} onClick={() => { functions.handleDeleteFeature(fea.feature) }} type='button'>
                          Borrar
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={`${empty} mt-2`}>There's not info yet</p>
                )}
              </div>

              <div>
                <label className={label} htmlFor='urlDemo'>Url of demo: </label>
                <input className={input} type='text' name='urlDemo' id='urlDemo' placeholder='ex: https://myWebSite.com' />
            </div>
            </details>

            <details>
              <summary className='flex items-center border-b border-slate-300 pb-2 mb-3'>
                <p className='text-xl font-semibold'>Installation and use</p>
                <p className='ms-auto'>⬇</p>
              </summary>
              <div>
                <label className={label} htmlFor='urlGit'>Url of reository: </label>
                <input className={input} type='text' name='urlGit' id='urlGit' placeholder='ex: https://github.com/myUser/myProyect.git' />
              </div>

              <div>
                <label className={label} htmlFor='requirements'>Requirements: </label>
                <input className={input} type='text' name='requirements' id='requirements' placeholder='ex: Node.js 18 or superior' />
              </div>

              <div>
                <label className={label} htmlFor='installer'>Installer: </label>
                <select className='px-4 py-2 w-full rounded-2xl border border-slate-300' name='installer' id='installer'>
                  <option default value="">-- Choose an option --</option>
                  <option value="npm">npm</option>
                  <option value="yard">yard</option>
                  <option value="pnmp">pnmp</option>
                </select>
              </div>
            </details>

            <details>
                <summary className='flex items-center border-b border-slate-300 pb-2 mb-3'>
                  <p className='text-xl font-semibold'>Extra</p>
                  <p className='ms-auto'>⬇</p>
                </summary>
                <div>
                  <label className={label} htmlFor='profileName'>Author Name: </label>
                  <input className={input} type='text' name='profileName' id='profileName' placeholder='ex: salvaZum' />
                </div>

                <div>
                  <label className={label} htmlFor='urlProfile'>Your github url profile: </label>
                  <input className={input} type='text' name='urlProfile' id='urlProfile' placeholder='ex: https://github.com/myProfile' />
                </div>
            </details>

            <button className={btnPrimary} type='submit'>Generate README</button>
          </form>
        </section>

        <section className='sticky top-6 w-1/2 self-start'>
          <div className='rounded-2xl border border-slate-200 bg-white shadow-sm'>
            <div className='border-b border-slate-200 px-5 py-3 text-sm font-semibold text-slate-500'>
              Vista previa
            </div>
            <div className='max-h-[70vh] overflow-y-auto p-5 lg:max-h-[calc(100vh-8rem)]'>
              {markdown ? (
                <article className='prose max-w-none'>
                  <Markdown>{markdown}</Markdown>
                </article>
              ) : (
                <p className={empty}>Completá el formulario y tocá “Generate README” para ver el resultado acá.</p>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
    </>
  )
}

export default App
