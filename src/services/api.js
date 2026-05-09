const API_URL =
  'https://fedskillstest.coalitiontechnologies.workers.dev'

export async function fetchPatients() {

  try {

    // Encode username and password
    const credentials = btoa('coalition:skills-test')

    const response = await fetch(API_URL, {

      method: 'GET',

      headers: {
        Authorization: `Basic ${credentials}`
      }

    })

    const data = await response.json()

    return data

  } catch (error) {

    console.log('Error fetching data:', error)

  }

}