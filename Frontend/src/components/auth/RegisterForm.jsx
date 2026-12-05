import { useState } from "react"
import { ArrowRight, AtSign, Lock, Mail, ShieldCheck } from "lucide-react"
import { getErrorMessage } from "../../api/client"
import { useAuth } from "../../context/AuthContext"
import { useToast } from "../../context/ToastContext"
import { Alert } from "../ui/Alert"
import { Button } from "../ui/Button"
import { Input } from "../ui/Input"
import { AuthFormHeader, SwitchPrompt } from "./AuthFormParts"
import { EMAIL_PATTERN, USERNAME_PATTERN } from "./validation"

const validate = ({ username, email, password, confirmPassword }) => {
    const errors = {}
    if (!username.trim()) errors.username = "Choose a username"
    else if (!USERNAME_PATTERN.test(username.trim()))
        errors.username = "3-24 characters: letters, numbers, dots, dashes or underscores"
    if (!email.trim()) errors.email = "Enter your email"
    else if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Enter a valid email address"
    if (!password) errors.password = "Create a password"
    else if (password.length < 6) errors.password = "Use at least 6 characters"
    if (confirmPassword !== password) errors.confirmPassword = "Passwords don't match"
    return errors
}

export function RegisterForm({ onSwitch }) {
    const { register } = useAuth()
    const toast = useToast()
    const [values, setValues] = useState({ username: "", email: "", password: "", confirmPassword: "" })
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
            const user = await register({
                username: values.username.trim(),
                email: values.email.trim(),
                password: values.password,
            })
            toast.success("Account created", `Welcome to PrepLens, ${user.username}.`)
        } catch (error) {
            setFormError(getErrorMessage(error))
            setSubmitting(false)
        }
    }

    return (
        <form onSubmit={onSubmit} noValidate className="flex h-full flex-col">
            <AuthFormHeader
                eyebrow="Create account"
                title="Start preparing smarter"
                description="Turn any job description into a focused interview plan."
            />

            <div className="space-y-4">
                <Input
                    label="Username"
                    icon={AtSign}
                    autoComplete="username"
                    placeholder="jane_doe"
                    value={values.username}
                    onChange={update("username")}
                    error={errors.username}
                />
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
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <Input
                        label="Password"
                        type="password"
                        icon={Lock}
                        autoComplete="new-password"
                        placeholder="6+ chars"
                        value={values.password}
                        onChange={update("password")}
                        error={errors.password}
                    />
                    <Input
                        label="Confirm"
                        type="password"
                        icon={ShieldCheck}
                        autoComplete="new-password"
                        placeholder="Repeat"
                        value={values.confirmPassword}
                        onChange={update("confirmPassword")}
                        error={errors.confirmPassword}
                    />
                </div>
                <Alert>{formError}</Alert>
            </div>

            <div className="mt-auto pt-8">
                <Button type="submit" size="lg" loading={submitting} iconRight={ArrowRight} className="w-full">
                    {submitting ? "Creating account" : "Create account"}
                </Button>
                <SwitchPrompt question="Already have an account?" action="Sign in" onClick={onSwitch} />
            </div>
        </form>
    )
}
