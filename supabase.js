import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = 'https://ccfdclpzoaebazzwchqn.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNjZmRjbHB6b2FlYmF6endjaHFuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyNzcyMTgsImV4cCI6MjA4OTg1MzIxOH0.eJ9-qBbYPxWFeO0YyXmD9W5S-dqGTGDyMpQs60WZIoQ'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)