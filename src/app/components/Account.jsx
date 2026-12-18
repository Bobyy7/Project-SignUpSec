import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const formSchema = z.object({
  email: z.email().nonempty(),
  username: z
    .string()
    .min(5, "Bug title must be at least 5 characters.")
    .max(32, "Bug title must be at most 32 characters."),
  password: z.string().min(8, "Description must be at least 8 characters."),
});

export function Account({ onNext }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data) => {
    onNext();
  };
  const passEyeOnOff = () => {};
  return (
    <Card className="w-full max-w-sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Step 1 of 3 – Set up your login credentials.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label>Username</Label>
              <p className="text-red-600">{errors.username?.message}</p>
              <Input placeholder="username" {...register("username")} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <p className="text-red-600">{errors.email?.message}</p>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                {...register("email")}
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <p className="text-red-600">{errors.password?.message}</p>
              <Input id="password" type="password" {...register("password")} />
            </div>
          </div>
        </CardContent>

        <CardFooter className="justify-end">
          <Button type="submit">Continue</Button>
        </CardFooter>
      </form>
    </Card>
  );
}
