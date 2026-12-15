import {Outlet} from 'react-router-dom'

import React from 'react'
import Sidebar from './Sidebar';

export default function Layout() {
   return (
        <div className="flex h-screen">
            <aside className="w-64 bg-gray-900 text-white p-5">
                <h2 className="text-xl font-semibold mb-6">
                    Dataset Workspace
                </h2>
                <Sidebar/>

            </aside>

            <main className="flex-1 bg-gray-100 p-6 overflow-y-auto">
                <Outlet />
            </main>
        </div>
    );
}
