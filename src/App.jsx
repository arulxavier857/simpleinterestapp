import { useState } from "react"

function App(){

  //state variables
  const [amount,setAmount] = useState(0.0)
  const [rate,setRate] = useState(0.0)
  const [tenure,setTenure] = useState(0.0)
  //result variables
  const [interest,setInterest] = useState(null)
  const [totalamount,setTotalamount] = useState(null)

  //event handling
  const handlCalculate = ()=>{
      let si = (parseFloat(amount)* parseFloat(rate) * parseFloat(tenure)) / 100
      setInterest(si)
      setTotalamount(si+parseFloat(amount))
  }

  return(
     <div className="container"> 
        <div className="card w-50 m-auto mt-5">
            <div className="card-body">
                  <h2 className="text-center text-primary">Simple Interest Calculator</h2>
                  <div className="mb-3">
                      <label className="form-label">Principal(₹)</label>
                      <input type="number" placeholder="Eg: Amount" className="form-control"
                             value={amount}
                             onChange={(e)=>setAmount(e.target.value)}
                      />
                  </div>
                  <div className="mb-3">
                      <label className="form-label">Annual Rate(%)</label>
                      <input type="number" placeholder="Eg: 7.5" className="form-control"
                             value={rate}
                             onChange={(e)=>setRate(e.target.value)}
                      />
                  </div>
                  <div className="mb-3">
                      <label className="form-label">Tenure(years)</label>
                      <input type="number" placeholder="Eg: 5" className="form-control" 
                             value={tenure}
                             onChange={(e)=>setTenure(e.target.value)}
                        />
                  </div>
                  <div className="mb-3 text-center">
                       <button type="button" className="btn btn-primary" onClick={handlCalculate}>
                           Calculate
                       </button>
                  </div>
                  <hr />
                  <div className="row">
                      <div className="col-6">Simple Interest</div>
                      <div className="col-6">{interest!=null && <span>₹. {interest}</span>}</div>
                  </div>
                  <div className="row">
                      <div className="col-6">Total Amount</div>
                      <div className="col-6">{totalamount!=null && <span>₹. {totalamount}</span>}</div>
                  </div>
            </div>
        </div>
     </div>
  )
}
export default App