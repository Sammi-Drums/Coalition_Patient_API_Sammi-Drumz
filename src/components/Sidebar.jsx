import { useEffect, useState } from 'react'

function Sidebar({
    patients,
    selectedPatient,
    setSelectedPatient,
    sidebarOpen,
    setSidebarOpen
}) {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <>
            {/* Mobile Overlay */}
            {sidebarOpen && isMobile && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        zIndex: 999
                    }}
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div
                style={isMobile ? {
                    position: 'fixed',
                    left: 0,
                    top: '120px',
                    width: '300px',
                    height: 'calc(100vh - 120px)',
                    backgroundColor: 'white',
                    zIndex: 1000,
                    borderRadius: '20px',
                    transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
                    transition: 'transform 0.3s ease'
                } : {
                    width: '300px',
                    height: 'calc(100vh - 120px)',
                    borderRadius: '20px'
                }}
            >
                <div
                    className="bg-white p-4 shadow-sm"
                    style={{
                        width: '300px',
                        height: 'calc(100vh - 120px)',
                        borderRadius: '20px',
                        overflowY: 'auto'
                    }}
                >
                    <button
                        className="d-md-none btn btn-close position-absolute top-0 end-0 m-2"
                        onClick={() => setSidebarOpen(false)}
                    />

                    {/* TOP */}
                    <div className="d-flex justify-content-between align-items-center mb-4 mt-3">
                        <h5 className="fw-bold m-0">
                            Patients
                        </h5>
                        <span>🔍</span>
                    </div>

                    {/* PATIENTS */}
                    {
                        patients.map((patient, index) => (
                            <div
                                key={index}
                                onClick={() => {
                                    setSelectedPatient(patient)
                                    if (isMobile) setSidebarOpen(false)
                                }}
                                className={`d-flex align-items-center justify-content-between p-3 rounded-4 mb-3 ${selectedPatient?.name === patient.name
                                    ? 'bg-info-subtle'
                                    : ''
                                    }`}
                                style={{
                                    cursor: 'pointer'
                                }}
                            >
                                {/* LEFT */}
                                <div className="d-flex align-items-center gap-3">
                                    <img
                                        src={patient.profile_picture}
                                        alt={patient.name}
                                        className="rounded-circle"
                                        width="50"
                                        height="50"
                                    />
                                    <div>
                                        <h6 className="m-0 fw-bold">
                                            {patient.name}
                                        </h6>
                                        <small className="text-muted">
                                            {patient.gender}, {patient.age}
                                        </small>
                                    </div>
                                </div>

                                {/* RIGHT */}
                                <span>⋮</span>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default Sidebar
