import { MailPlus, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useProducts } from './products-provider'

export function ProductsPrimaryButtons() {
    const { setOpen } = useProducts()
    return (
        <div className='flex gap-2'>
            {/* <Button
                variant='outline'
                className='space-x-1'
                onClick={() => setOpen('invite')}
            >
                <span>Invite Product</span> <MailPlus size={18} />
            </Button> */}
            <Button className='space-x-1' onClick={() => setOpen('add')}>
                <span>Add Product</span> <UserPlus size={18} />
            </Button>
        </div>
    )
}
