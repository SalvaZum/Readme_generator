// Copiar & Download
export const handleCopy = ({ markdown, setCopied })=>{
  navigator.clipboard.writeText(markdown)
  setCopied(true)
}
export const handleDownload = ({ markdown }) => {
  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = 'README.md'
  link.click()

  URL.revokeObjectURL(url)
}