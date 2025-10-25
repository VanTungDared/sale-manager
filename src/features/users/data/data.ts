import { Shield, UserCheck, Users, CreditCard } from 'lucide-react'

export const callTypes = new Map<string, string>([
    [
        'active',
        'bg-teal-100/30 text-teal-900 dark:text-teal-200 border-teal-200',
    ],
    ['inactive', 'bg-neutral-300/40 border-neutral-300'],
    ['invited', 'bg-sky-200/40 text-sky-900 dark:text-sky-100 border-sky-300'],
    [
        'suspended',
        'bg-destructive/10 dark:bg-destructive/50 text-destructive dark:text-primary border-destructive/10',
    ],
])

export const roles = [
    {
        label: 'System Admin',
        value: 'system_admin',
        icon: Shield,
    },
    {
        label: 'System Operator',
        value: 'system_operator',
        icon: UserCheck,
    },
    {
        label: 'Agent Admin',
        value: 'agent_admin',
        icon: Users,
    },
    {
        label: 'Agent Staff',
        value: 'agent_staff',
        icon: CreditCard,
    },
] as const
