import './App.css'
import { useForm } from 'react-hook-form'

function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm();

  const delay = (d) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, d * 1000);
    })
  }

  const onSubmit = async (data) => {
    await delay(2);
    console.log(data);
    if(data.username !== "Shubham"){
      setError("myform", {message: "Invalid username or password"});
      
    }
    if(data.username === "rohan"){
        setError("rohan", {message: "This user is blocked!"})
      }
  }

  return (
    <>
      <div className="conatiner">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          {isSubmitting && <div>Loading....</div>}
          <input placeholder='username' {...register("username", { required: { value: true, message: "This field is required" }, minLength: { value: 3, message: "minlength is 3" } })} type="text" />
          {errors.username && <div>{errors.username.message}</div>}
          <input placeholder='password' {...register("password", { required: { value: true, message: "This field is required" }, minLength: { value: 8, message: "minlength is 8" }, maxLength: { value: 16, message: "maxlength is 16" }, })} type="password" />
          {errors.password && <div>{errors.password.message}</div>}
          <input type="submit" value="submit" disabled={isSubmitting}/>
          {errors.myform && <div>{errors.myform.message}</div>}
          {errors.rohan && <div>{errors.rohan.message}</div>}
        </form>
      </div>
    </>
  )
}

export default App
