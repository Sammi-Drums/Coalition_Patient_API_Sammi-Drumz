function VitalsCards() {

  const cards = [
    {
      title: 'Respiratory Rate',
      value: '20 bpm',
      status: 'Normal',
      bg: '#D8FCF7'
    },

    {
      title: 'Temperature',
      value: '98.6°F',
      status: 'Normal',
      bg: '#FFE6E9'
    },

    {
      title: 'Heart Rate',
      value: '78 bpm',
      status: 'Lower than Average',
      bg: '#FFE6F1'
    }
  ]

  return (

    <div className="row mt-4 g-2 g-md-3">

      {
        cards.map((card, index) => (

          <div className="col-12 col-sm-6 col-md-4 mb-2" key={index}>

            <div
              className="p-4 rounded-4"
              style={{
                backgroundColor: card.bg
              }}
            >

              <h6>{card.title}</h6>

              <h2 className="fw-bold">
                {card.value}
              </h2>

              <small>{card.status}</small>

            </div>

          </div>

        ))
      }

    </div>

  )
}

export default VitalsCards