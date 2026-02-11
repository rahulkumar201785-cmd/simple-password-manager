import React from 'react'
import  {useRef, useState, useEffect} from 'react'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
        const passwordRef = useRef()
    const [form, setForm] = useState({
        website: "",
        username: "",
        password: ""
    })

    const [passwordArray, setPasswordArray] = useState([])

    useEffect(() => {
        let passwords = localStorage.getItem("passwords");
        if (passwords) {
            setPasswordArray(JSON.parse(passwords))
        }
    }, [])

    const copytext = (text) => {
 toast('Copied to clipboard ✅' , {
 position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    transition: Bounce,
    });
    navigator.clipboard.writeText(text)
}


 const showPassword = () => {
    if (passwordRef.current.type === "password") {
        passwordRef.current.type = "text"
        ref.current.src = "icons/eye-open.svg.webp"
    } else {
        passwordRef.current.type = "password"
        ref.current.src = "icons/eye-closed.svg.webp"
    }
}

const savePassword = () => {

  if (!form.website || !form.username || !form.password) {
    toast('Error: Please fill all fields ❌', {
      position: "top-right",
      theme: "light",
      transition: Bounce,
    })
    return
  }

  const updatedPasswordArray = [...passwordArray, { ...form, id: uuidv4() }]
  setPasswordArray(updatedPasswordArray)
  localStorage.setItem("passwords", JSON.stringify(updatedPasswordArray))

  setForm({ website: "", username: "", password: "" })

  toast('Password saved successfully ✅', {
    position: "top-right",
    theme: "light",
    transition: Bounce,
  })
}




      const deletepassword = (id) => {
      console.log("deleting password with", id)
      let c = confirm("Are you sure you want to delete this password?")
        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id != id))
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id != id)))
            toast('Password deleted successfully ✅' , {
 position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "dark",
    transition: Bounce,
    });
        }
    }

    const editpassword = (id) => {  
        console.log("editing password with id", id)
        setForm(passwordArray.filter(item => item.id == id)[0])
        setPasswordArray(passwordArray.filter(item => item.id != id))
    }


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
  return (
<div>
<ToastContainer
  position="top-right"
  autoClose={5000}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
  theme="light"
  transition={Bounce}
/>


 <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
        <div className="p-2 md:p-0 md:mycontainer ">
             <h1 className=' text-center font-bold text-4xl'>  
            <span className='text-green-700'>&lt;</span>
            <span>pass</span>
            <span className='text-green-700'>OP/&gt;

            </span>
        </h1>
            <p className="text-green-700 text-center text-lg">Your own Password Manager</p>

            <div className='text-black flex flex-col  p-4 gap-8 items-center '>

                <input value={form.website} onChange={handleChange} placeholder='Enter Website URL' className='rounded-full border border-green-500 w-full p-4 py-1 ' type="text" name="website" id="website" />

                <div className='flex flex-col md:flex-row w-full justify-between gap-8'>

                    <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 w-full p-4 py-1 ' type="text" name="username" id="username" />

                     <div className='relative '>

                    <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-4 py-1 ' type="password" name="password" id="password" />
                    <span className='absolute right-[3px] top-[4px] cursor-pointer' onClick={showPassword}>
                        <img ref={ref} className='p-1' width={26} src="icons/eye-open.svg.webp" alt="eye" />
                    </span>
                     </div>
                </div>
                <button onClick={savePassword} className='flex justify-between items-center bg-green-600 hover:bg-green-500 p-2 px-4 rounded-full w-fit border-2 border-green-700 text-white font-semibold gap-2'> 
                <lord-icon
    src="https://cdn.lordicon.com/efxgwrkc.json"
    trigger="hover">
</lord-icon>
  Save Password</button>

    
            </div>

            <div className="passwords">
                <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                {passwordArray.length === 0 && <div className='text-gray-500'>No passwords saved yet.</div>}
                {passwordArray.length  !=0 &&  
                <table className="table-auto w-full rounded-md overflow-hidden ">
  <thead className='bg-green-500 text-white'>
    <tr>
      <th className='py-2' >Website</th>
      <th className='py-2' >UserName</th>
      <th className='py-2' >Passwords</th>
      <th className='py-2' >Delete</th>
    </tr>
  </thead>
  <tbody className='bg-green-100'>
    {passwordArray.map((item, index) => {
        return (
            <tr key={item.id}>
      <td className=' py-2 border border-white text-center ' >
        <div className='flex items-center justify-between '>
         <a href={item.website} target='_blank'>{item.website}</a>
   <div className='size-7 cursor-pointer' onClick={() => copytext(item.website)}>

      <lord-icon
     style={{width:"20px", height:"20px", paddingTop:"3px", paddingLeft:"3px"}}
     src="https://cdn.lordicon.com/iykgtsbt.json"
     trigger="hover">
     </lord-icon>
        </div>
      </div>
       </td>
      <td className='py-2 border border-white text-center ' >
        <div className='flex items-center justify-center '>
        <span>{item.username}</span>
       <div className='size-7 cursor-pointer' onClick={() => copytext(item.username)}>

    <lord-icon
     style={{width:"20px", height:"20px", paddingTop:"3px", paddingLeft:"3px"}}
     src="https://cdn.lordicon.com/iykgtsbt.json"
     trigger="hover">
     </lord-icon>
</div>
</div>
      </td>
      <td className=' py-2 border border-white text-center ' >
        <div className='flex items-center justify-center'>
        <span>{item.password}</span>
        <div className='size-7 cursor-pointer' onClick={() => copytext(item.password)}>

     <lord-icon
     style={{width:"20px", height:"20px", paddingTop:"3px", paddingLeft:"3px"}}
     src="https://cdn.lordicon.com/iykgtsbt.json"
     trigger="hover">
     </lord-icon>
</div>
      </div>
      </td>
      <td className='text-center justify-center py-2 border border-white  ' >
        <span className='cursor-pointer mx-1' onClick={()=> {editpassword(item.id)}}>
            <lord-icon
                style={{width:"20px", height:"20px", paddingTop:"3px", paddingLeft:"3px"}}
                src="https://cdn.lordicon.com/gwlusjdu.json"
                trigger="hover">
            </lord-icon>
        </span>
         <span className='cursor-pointer mx-1' onClick={()=> {deletepassword(item.id)}}>
            <lord-icon
                style={{width:"20px", height:"20px", paddingTop:"3px", paddingLeft:"3px"}}
                src="https://cdn.lordicon.com/skkahier.json"
                trigger="hover">
            </lord-icon>
        </span>
        </td>     
    </tr>


        )
    })}
  
  </tbody>
</table>
 } </div>
        </div>
    </div>
    
  )
}

export default Manager
