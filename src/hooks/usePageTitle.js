import { useEffect } from 'react'

const SITE_NAME = 'EZRobot'
const DEFAULT_TITLE = 'EZRobot — Autonomous Agents for Physical Work'

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE
  }, [title])
}

export default usePageTitle
