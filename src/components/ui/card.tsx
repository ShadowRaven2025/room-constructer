import * as React from "react"

function Card({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`card ${className}`}
      {...props}
    />
  )
}

function CardHeader({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`${className}`}
      style={{ marginBottom: 'var(--spacing-md)' }}
      {...props}
    />
  )
}

function CardTitle({ className = '', ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={`text-xl font-bold ${className}`}
      {...props}
    />
  )
}

function CardDescription({ className = '', ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={`text-sm text-muted ${className}`}
      style={{ marginTop: 'var(--spacing-xs)' }}
      {...props}
    />
  )
}

function CardContent({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={className}
      {...props}
    />
  )
}

function CardFooter({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`flex items-center ${className}`}
      style={{ marginTop: 'var(--spacing-lg)' }}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
}
