function DiagnosticTable() {

    const diagnostics = [
        {
            problem: 'Hypertension',
            description: 'Chronic high blood pressure',
            status: 'Under Observation'
        },

        {
            problem: 'Type 2 Diabetes',
            description: 'Insulin resistance and elevated blood sugar',
            status: 'Cured'
        },

        {
            problem: 'Asthma',
            description: 'Recurrent episodes of bronchial constriction',
            status: 'Inactive'
        },

        {
            problem: 'Migraine',
            description: 'Severe recurring headaches',
            status: 'Under Treatment'
        },

        {
            problem: 'Arthritis',
            description: 'Joint inflammation and pain',
            status: 'Stable'
        }
    ]

    return (

        <div className="bg-white rounded-4 p-3 p-md-4 shadow-sm mt-4">

            <h4 className="fw-bold mb-4 fs-6 fs-md-5">
                Diagnostic List
            </h4>

            <div
                style={{
                    maxHeight: '250px',
                    overflowY: 'auto',
                    overflowX: 'auto'
                }}
            >

                <table className="table align-middle table-sm table-md">

                    <thead>

                        <tr>

                            <th style={{ whiteSpace: 'nowrap' }}>Problem/Diagnosis</th>

                            <th style={{ whiteSpace: 'nowrap' }} className="d-none d-md-table-cell">Description</th>

                            <th style={{ whiteSpace: 'nowrap' }}>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            diagnostics.map((item, index) => (

                                <tr key={index}>

                                    <td style={{ fontSize: '0.9rem' }}>{item.problem}</td>

                                    <td style={{ fontSize: '0.9rem' }} className="d-none d-md-table-cell">{item.description}</td>

                                    <td style={{ fontSize: '0.9rem' }}>{item.status}</td>

                                </tr>

                            ))
                        }

                    </tbody>

                </table>

            </div>

        </div>

    )
}

export default DiagnosticTable