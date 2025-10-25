import { getRouteApi } from '@tanstack/react-router'
import { getApiV1Products } from '@/lib/api/schema.gen'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { ProductsDialogs } from './components/products-dialogs'
// import { ProductsPrimaryButtons } from './components/products-primary-buttons'
import { ProductsProvider } from './components/products-provider'
import { ProductsTable } from './components/products-table'

const route = getRouteApi('/_authenticated/products/')

export function Products() {
    const search = route.useSearch()
    const navigate = route.useNavigate()

    const { data } = getApiV1Products({
        page: search.page,
    })

    return (
        <ProductsProvider>
            <Header fixed>
                <Search />
                <div className='ms-auto flex items-center space-x-4'>
                    <ThemeSwitch />
                    <ConfigDrawer />
                    <ProfileDropdown />
                </div>
            </Header>

            <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
                <div className='flex flex-wrap items-end justify-between gap-2'>
                    <div>
                        <h2 className='text-2xl font-bold tracking-tight'>
                            Danh sách sản phẩm
                        </h2>
                        <p className='text-muted-foreground'>
                            Quản lý danh sách sản phẩm thông tin kèm theo tại đây
                        </p>
                    </div>
                    {/* <ProductsPrimaryButtons /> */}
                </div>
                <ProductsTable
                    data={data?.data.data.items || []}
                    search={search}
                    navigate={navigate}
                />
            </Main>

            <ProductsDialogs />
        </ProductsProvider>
    )
}
