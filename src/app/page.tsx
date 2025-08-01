import { GetStartedButton } from '@/components/get-started-button'
import { BlogPostList } from '@/components/query-post-list'
import { findAllUsers } from '@/server/users'

export default async function Home() {
  const users = await findAllUsers()
  return (
    <main className='container mx-auto flex h-dvh flex-col px-6 py-10'>
      <div className='mb-60'>
        <h1 className='flex h-36 items-center text-center text-4xl font-bold'>
          Query List
        </h1>
        <p className='text-muted-foreground mt-2'>
          Review queries and related notes.
        </p>
        <BlogPostList />
      </div>
      <GetStartedButton />
    </main>
  )
}
