import { useState } from 'react'
import { type Table } from '@tanstack/react-table'
import { Trash2, UserCheck, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { sleep } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip'
import { DataTableBulkActions as BulkActionsToolbar } from '@/components/data-table'
import { type Product } from '../data/schema'
import { ProductsMultiDeleteDialog } from './products-multi-delete-dialog'

type DataTableBulkActionsProps<TData> = {
    table: Table<TData>
}

export function DataTableBulkActions<TData>({
    table,
}: DataTableBulkActionsProps<TData>) {
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
    const selectedRows = table.getFilteredSelectedRowModel().rows

    const handleBulkStatusChange = (status: 'active' | 'inactive') => {
        const selectedProducts = selectedRows.map((row) => row.original as Product)
        toast.promise(sleep(2000), {
            loading: `${status === 'active' ? 'Activating' : 'Deactivating'} products...`,
            success: () => {
                table.resetRowSelection()
                return `${status === 'active' ? 'Activated' : 'Deactivated'} ${selectedProducts.length} product${selectedProducts.length > 1 ? 's' : ''}`
            },
            error: `Error ${status === 'active' ? 'activating' : 'deactivating'} products`,
        })
        table.resetRowSelection()
    }

    const handleBulkInvite = () => {
        const selectedProducts = selectedRows.map((row) => row.original as Product)
        toast.promise(sleep(2000), {
            loading: 'Inviting products...',
            success: () => {
                table.resetRowSelection()
                return `Invited ${selectedProducts.length} product${selectedProducts.length > 1 ? 's' : ''}`
            },
            error: 'Error inviting products',
        })
        table.resetRowSelection()
    }

    return (
        <>
            <BulkActionsToolbar table={table} entityName='product'>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button
                            variant='outline'
                            size='icon'
                            onClick={handleBulkInvite}
                            className='size-8'
                            aria-label='Invite selected products'
                            title='Invite selected products'
                        >
                            <Mail />
                            <span className='sr-only'>
                                Invite selected products
                            </span>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Invite selected products</p>
                    </TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button
                            variant='outline'
                            size='icon'
                            onClick={() => handleBulkStatusChange('active')}
                            className='size-8'
                            aria-label='Activate selected products'
                            title='Activate selected products'
                        >
                            <UserCheck />
                            <span className='sr-only'>
                                Activate selected products
                            </span>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Activate selected products</p>
                    </TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button
                            variant='outline'
                            size='icon'
                            onClick={() => handleBulkStatusChange('inactive')}
                            className='size-8'
                            aria-label='Deactivate selected products'
                            title='Deactivate selected products'
                        >
                            <span className='sr-only'>
                                Deactivate selected products
                            </span>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Deactivate selected products</p>
                    </TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button
                            variant='destructive'
                            size='icon'
                            onClick={() => setShowDeleteConfirm(true)}
                            className='size-8'
                            aria-label='Delete selected products'
                            title='Delete selected products'
                        >
                            <Trash2 />
                            <span className='sr-only'>
                                Delete selected products
                            </span>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Delete selected products</p>
                    </TooltipContent>
                </Tooltip>
            </BulkActionsToolbar>

            <ProductsMultiDeleteDialog
                table={table}
                open={showDeleteConfirm}
                onOpenChange={setShowDeleteConfirm}
            />
        </>
    )
}
