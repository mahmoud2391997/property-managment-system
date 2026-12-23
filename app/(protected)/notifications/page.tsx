import { createClient } from '@/utils/supabase/server'
import { requirePermission } from '@/lib/server-permissions'
import { isDemoMode } from '@/lib/demo-mode'
import NotificationsSection from '@/components/notifications-section'

const Notifications = async () => {
  let userType: string | undefined
  if (!isDemoMode()) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    userType = user?.user_metadata?.user_type
  }

  if (userType !== 'tenant') {
    await requirePermission('notifications.access')
  }
  return <NotificationsSection />
}

export default Notifications
