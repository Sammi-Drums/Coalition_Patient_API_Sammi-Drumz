import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

function BloodPressureChart({ patient }) {

  if (!patient) {
    return <div>Loading Chart...</div>
  }

  // Get diagnosis history
  const history = patient.diagnosis_history

  // Labels (Months)
  const labels = history.map(item =>
    `${item.month.substring(0, 3)} ${item.year}`
  )

  // Systolic values
  const systolicData = history.map(
    item => item.blood_pressure.systolic.value
  )

  // Diastolic values
  const diastolicData = history.map(
    item => item.blood_pressure.diastolic.value
  )

  const data = {

    labels,

    datasets: [

      {
        label: 'Systolic',
        data: systolicData,
        borderColor: '#E66FD2',
        backgroundColor: '#E66FD2'
      },

      {
        label: 'Diastolic',
        data: diastolicData,
        borderColor: '#8C6FE6',
        backgroundColor: '#8C6FE6'
      }

    ]

  }

  const options = {

    responsive: true,

    plugins: {

      legend: {
        position: 'top'
      }

    }

  }

  return (

    <div
      className="bg-light rounded-4 p-4"
      style={{ height: '350px' }}
    >

      <Line data={data} options={options} />

    </div>

  )
}

export default BloodPressureChart