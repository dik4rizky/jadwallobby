"use client"

import React, { useState, useEffect } from 'react';
import { useUser } from '@src/components/UserProvider';

export default function Nav() {
    const [time, setTime] = useState<Date>();
    const user = useUser(); // Mengambil data dari Context

    useEffect(() => {
        const interval = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);
    
    return (
      <nav className="navbar !h-[10vh] !min-h-[10vh] !max-h-[10vh] !bg-[#019EF3] px-5">
        <div className="navbar-brand">
          <a className="navbar-item !p-0 !bg-transparent hover:!bg-transparent focus:!bg-transparent active:!bg-transparent !shadow-none" href="https://jti.polinema.ac.id">
            <img src="/Logo Polinema.webp" alt="Logo JTI" 
              className="!h-full !w-auto !object-contain"
            />
          </a>
        </div>

        <div className="navbar-menu">
          <div className="navbar-end">
            <div className="navbar-item">
              <span className="text-white !font-medium">
                {time
                  ? time.toLocaleString("id-ID", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })
                  : ""}
              </span>
            </div>
            {/* <div className="navbar-item">
                <span className='text-white !font-semibold'>{ user.name }</span>
            </div> */}
          </div>
        </div>
      </nav>
    )
}