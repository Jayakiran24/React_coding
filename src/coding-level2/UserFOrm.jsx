import { useFormik } from 'formik'
import * as Yup from "yup";
function UserFOrm() {
  const validationSchema=Yup.object({
    Fname:Yup.string().required("name is requeried"),
    Lname:Yup.string().required("name is requeried")
  })
    const formik=useFormik({
        initialValues:{
            Fname:"",
            Lname:"",
            DOB:"", 
            Number:"",
            Email:"",
        },
        validationSchema,
        onSubmit:(values)=>{
          console.log(values);
          
        }
    })
  return (
    <div>
      <h1>Form</h1>
      <form action="">
        <label >Fname: {" "}</label>
        <input type="text" name='Fname' value={formik.values.Fname} onChange={formik.handleChange} onBlur={formik.handleBlur} /> 
        {formik.touched.Fname && formik.errors.Fname &&
        <div>{formik.errors.Fname}</div>} <br />

         <label >Lname: {" "}</label>
        <input type="text" name='Lname' value={formik.values.Lname} /> <br />

         <label >Email: {" "}</label>
        <input type="Email" name='Email' value={formik.values.Email} /> <br />
      </form>

    </div>
  )
}

export default UserFOrm
