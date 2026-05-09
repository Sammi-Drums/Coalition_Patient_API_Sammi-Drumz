import logo from '../assets/logo.png'
import doctorImage from '../assets/doctorImage.png'
import { useState, useEffect, useRef } from 'react'

function Navbar({ sidebarOpen, setSidebarOpen }) {
    const [menuOpen, setMenuOpen] = useState(false)
    const menuRef = useRef(null)

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuOpen(false)
            }
        }

        if (menuOpen) {
            document.addEventListener('mousedown', handleClickOutside)
            return () => document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [menuOpen])

    return (
        <div
            ref={menuRef}
            className="bg-white d-flex align-items-center justify-content-between px-2 px-md-4 shadow-sm flex-wrap position-sticky"
            style={{
                minHeight: '80px',
                borderRadius: '20px',
                margin: '10px',
                marginTop: '20px',
                gap: '0.5rem',
                top: '0',
                zIndex: '1050'
            }}
        >

            {/* LEFT with Hamburger */}
            <div className="d-flex align-items-center gap-2 gap-md-3">
                <button
                    className="btn d-md-none"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        padding: 0
                    }}
                >
                    ☰
                </button>
                <div style={{ maxWidth: '120px', maxHeight: '40px' }}>
                    <img
                        src={logo}
                        alt="logo"
                        style={{ height: '30px', maxHeight: '40px', width: 'auto' }}
                    />
                </div>
            </div>

            {/* CENTER - Hidden on Mobile */}
            <div className="d-none d-md-flex gap-2 gap-lg-4 align-items-center flex-wrap">

                <span className="fs-6">Overview</span>

                <span
                    className="fw-bold px-2 px-md-3 py-2 rounded-pill fs-6"
                    style={{
                        backgroundColor: '#00E0C7'
                    }}
                >
                    Patients
                </span>

                <span className="fs-6 d-none d-lg-inline">Schedule</span>

                <span className="fs-6 d-none d-lg-inline">Message</span>

                <span className="fs-6 d-none d-xl-inline">Transactions</span>

            </div>

            {/* RIGHT */}
            <div
                className="d-flex align-items-center gap-2 gap-md-3 position-relative"
                style={{ minWidth: 'auto', justifyContent: 'flex-end' }}
            >

                <img
                    src={doctorImage}
                    alt="doctor"
                    className="rounded-circle d-none d-sm-block"
                    style={{ width: '40px', height: '40px' }}
                />

                <div className="d-none d-md-block">
                    <h6 className="m-0 fw-bold fs-6">
                        Dr. Jose Simmons
                    </h6>

                    <small className="text-muted fs-7">
                        General Practitioner
                    </small>
                </div>

                <span className="d-none d-md-inline">⚙️</span>

                {/* Menu Button */}
                <button
                    className="btn d-md-none"
                    onClick={() => setMenuOpen(!menuOpen)}
                    style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        padding: 0
                    }}
                >
                    ⋮
                </button>

                {/* Mobile Menu Dropdown */}
                {menuOpen && (
                    <div
                        className="d-md-none position-absolute"
                        style={{
                            top: '100%',
                            right: '0',
                            backgroundColor: 'white',
                            border: '1px solid #e0e0e0',
                            borderRadius: '10px',
                            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                            zIndex: 1000,
                            minWidth: '200px',
                            marginTop: '10px'
                        }}
                    >
                        <div
                            style={{
                                padding: '10px 0'
                            }}
                        >
                            <div
                                className="px-4 py-2"
                                style={{
                                    cursor: 'pointer',
                                    hoverBackgroundColor: '#f5f5f5'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                            >
                                <span className="fs-6">Overview</span>
                            </div>

                            <div
                                className="px-4 py-2"
                                style={{
                                    cursor: 'pointer',
                                    backgroundColor: '#E0F9F7',
                                    borderLeft: '3px solid #00E0C7'
                                }}
                            >
                                <span className="fw-bold fs-6" style={{ color: '#00E0C7' }}>Patients</span>
                            </div>

                            <div
                                className="px-4 py-2"
                                style={{
                                    cursor: 'pointer',
                                    hoverBackgroundColor: '#f5f5f5'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                            >
                                <span className="fs-6">Schedule</span>
                            </div>

                            <div
                                className="px-4 py-2"
                                style={{
                                    cursor: 'pointer',
                                    hoverBackgroundColor: '#f5f5f5'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                            >
                                <span className="fs-6">Message</span>
                            </div>

                            <div
                                className="px-4 py-2"
                                style={{
                                    cursor: 'pointer',
                                    hoverBackgroundColor: '#f5f5f5'
                                }}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                            >
                                <span className="fs-6">Transactions</span>
                            </div>
                        </div>
                    </div>
                )}

            </div>

        </div>
    )
}

export default Navbar