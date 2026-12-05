import { useState } from "react"
import { ArrowRight, Lock, Mail } from "lucide-react"
import { getErrorMessage } from "../../api/client"
import { useAuth } from "../../context/AuthContext"
import { useToast } from "../../context/ToastContext"
import { Alert } from "../ui/Alert"
import { Button } from "../ui/Button"
import { Input } from "../ui/Input"
import { AuthFormHeader, SwitchPrompt } from "./AuthFormParts"
import { EMAIL_PATTERN } from "./validation"

const validate = ({ email, password }) => {
    const errors = {}
    if (!email.trim()) errors.email = "Enter your email"
    else if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Enter a valid email address"
    if (!password) errors.password = "Enter your password"
    return errors
}

export function LoginForm({ onSwitch }) {
    const { login } = useAuth()
    const toast = useToast()
    const [values, setValues] = useState({ email: "", password: "" })
    const [errors, setErrors] = useState({})
    const [formError, setFormError] = useState("")
    const [submitting, setSubmitting] = useState(false)

    const update = (field) => (event) => {
        setValues((v) => ({ ...v, [field]: event.target.value }))
        if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
        setFormError("")
    }

    const onSubmit = async (event) => {
        event.preventDefault()
        const nextErrors = validate(values)
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length) return

        setSubmitting(true)
        try {
            const user = await login({ email: values.email.trim(), password: values.password })
            toast.success(`Welcome back, ${user.username}`)
        } catch (error) {
            setFormError(getErrorMessage(error))
            setSubmitting(false)
        }
    }

    return (
        <form onSubmit={onSubmit} noValidate className="flex h-full flex-col">
            <AuthFormHeader
                eyebrow="Sign in"
                title="Welcome back"
                description="Pick up your interview prep where you left off."
            />

            <div className="space-y-4">
                <Input
                    label="Email"
                    type="email"
                    icon={Mail}
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={update("email")}
                    error={errors.email}
                />
                <Input
                    label="Password"
                    type="password"
                    icon={Lock}
                    autoComplete="current-password"
                    placeholder="Your password"
                    value={values.password}
                    onChange={update("password")}
                    error={errors.password}
                />
                <Alert>{formError}</Alert>
            </div>

            <div className="mt-auto pt-8">
                <Button type="submit" size="lg" loading={submitting} iconRight={ArrowRight} className="w-full">
                    {submitting ? "Signing in" : "Sign in"}
                </Button>
                <SwitchPrompt question="New to PrepLens?" action="Create an account" onClick={onSwitch} />
            </div>
        </form>
    )
}
