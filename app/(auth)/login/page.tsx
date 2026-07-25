import LoginUI from "@/module/auth/components/login-ui";
import { requireUnAuth } from "@/module/auth/utils/auth-utils";

export const metadata = {
  title: "Sign In — ReviewXCode",
  description: "Sign in to ReviewXCode with GitHub to start AI-powered code reviews for your team."
};

const LoginPage = async () => {
  await requireUnAuth()
  return (
    <div>
      <LoginUI />
    </div>
  )
}

export default LoginPage