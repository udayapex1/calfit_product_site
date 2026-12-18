import type { Metadata } from 'next'
import { Stage } from './stage'

export const metadata: Metadata = { title: 'Film stage', robots: { index: false } }
export default function FilmStage() { return <Stage /> }
