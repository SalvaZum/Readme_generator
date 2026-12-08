import * as icons from 'simple-icons'
 
const ALL_ICONS = Object.values(icons).filter(
  (item) => item && typeof item === 'object' && 'slug' in item && 'title' in item
)

const normalize = (str) =>
  str
    .trim()
    .toLowerCase()
    .replace(/\./g, 'dot')
    .replace(/\+/g, 'plus')
    .replace(/[^a-z0-9]/g, '')

function findIcon(input) {
  const target = normalize(input)
  if (!target) return null

  return (
    ALL_ICONS.find(
      (icon) =>
        normalize(icon.title) === target || normalize(icon.slug) === target
    ) || null
  )
}
function formatTechMarkdown(techName) {
  const icon = findIcon(techName)
  if (!icon) return `- ${techName}`

  const label = encodeURIComponent(icon.title)
  return `![${icon.title}](https://img.shields.io/badge/${label}-${icon.hex}?style=for-the-badge&logo=${icon.slug}&logoColor=white)`
}

// Generar MarkDown
export function buildReadmeMarkdown(data) {
  const title = data.title?.trim() 
  const description = data.description?.trim() 

  const urlDemo = data.urlDemo?.trim().length > 0 
    ? `Ver demo: <${data.urlDemo}>`
    : ''

  const techList =
    data.technologies?.length > 0
      ? data.technologies.map(formatTechMarkdown).join('')
      : ''
  const techSection = techList ? `## Tecnologías\n${techList}` : ''

  const featuresList =
    data.features?.length > 0
      ? data.features.map((fea) => `- **${fea.feature}**: ${fea.description}`).join('\n')
      : ''
  const featureSection = featuresList ? `## Características\n\n${featuresList}` : ''
  
  const requirements = data.requirements?.trim().length ? `You need: ${data.requirements}` : ''

  const urlGit = data.urlGit?.trim()
  const nameFile = urlGit.length > 0 ? urlGit.split('/')[4] : ''
  const installer = data.installer
  const codeInstaller = urlGit && installer
    ? [
        '```bash',
        '# 1. Clonar el repositorio',
        `git clone ${urlGit}`,
        `cd ${nameFile}`,
        '# 2. Instalar dependencias',
        `${installer} install`,
        '# 3. Iniciar el servidor de desarrollo',
        `${installer === 'npm' ? 'npm run' : installer} dev`,
        '```',
      ].join('\n')
    : ''
  const installerSection = urlGit && nameFile && installer 
    ? `## Instalación y uso\n\n${requirements}\n\n${codeInstaller}`
    : ''

  const urlProfile = data.urlProfile?.trim()
  const profileName = data.profileName?.trim()
  const contactSection = urlGit && nameFile && installer 
    ? `## Autor \n\n**${profileName}** |\nGithub: <${urlProfile}>`
    : ''

  const lines = [
    `# ${title}`,
    '',
    description,
    '',
    urlDemo,
    '',
    techSection,
    '',
    featureSection,
    '',
    installerSection,
    '',
    contactSection
  ]

  return lines.join('\n')
} 