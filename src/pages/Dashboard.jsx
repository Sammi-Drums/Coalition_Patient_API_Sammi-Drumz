import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import VitalsCards from '../components/VitalsCards'
import DiagnosticTable from '../components/DiagnosticTable'
import PatientProfile from '../components/PatientProfile'
import { useEffect, useState } from 'react'
import { fetchPatients } from '../services/api.js'
import BloodPressureChart from '../components/BloodPressureChart'

function Dashboard() {
    const [patient, setPatients] = useState([])
    const [selectedPatient, setSelectedPatient] = useState(null)
    const [sidebarOpen, setSidebarOpen] = useState(false)

    useEffect(() => {

        async function loadPatient() {

            const data = await fetchPatients()

            // Find Jessica Taylor
            setPatients(data)

            const jessica = data.find(
                person => person.name === 'Jessica Taylor'
            )

            setSelectedPatient(jessica)



        }

        loadPatient()

    }, [])

    return (

        <div className="bg-light min-vh-100">

            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <div className="d-flex flex-md-row flex-column px-3 pb-3 gap-3" style={{ position: 'relative' }}>

                <Sidebar
                    patients={patient}
                    selectedPatient={selectedPatient}
                    setSelectedPatient={setSelectedPatient}
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                />

                <main className="flex-grow-1" style={{ width: '100%', minWidth: 0 }}>

                    {/* Chart Section */}
                    <div className="bg-white rounded-4 p-4 shadow-sm mb-3">

                        <h3 className="fw-bold">
                            Diagnosis History
                        </h3>

                        <div className="mt-4">

                            <BloodPressureChart
                                patient={selectedPatient}
                            />

                        </div>

                        <VitalsCards />

                    </div>

                    {/* Diagnostic Table */}
                    <DiagnosticTable />

                    {/* Patient Profile for Mobile */}
                    <div className="d-md-none mt-3">
                        <PatientProfile patient={selectedPatient} />
                    </div>
                </main>

                {/* Patient Profile for Desktop */}
                <div className="d-none d-md-block" style={{ minWidth: '320px' }}>
                    <PatientProfile patient={selectedPatient} />
                </div>

            </div>

        </div>
    )
}

export default Dashboard