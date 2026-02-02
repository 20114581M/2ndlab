import './App.css'

function App() {
  let studentName: String ="Marlon Ampoon"
  let course: String = "BSIT(ICT) 2"
  let isEnrolled: Boolean = true
  let subject: String[] = ["Ethics", "web-Development","networking"]

  return (
    <>
      <h1>{studentName}</h1>
      <p>{course}</p>
      <p>{isEnrolled? "Student is Enrolled" : "Student is not Enrolled"}</p>
      <ul>
        {subject.map((subjects)=>(
          <li>{subjects}</li>
        ))}
      </ul>
    </>
  )
}

export default App
