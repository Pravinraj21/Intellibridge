'use client'

import React from "react"

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { AppLayout } from '@/components/app-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Upload, FileCode, Archive, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function UploadPage() {
  const router = useRouter()
  const [isDragActive, setIsDragActive] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(e.type === 'dragenter' || e.type === 'dragover')
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(false)

    const droppedFiles = Array.from(e.dataTransfer.files)
    addFiles(droppedFiles)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addFiles(Array.from(e.target.files))
    }
  }

  const addFiles = (newFiles: File[]) => {
    const pythonFiles = newFiles.filter(
      (file) => file.name.endsWith('.py') || file.name.endsWith('.zip')
    )
    setFiles((prev) => [...prev, ...pythonFiles])
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async () => {
    if (files.length === 0) return

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    router.push('/analysis')
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-background py-12 px-6">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-12 space-y-3">
            <div className="inline-block px-3 py-1 rounded-full border border-primary/30 bg-primary/5">
              <p className="text-sm font-medium text-primary">Upload & Analyze</p>
            </div>
            <h1 className="text-5xl font-bold text-foreground">Submit Your Code</h1>
            <p className="text-xl text-muted-foreground">
              Upload Python files or projects to unlock AI-powered insights
            </p>
          </div>

          {/* Upload Zone */}
          <div
            className={cn(
              'relative overflow-hidden rounded-2xl border-2 border-dashed p-16 text-center transition-all duration-300',
              isDragActive
                ? 'border-primary bg-primary/10 scale-105'
                : 'border-border bg-muted/30 hover:border-primary/50 hover:bg-primary/5'
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".py,.zip"
              onChange={handleFileInput}
              className="hidden"
            />

            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="rounded-full bg-primary/10 p-4">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold text-foreground">Drag and drop your files</h2>
                <p className="text-muted-foreground">Python files (.py) or ZIP archives</p>
              </div>
              <Button 
                onClick={() => fileInputRef.current?.click()} 
                variant="outline"
                className="mx-auto rounded-lg border-2"
              >
                Browse Files
              </Button>
            </div>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="mt-12">
              <h3 className="text-lg font-semibold text-foreground mb-6">Selected Files ({files.length})</h3>
              <div className="space-y-3">
                {files.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-xl border border-border/50 bg-card p-4 hover:border-primary/30 hover:bg-card/50 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={cn(
                        "p-2 rounded-lg flex-shrink-0",
                        file.name.endsWith('.py') ? 'bg-blue-500/10' : 'bg-orange-500/10'
                      )}>
                        {file.name.endsWith('.py') ? (
                          <FileCode className="h-5 w-5 text-blue-500" />
                        ) : (
                          <Archive className="h-5 w-5 text-orange-500" />
                        )}
                      </div>
                      <div className="text-left min-w-0">
                        <p className="font-medium text-foreground truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {(file.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(index)}
                      className="hover:bg-destructive/10 text-destructive hover:text-destructive"
                    >
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* File Requirements */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: FileCode, label: 'Python Files', desc: 'Individual .py files' },
              { icon: Archive, label: 'ZIP Archives', desc: 'Complete projects' },
              { icon: Check, label: 'Multiple Files', desc: 'Upload in batch' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="rounded-xl border border-border/50 bg-card p-6 hover:border-primary/30 transition-colors duration-200">
                  <Icon className="h-6 w-6 text-primary mb-3" />
                  <h4 className="font-semibold text-foreground mb-1">{item.label}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={files.length === 0 || isLoading}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground h-12 rounded-lg"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                  Analyzing...
                </span>
              ) : (
                `Analyze ${files.length > 0 ? files.length + ' File' + (files.length !== 1 ? 's' : '') : 'Code'}`
              )}
            </Button>
            <Link href="/" className="flex-1">
              <Button size="lg" variant="outline" className="w-full h-12 rounded-lg border-2 bg-transparent">
                Cancel
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
