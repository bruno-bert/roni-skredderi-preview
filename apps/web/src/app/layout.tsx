import type {ReactNode} from 'react';
import {getContent,basePath} from '../lib/content';
import {MotionController} from '../components/motion-controller';
import './globals.css';
export const metadata={robots:{index:false,follow:false},icons:{icon:`${basePath}/icon.svg`}};
export default function Layout({children}:{children:ReactNode}){const c=getContent();return <html lang="nb"><body><MotionController/><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:p-4 focus:text-paper">{c.skip}</a><div className="border-b border-line px-gutter py-2 text-center text-xs text-muted">{c.preview}</div><div className="mx-auto max-w-site">{children}</div></body></html>}
