import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
import getOrCreateDB from './models/server/dbSetup'
import getOrCreateStorage from './models/server/storageSetup'


export async function proxy(request: NextRequest) {
    await Promise.all([
        getOrCreateDB(),
        getOrCreateStorage(),
    ]);
    return NextResponse.next();
}
 


export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
// code will not run where mathced like next/static next/image favicon.icon