import { PropsWithChildren, Suspense } from 'react'
import Spinner from '../ui/Spinner'

const SpinnerContainer = ({ children }: PropsWithChildren) => {
    return (
        <Suspense fallback={<Spinner />}>{children}</Suspense>
    )
}

export default SpinnerContainer