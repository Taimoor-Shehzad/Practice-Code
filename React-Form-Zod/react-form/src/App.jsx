import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z
  .object({
    firstName: z
      .string()
      .min(3, "Should be greater then 3")
      .max(20, "Shoulb be lower than 20"),
    email: z.email(),
    age: z.coerce
      .number()
      .min(18, "Should be older that 18")
      .max(25, "Should be younger that 25"),
    password: z
      .string()
      .min(3, "Pass Should be greater then 3")
      .max(20, "Pass Shoulb be lower than 20"),
    confirm: z.string(),
  })
  .refine((data) => data.password == data.confirm, {
    message: "Passwords don't match",
    path: ["confirm"],
  });

export default function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(formSchema) });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <label htmlFor="">Name:</label>
      <input {...register("firstName")} />
      <p>{errors.firstName?.message}</p>

      <label htmlFor="">Email:</label>
      <input {...register("email")} />
      <p>{errors.email?.message}</p>

      <label htmlFor="">Age:</label>
      <input type="number" {...register("age")} />
      <p>{errors.age?.message}</p>

      <label htmlFor="">Password:</label>
      <input type="password" {...register("password")} />
      <p>{errors.password?.message}</p>

      <label htmlFor="">Confirm Password:</label>
      <input type="password" {...register("confirm")} />
      <p>{errors.confirm?.message}</p>

      <button type="submit">Submit</button>
    </form>
  );
}
