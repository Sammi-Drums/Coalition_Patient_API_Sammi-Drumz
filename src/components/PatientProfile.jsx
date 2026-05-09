function PatientProfile({ patient }) {

    if (!patient) {
        return <div>Loading...</div>
    }

    return (

        <div
            className="bg-white p-3 p-md-4 shadow-sm"
            style={{
                width: '100%',
                maxWidth: '320px',
                height: 'auto',
                maxHeight: 'calc(100vh - 120px)',
                borderRadius: '20px',
                overflowY: 'auto'
            }}
        >

            <div className="text-center">

                <img
                    src={patient.profile_picture}
                    alt={patient.name}
                    className="rounded-circle mb-3"
                    width="120"
                    height="120"
                />

                <h4 className="fw-bold">
                    {patient.name}
                </h4>

                <p className="text-muted">
                    {patient.gender}, {patient.age}
                </p>

            </div>

            <hr />

            <div className="mt-4">

                <p>
                    <strong>Date of Birth:</strong><br />
                    {patient.date_of_birth}
                </p>

                <p>
                    <strong>Phone:</strong><br />
                    {patient.phone_number}
                </p>

                <p>
                    <strong>Emergency Contact:</strong><br />
                    {patient.emergency_contact}
                </p>

                <p>
                    <strong>Insurance:</strong><br />
                    {patient.insurance_type}
                </p>

            </div>

            <button className="btn btn-info w-100 rounded-pill mt-4">

                Show All Information

            </button>

        </div>

    )
}

export default PatientProfile