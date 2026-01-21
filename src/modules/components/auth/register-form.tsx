"use client";

import { ComponentProps, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterSchemaType } from "@/schemas/auth-schemas";
import { cn } from "@/lib/utils";

import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FilePen, Loader2 } from "lucide-react";
import { routes } from "@/config/routes";
import Link from "next/link";
import Image from "next/image";
import { registerAction } from "@/_actions/auth-actions";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "@/components/ui/spinner";
import { FaGithub, FaGoogle } from "react-icons/fa";

const RegisterForm = ({ className, ...props }: ComponentProps<"div">) => {
  const [pendingRegister, startRegisterTransition] = useTransition();
  const [pendingGithubLogin, startGithubLoginTransition] = useTransition();
  const [pendingGoogleLogin, startGoogleLoginTransition] = useTransition();
  const router = useRouter();
  const form = useForm<RegisterSchemaType>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
  const { handleSubmit, control, reset } = form;

  const onSubmit = (data: RegisterSchemaType) => {
    startRegisterTransition(async () => {
      const response = await registerAction(data);
      if (response.success) {
        toast.success(response.message);
        reset();
        router.push(routes.login);
      } else {
        toast.error(response.message);
      }
    });
  };

  const signInGithub = () => {
    startGithubLoginTransition(async () => {
      await authClient.signIn.social(
        {
          provider: "github",
          callbackURL: routes.dashboard,
        },
        {
          onSuccess: () => {
            toast.success("Successfully logged in with Github");
          },
        },
      );
    });
  };

  const signInGoogle = () => {
    startGoogleLoginTransition(async () => {
      await authClient.signIn.social(
        {
          provider: "google",
          callbackURL: routes.dashboard,
        },
        {
          onSuccess: () => {
            toast.success("Successfully logged in with Google");
          },
        },
      );
    });
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          {/* LEFT SIDE */}
          <form
            id="register-user"
            onSubmit={handleSubmit(onSubmit)}
            className="p-6 md:p-8"
          >
            <FieldGroup className="gap-4">
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Create your account</h1>
                <p className="text-muted-foreground text-sm text-balance">
                  Fill in the form below to create your account
                </p>
              </div>
              {/* FULL NAME */}
              <Controller
                control={control}
                name="name"
                render={({ field, fieldState }) => {
                  return (
                    <Field className="gap-2">
                      <FieldLabel htmlFor="name">Full Name</FieldLabel>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        autoComplete="off"
                        aria-invalid={fieldState.invalid}
                        {...field}
                      />
                      <FieldError
                        errors={[fieldState.error]}
                        className="text-xs italic"
                      />
                    </Field>
                  );
                }}
              />

              {/* EMAIL */}
              <Controller
                control={control}
                name="email"
                render={({ field, fieldState }) => {
                  return (
                    <Field className="gap-2">
                      <FieldLabel htmlFor="email">Email</FieldLabel>
                      <Input
                        id="email"
                        type="text"
                        placeholder="a@example.com"
                        autoComplete="off"
                        aria-invalid={fieldState.invalid}
                        {...field}
                      />
                      <FieldError
                        errors={[fieldState.error]}
                        className="text-xs italic"
                      />
                    </Field>
                  );
                }}
              />
              {/* PASSWORD & CONFIRM PASSWORD */}
              <Field>
                <Field className="grid grid-cols-2 gap-2">
                  {/* PASSWORD */}
                  <Controller
                    control={control}
                    name="password"
                    render={({ field, fieldState }) => {
                      return (
                        <Field className="gap-2">
                          <FieldLabel htmlFor="password">Password</FieldLabel>
                          <Input
                            id="password"
                            type="password"
                            placeholder="Your password here"
                            autoComplete="off"
                            aria-invalid={fieldState.invalid}
                            {...field}
                          />
                          <FieldError
                            errors={[fieldState.error]}
                            className="text-xs italic"
                          />
                        </Field>
                      );
                    }}
                  />
                  {/* CONFIRM PASSWORD */}
                  <Controller
                    control={control}
                    name="confirmPassword"
                    render={({ field, fieldState }) => {
                      return (
                        <Field className="gap-2">
                          <FieldLabel htmlFor="confirmPassword">
                            Confirm Password
                          </FieldLabel>
                          <Input
                            id="confirmPassword"
                            type="password"
                            placeholder="Confirm your password"
                            autoComplete="off"
                            aria-invalid={fieldState.invalid}
                            {...field}
                          />
                          <FieldError
                            errors={[fieldState.error]}
                            className="text-xs italic"
                          />
                        </Field>
                      );
                    }}
                  />
                </Field>
                <FieldDescription className="mt-0 pt-0 text-xs">
                  Must be at least 8 characters
                </FieldDescription>
              </Field>
              {/* ACTION BUTTONS */}
              <FieldGroup className="mt-4 flex w-full flex-col items-center justify-between gap-0!">
                <Button
                  variant="default"
                  size="default"
                  className="w-full"
                  type="submit"
                  form="register-user"
                  disabled={pendingRegister}
                >
                  {pendingRegister ? (
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="size-3.5 animate-spin" />
                      <span>Pending...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <FilePen className="size-3.5" />
                      <span className="font-semibold">Register</span>
                    </div>
                  )}
                </Button>
                <div className="flex w-full justify-end">
                  <Button
                    size="sm"
                    className="text-xs"
                    type="button"
                    variant="link"
                    disabled={pendingRegister}
                    onClick={() => {
                      reset();
                    }}
                  >
                    Reset Form
                  </Button>
                </div>
              </FieldGroup>
              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                or continue with
              </FieldSeparator>
              <Field className="my-4 grid grid-cols-2 gap-4">
                <Button variant="outline" type="button" onClick={signInGithub}>
                  {pendingGithubLogin ? (
                    <div className="flex items-center justify-center gap-2">
                      <Spinner />
                      <span>Loading...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <FaGithub className="size-3.5" />
                      <span className="sr-only">Sign in with Github</span>
                    </div>
                  )}
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={signInGoogle}
                  disabled={pendingGoogleLogin}
                >
                  {pendingGoogleLogin ? (
                    <div className="flex items-center justify-center gap-2">
                      <Spinner />
                      <span>Loading...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <FaGoogle className="size-3.5" />
                      <span className="sr-only">Sign up with Google</span>
                    </div>
                  )}
                </Button>
              </Field>
              <FieldDescription className="text-center">
                Already have an account?{" "}
                <Button variant="link" size="sm">
                  <Link href={routes.login} className="font-semibold">
                    Login
                  </Link>
                </Button>
              </FieldDescription>
            </FieldGroup>
          </form>
          {/* RIGHT SIDE */}
          <div className="bg-muted relative hidden md:block">
            <Image
              src="/register-bg.jpg"
              width={1000}
              height={1000}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              placeholder="blur"
              blurDataURL="/placeholder.svg"
            />
          </div>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our{" "}
        <Link href="#">Terms of Service</Link> and{" "}
        <Link href="#">Privacy Policy</Link>.
      </FieldDescription>
    </div>
  );
};

export default RegisterForm;
