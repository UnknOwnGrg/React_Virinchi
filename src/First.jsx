
const First = ({name}) => {
  const person = [
    {
      name :"manis",
      age: 544,
      city: "Eden Garden"
    },
    {
      name :"manis",
      age: 544,
      city: "Eden Garden"
    },
    {
      name :"manis",
      age: 544,
      city: "Eden Garden"
    }
  ]

  return (
    <div >
      <p className="bg-red-600">what the dog doing??</p>
      <h1>{name}</h1>
      <button>click me</button>
      {
        person.map((person, index) => (
          <div key={index}>
            Name :{person.name}
            Age: {person.age}
            City: {person.city}
          </div>
        ))
      }
    </div>
  )
}

export default First