import { createFileRoute } from '@tanstack/react-router'
import Promotions from '../Pages/Promotions'

export const Route = createFileRoute('/promotions')({
  component: Promotions,
})
