"use client"

import { useEffect, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/field"
import type { Dictionary } from "@/content/dictionaries/types"
import {
  contactFieldOrder,
  contactFieldsSchema,
  toFieldErrors,
  validateContactField,
  type ContactErrorCode,
  type ContactFieldErrors,
  type ContactFieldName,
} from "@/lib/contact/schema"
import type { Locale } from "@/lib/i18n/config"

type ContactTexts = Pick<Dictionary["contact"], "form" | "success" | "failure" | "errors">

type ContactFormProps = {
  locale: Locale
  texts: ContactTexts
  serviceOptions: ReadonlyArray<{ value: string; label: string }>
  privacyHref: string
  whatsappHref: string
  email: string
  opensInNewTab: string
}

type Status = "idle" | "sending" | "success" | "error"
type Failure = "generic" | "rate_limited"
type Values = Record<ContactFieldName, string>

const emptyValues: Values = { name: "", business: "", email: "", phone: "", service: "", message: "" }

const fieldId = (name: ContactFieldName) => `contact-${name}`
const errorId = (name: ContactFieldName) => `contact-${name}-error`

function pickFieldErrors(all: Record<string, ContactErrorCode>): ContactFieldErrors {
  const out: ContactFieldErrors = {}
  for (const name of contactFieldOrder) if (all[name]) out[name] = all[name]
  return out
}

function firstInvalid(errors: ContactFieldErrors): ContactFieldName | undefined {
  return contactFieldOrder.find((name) => errors[name])
}

export function ContactForm({
  locale,
  texts,
  serviceOptions,
  privacyHref,
  whatsappHref,
  email,
  opensInNewTab,
}: ContactFormProps) {
  const { form, success, failure, errors: errorTexts } = texts
  const [values, setValues] = useState<Values>(emptyValues)
  const [errors, setErrors] = useState<ContactFieldErrors>({})
  const [dirty, setDirty] = useState<Partial<Record<ContactFieldName, boolean>>>({})
  const [status, setStatus] = useState<Status>("idle")
  const [failureKind, setFailureKind] = useState<Failure>("generic")
  const [showSummary, setShowSummary] = useState(false)

  const startedAt = useRef(0)
  const honeypot = useRef<HTMLInputElement>(null)
  const successHeading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  useEffect(() => {
    if (status === "success") successHeading.current?.focus()
  }, [status])

  const message = (code: ContactErrorCode | undefined) => (code ? errorTexts[code] : undefined)

  function focusField(name: ContactFieldName) {
    document.getElementById(fieldId(name))?.focus()
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const name = event.target.name as ContactFieldName
    const value = event.target.value
    setValues((prev) => ({ ...prev, [name]: value }))
    setDirty((prev) => (prev[name] ? prev : { ...prev, [name]: true }))
    // Si el campo ya mostraba un error, se revalida mientras se corrige.
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validateContactField(name, value) }))
  }

  function handleBlur(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const name = event.target.name as ContactFieldName
    // Solo se valida al salir si la persona escribió algo o si ya había error:
    // recorrer el formulario con Tab no debe llenarlo de mensajes.
    if (!dirty[name] && !errors[name]) return
    setErrors((prev) => ({ ...prev, [name]: validateContactField(name, event.target.value) }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return

    const parsed = contactFieldsSchema.safeParse(values)
    if (!parsed.success) {
      const next = pickFieldErrors(toFieldErrors(parsed.error))
      setErrors(next)
      setShowSummary(true)
      setStatus("idle")
      const first = firstInvalid(next)
      if (first) focusField(first)
      return
    }

    setErrors({})
    setShowSummary(false)
    setStatus("sending")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          locale,
          website: honeypot.current?.value ?? "",
          startedAt: startedAt.current,
        }),
      })
      const data = (await response.json().catch(() => null)) as
        | { ok: boolean; error?: string; errors?: Record<string, ContactErrorCode> }
        | null

      if (response.ok && data?.ok) {
        setStatus("success")
        return
      }

      if (response.status === 400 && data?.errors) {
        const next = pickFieldErrors(data.errors)
        const first = firstInvalid(next)
        if (first) {
          setErrors(next)
          setShowSummary(true)
          setStatus("idle")
          focusField(first)
          return
        }
      }

      setFailureKind(response.status === 429 ? "rate_limited" : "generic")
      setStatus("error")
    } catch {
      setFailureKind("generic")
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-card border border-line bg-surface p-6 sm:p-8">
        <span className="inline-flex size-10 items-center justify-center rounded-full border border-line text-success">
          <Check aria-hidden="true" size={18} strokeWidth={1.5} />
        </span>
        <h3 ref={successHeading} tabIndex={-1} className="type-h3 mt-5 outline-none">
          {success.title}
        </h3>
        <p className="mt-2 max-w-[36rem] text-fg-2">{success.text}</p>
        <p className="mt-6">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-fg underline decoration-accent underline-offset-4 transition-colors duration-150 ease-brand hover:text-accent"
          >
            {success.whatsapp}
            <span className="sr-only"> {opensInNewTab}</span>
          </a>
        </p>
      </div>
    )
  }

  const sending = status === "sending"
  const summaryText = showSummary && firstInvalid(errors) ? errorTexts.summary : ""

  const fieldProps = (name: ContactFieldName) => ({
    id: fieldId(name),
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? errorId(name) : undefined,
  })

  return (
    <form noValidate onSubmit={handleSubmit} aria-busy={sending || undefined} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-5">
        <div>
          <Label htmlFor={fieldId("name")}>{form.name.label}</Label>
          <Input {...fieldProps("name")} type="text" autoComplete="name" placeholder={form.name.placeholder} maxLength={80} required />
          <FieldError id={errorId("name")}>{message(errors.name)}</FieldError>
        </div>
        <div>
          <Label htmlFor={fieldId("business")}>{form.business.label}</Label>
          <Input
            {...fieldProps("business")}
            type="text"
            autoComplete="organization"
            placeholder={form.business.placeholder}
            maxLength={120}
            required
          />
          <FieldError id={errorId("business")}>{message(errors.business)}</FieldError>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 sm:gap-5">
        <div>
          <Label htmlFor={fieldId("email")}>{form.email.label}</Label>
          <Input
            {...fieldProps("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            placeholder={form.email.placeholder}
            maxLength={160}
            required
          />
          <FieldError id={errorId("email")}>{message(errors.email)}</FieldError>
        </div>
        <div>
          <Label htmlFor={fieldId("phone")}>
            {form.phone.label} <span className="font-normal text-fg-3">{form.phone.optional}</span>
          </Label>
          <Input
            {...fieldProps("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={form.phone.placeholder}
            maxLength={20}
          />
          <FieldError id={errorId("phone")}>{message(errors.phone)}</FieldError>
        </div>
      </div>

      <div>
        <Label htmlFor={fieldId("service")}>{form.service.label}</Label>
        <Select {...fieldProps("service")} required className={values.service ? undefined : "text-fg-3"}>
          <option value="" disabled>
            {form.service.placeholder}
          </option>
          {serviceOptions.map((option) => (
            <option key={option.value} value={option.value} className="text-fg">
              {option.label}
            </option>
          ))}
        </Select>
        <FieldError id={errorId("service")}>{message(errors.service)}</FieldError>
      </div>

      <div>
        <Label htmlFor={fieldId("message")}>{form.message.label}</Label>
        <Textarea {...fieldProps("message")} rows={6} placeholder={form.message.placeholder} maxLength={2000} required />
        <FieldError id={errorId("message")}>{message(errors.message)}</FieldError>
      </div>

      {/* Honeypot: invisible para personas y lectores de pantalla; los bots suelen rellenarlo. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="contact-website">{form.honeypot}</label>
        <input ref={honeypot} id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div>
        <div aria-live="polite" className="[&:not(:empty)]:mb-5">
          {summaryText ? <p className="type-caption text-danger">{summaryText}</p> : null}
          {status === "error" ? (
            <div className="rounded-card border border-danger/60 p-5">
              <p className="font-medium text-fg">{failure.title}</p>
              <p className="mt-1 text-fg-2">{failureKind === "rate_limited" ? failure.tooManyRequests : failure.text}</p>
              <p className="mt-3 flex flex-wrap gap-x-6">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-h-11 items-center text-fg underline decoration-accent underline-offset-4 hover:text-accent"
                >
                  {failure.email}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-fg underline decoration-accent underline-offset-4 hover:text-accent"
                >
                  {failure.whatsapp}
                  <span className="sr-only"> {opensInNewTab}</span>
                </a>
              </p>
            </div>
          ) : null}
          {sending ? <p className="sr-only">{form.sending}</p> : null}
        </div>

        {/* Botón a la izquierda y con ancho propio: así el WhatsApp flotante
            (abajo a la derecha) nunca lo tapa en móvil ni en tablet. */}
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Button type="submit" variant="accent" size="lg" aria-disabled={sending || undefined}>
            {sending ? form.sending : form.submit}
          </Button>
          <p className="type-caption text-fg-3">
            {form.privacyNotice}{" "}
            <a
              href={privacyHref}
              className="relative whitespace-nowrap text-fg-2 underline after:absolute after:inset-x-0 after:-inset-y-3.5 after:content-[''] decoration-line-control underline-offset-4 transition-colors duration-150 ease-brand hover:text-fg"
            >
              {form.privacyLink}
            </a>
          </p>
        </div>
      </div>
    </form>
  )
}
